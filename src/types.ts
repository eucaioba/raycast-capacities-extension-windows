/**
 * Capacities API Types
 * Based on Capacities API Documentation: https://docs.capacities.io/developer/api
 */

export interface CapacitiesSpace {
  id: string;
  title: string;
  icon?: string;
  color?: string;
  spaceType: "PERSONAL" | "SHARED";
}

export interface CapacitiesStructure {
  id: string;
  name: string;
  singularName: string;
  pluralName: string;
  icon?: string;
  color?: string;
  spaceId: string;
}

export interface CapacitiesSearchResult {
  id: string;
  title: string;
  spaceId: string;
  spaceName?: string;
  structureId: string;
  structureName?: string;
  mdText?: string;
  createdAt: string;
  updatedAt: string;
  url?: string;
}

export interface CapacitiesSpaceInfo {
  space: CapacitiesSpace;
  structures: CapacitiesStructure[];
  collections: Array<{
    id: string;
    title: string;
    structureId: string;
  }>;
}

export interface SearchOptions {
  query: string;
  spaceId?: string;
  structureId?: string;
  limit?: number;
  searchFullText?: boolean;
}

export interface SaveWeblinkParams {
  spaceId: string;
  url: string;
  title?: string;
  tags?: string[];
  mdText?: string;
}

export interface AddToDailyNoteParams {
  spaceId: string;
  mdText: string;
  tags?: string[];
}

export interface ApiError {
  error: string;
  status: number;
  message?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
}

export interface SpaceCache {
  spaces: CapacitiesSpace[];
  spaceInfoMap: Map<string, CapacitiesSpaceInfo>;
  lastUpdated: number;
}
