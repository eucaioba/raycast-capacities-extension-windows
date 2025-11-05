import { List, ActionPanel, Action, Icon, open, Clipboard, showToast, Toast } from "@raycast/api";
import { capacitiesAPI } from "./api/capacities";
import { useSpaces } from "./hooks/useSpaces";

export default function OpenSpace() {
  const { spaces, isLoading } = useSpaces();

  const openSpace = async (spaceId: string) => {
    const deepLink = capacitiesAPI.generateDeepLink(spaceId);
    
    try {
      await open(deepLink);
      await showToast({
        style: Toast.Style.Success,
        title: "Opening space",
        message: "Capacities is launching...",
      });
    } catch (error) {
      // If deep link fails, copy to clipboard
      await Clipboard.copy(deepLink);
      await showToast({
        style: Toast.Style.Success,
        title: "Link copied to clipboard",
        message: "Paste it in your browser or Capacities app",
      });
    }
  };

  return (
    <List isLoading={isLoading} searchBarPlaceholder="Search spaces...">
      {spaces.length === 0 && !isLoading ? (
        <List.EmptyView
          icon={Icon.Book}
          title="No spaces found"
          description="Make sure your API key is configured correctly"
        />
      ) : (
        spaces.map((space) => (
          <List.Item
            key={space.id}
            title={space.title}
            subtitle={space.spaceType}
            icon={space.icon || Icon.Book}
            accessories={[
              { icon: space.spaceType === "PERSONAL" ? Icon.Person : Icon.TwoPeople },
            ]}
            actions={
              <ActionPanel>
                <Action
                  title="Open Space"
                  icon={Icon.ArrowRight}
                  onAction={() => openSpace(space.id)}
                />
                <Action.CopyToClipboard
                  title="Copy Space Link"
                  content={capacitiesAPI.generateDeepLink(space.id)}
                  shortcut={{ modifiers: ["cmd"], key: "c" }}
                />
                <Action.CopyToClipboard
                  title="Copy Space ID"
                  content={space.id}
                  shortcut={{ modifiers: ["cmd", "shift"], key: "c" }}
                />
              </ActionPanel>
            }
          />
        ))
      )}
    </List>
  );
}
