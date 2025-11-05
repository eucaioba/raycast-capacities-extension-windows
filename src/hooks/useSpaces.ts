import { useEffect, useState } from "react";
import { LocalStorage, showToast, Toast } from "@raycast/api";
import { capacitiesAPI } from "../api/capacities";
import type { CapacitiesSpace, CapacitiesSpaceInfo } from "../types";

const CACHE_KEY = "capacities_spaces_cache";
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

interface SpacesData {
  spaces: CapacitiesSpace[];
  spaceInfoMap: Record<string, CapacitiesSpaceInfo>;
  lastUpdated: number;
}

export function useSpaces() {
  const [spaces, setSpaces] = useState<CapacitiesSpace[]>([]);
  const [spaceInfoMap, setSpaceInfoMap] = useState<Record<string, CapacitiesSpaceInfo>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadSpaces = async (forceRefresh = false) => {
    try {
      setIsLoading(true);
      setError(null);

      // Try to load from cache first
      if (!forceRefresh) {
        const cached = await LocalStorage.getItem<string>(CACHE_KEY);
        if (cached) {
          const cachedData: SpacesData = JSON.parse(cached);
          const isExpired = Date.now() - cachedData.lastUpdated > CACHE_DURATION;

          if (!isExpired) {
            setSpaces(cachedData.spaces);
            setSpaceInfoMap(cachedData.spaceInfoMap);
            setIsLoading(false);
            return;
          }
        }
      }

      // Fetch fresh data
      const fetchedSpaces = await capacitiesAPI.getSpaces();
      
      // Fetch space info for each space
      const infoPromises = fetchedSpaces.map((space) => 
        capacitiesAPI.getSpaceInfo(space.id)
          .then(info => ({ spaceId: space.id, info }))
          .catch(err => {
            console.error(`Failed to fetch info for space ${space.id}:`, err);
            return null;
          })
      );

      const infoResults = await Promise.all(infoPromises);
      
      const newInfoMap: Record<string, CapacitiesSpaceInfo> = {};
      infoResults.forEach((result) => {
        if (result) {
          newInfoMap[result.spaceId] = result.info;
        }
      });

      // Cache the data
      const cacheData: SpacesData = {
        spaces: fetchedSpaces,
        spaceInfoMap: newInfoMap,
        lastUpdated: Date.now(),
      };

      await LocalStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));

      setSpaces(fetchedSpaces);
      setSpaceInfoMap(newInfoMap);

      if (forceRefresh) {
        await showToast({
          style: Toast.Style.Success,
          title: "Data synchronized",
          message: `Loaded ${fetchedSpaces.length} spaces`,
        });
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Failed to load spaces");
      setError(error);
      
      await showToast({
        style: Toast.Style.Failure,
        title: "Failed to load spaces",
        message: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const refreshSpaces = () => loadSpaces(true);

  const clearCache = async () => {
    await LocalStorage.removeItem(CACHE_KEY);
    await loadSpaces(true);
  };

  useEffect(() => {
    loadSpaces();
  }, []);

  return {
    spaces,
    spaceInfoMap,
    isLoading,
    error,
    refreshSpaces,
    clearCache,
  };
}

export function getSpaceStructures(spaceId: string, spaceInfoMap: Record<string, CapacitiesSpaceInfo>) {
  const spaceInfo = spaceInfoMap[spaceId];
  return spaceInfo?.structures || [];
}

export function getSpaceName(spaceId: string, spaces: CapacitiesSpace[]) {
  return spaces.find(s => s.id === spaceId)?.title || "Unknown Space";
}

export function getStructureName(structureId: string, spaceInfoMap: Record<string, CapacitiesSpaceInfo>) {
  for (const spaceInfo of Object.values(spaceInfoMap)) {
    const structure = spaceInfo.structures.find(s => s.id === structureId);
    if (structure) {
      return structure.singularName || structure.name;
    }
  }
  return "Unknown Type";
}
