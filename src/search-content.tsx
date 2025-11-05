import { useState, useEffect } from "react";
import {
  List,
  ActionPanel,
  Action,
  Icon,
  showToast,
  Toast,
  open,
  Clipboard,
  getPreferenceValues,
} from "@raycast/api";
import { capacitiesAPI } from "./api/capacities";
import { useSpaces, getSpaceName, getStructureName } from "./hooks/useSpaces";
import type { CapacitiesSearchResult } from "./types";

interface Preferences {
  apiKey: string;
}

export default function SearchContent() {
  const { spaces, spaceInfoMap, isLoading: spacesLoading } = useSpaces();
  const [searchText, setSearchText] = useState("");
  const [results, setResults] = useState<CapacitiesSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>("all");
  const [searchFullText, setSearchFullText] = useState(false);

  useEffect(() => {
    if (searchText.length < 2) {
      setResults([]);
      return;
    }

    const performSearch = async () => {
      try {
        setIsSearching(true);

        const searchResults = await capacitiesAPI.searchContent({
          query: searchText,
          spaceId: selectedSpaceId === "all" ? undefined : selectedSpaceId,
          searchFullText,
          limit: 50,
        });

        setResults(searchResults);
      } catch (error) {
        console.error("Search error:", error);
        await showToast({
          style: Toast.Style.Failure,
          title: "Search failed",
          message: error instanceof Error ? error.message : "Unknown error",
        });
      } finally {
        setIsSearching(false);
      }
    };

    const debounceTimer = setTimeout(performSearch, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchText, selectedSpaceId, searchFullText]);

  const openInCapacities = async (result: CapacitiesSearchResult) => {
    const deepLink = capacitiesAPI.generateDeepLink(result.spaceId, result.id);
    
    try {
      await open(deepLink);
    } catch (error) {
      // If deep link fails (especially on Windows), copy to clipboard and show notification
      await Clipboard.copy(deepLink);
      await showToast({
        style: Toast.Style.Success,
        title: "Link copied to clipboard",
        message: "Paste it in your browser or Capacities app",
      });
    }
  };

  return (
    <List
      isLoading={spacesLoading || isSearching}
      onSearchTextChange={setSearchText}
      searchBarPlaceholder="Search your Capacities content..."
      throttle
      searchBarAccessory={
        <List.Dropdown
          tooltip="Filter by Space"
          value={selectedSpaceId}
          onChange={setSelectedSpaceId}
        >
          <List.Dropdown.Item title="All Spaces" value="all" />
          <List.Dropdown.Section title="Your Spaces">
            {spaces.map((space) => (
              <List.Dropdown.Item
                key={space.id}
                title={space.title}
                value={space.id}
                icon={space.icon || Icon.Circle}
              />
            ))}
          </List.Dropdown.Section>
        </List.Dropdown>
      }
    >
      {searchText.length < 2 ? (
        <List.EmptyView
          icon={Icon.MagnifyingGlass}
          title="Start searching"
          description="Type at least 2 characters to search your Capacities content"
        />
      ) : results.length === 0 && !isSearching ? (
        <List.EmptyView
          icon={Icon.XMarkCircle}
          title="No results found"
          description={`No content found for "${searchText}"`}
        />
      ) : (
        results.map((result) => {
          const spaceName = getSpaceName(result.spaceId, spaces);
          const structureName = getStructureName(result.structureId, spaceInfoMap);

          return (
            <List.Item
              key={result.id}
              title={result.title}
              subtitle={result.mdText?.substring(0, 100) || ""}
              accessories={[
                { text: structureName, icon: Icon.Tag },
                { text: spaceName, icon: Icon.Book },
              ]}
              actions={
                <ActionPanel>
                  <Action
                    title="Open in Capacities"
                    icon={Icon.ArrowRight}
                    onAction={() => openInCapacities(result)}
                  />
                  <Action.CopyToClipboard
                    title="Copy Link"
                    content={capacitiesAPI.generateDeepLink(result.spaceId, result.id)}
                    shortcut={{ modifiers: ["cmd"], key: "c" }}
                  />
                  <Action.CopyToClipboard
                    title="Copy Title"
                    content={result.title}
                    shortcut={{ modifiers: ["cmd", "shift"], key: "c" }}
                  />
                  {result.mdText && (
                    <Action.CopyToClipboard
                      title="Copy Content"
                      content={result.mdText}
                      shortcut={{ modifiers: ["cmd", "opt"], key: "c" }}
                    />
                  )}
                  <ActionPanel.Section title="Search Options">
                    <Action
                      title={searchFullText ? "Search Titles Only" : "Search Full Text"}
                      icon={searchFullText ? Icon.TextCursor : Icon.Document}
                      onAction={() => setSearchFullText(!searchFullText)}
                      shortcut={{ modifiers: ["cmd"], key: "f" }}
                    />
                  </ActionPanel.Section>
                </ActionPanel>
              }
            />
          );
        })
      )}
    </List>
  );
}
