import { getPreferenceValues, showToast, Toast } from "@raycast/api";
import fetch from "node-fetch";
import type {
  CapacitiesSpace,
  CapacitiesSpaceInfo,
  CapacitiesSearchResult,
  SearchOptions,
  SaveWeblinkParams,
  AddToDailyNoteParams,
  ApiError,
} from "../types";

interface Preferences {
  apiKey: string;
  apiUrl: string;
}

class CapacitiesAPI {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    const preferences = getPreferenceValues<Preferences>();
    this.apiKey = preferences.apiKey;
    this.baseUrl = preferences.apiUrl || "https://api.capacities.io";
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers: Record<string, string> = {
      "Authorization": `Bearer ${this.apiKey}`,
      "Content-Type": "application/json",
      ...((options.headers as Record<string, string>) || {}),
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      // Handle rate limiting
      if (response.status === 429) {
        const retryAfter = response.headers.get("retry-after");
        throw new Error(`Rate limit exceeded. Please try again ${retryAfter ? `in ${retryAfter} seconds` : "later"}.`);
      }

      // Handle unauthorized
      if (response.status === 401) {
        throw new Error("Invalid API key. Please check your preferences.");
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const apiError: ApiError = {
          error: errorData.error || "Request failed",
          status: response.status,
          message: errorData.message || response.statusText,
        };
        throw apiError;
      }

      return (await response.json()) as T;
    } catch (error) {
      if (error instanceof Error) {
        await showToast({
          style: Toast.Style.Failure,
          title: "API Error",
          message: error.message,
        });
      }
      throw error;
    }
  }

  /**
   * Get all spaces
   * GET /spaces
   */
  async getSpaces(): Promise<CapacitiesSpace[]> {
    const response = await this.request<{ spaces: CapacitiesSpace[] }>("/spaces");
    return response.spaces;
  }

  /**
   * Get detailed information about a space
   * GET /space-info/:spaceId
   */
  async getSpaceInfo(spaceId: string): Promise<CapacitiesSpaceInfo> {
    return await this.request<CapacitiesSpaceInfo>(`/space-info/${spaceId}`);
  }

  /**
   * Search content across spaces
   * POST /search
   */
  async searchContent(options: SearchOptions): Promise<CapacitiesSearchResult[]> {
    const { query, spaceId, structureId, limit = 50, searchFullText = false } = options;

    const body: any = {
      query,
      limit,
      searchFullText,
    };

    if (spaceId) {
      body.spaceId = spaceId;
    }

    if (structureId) {
      body.structureId = structureId;
    }

    const response = await this.request<{ results: CapacitiesSearchResult[] }>("/search", {
      method: "POST",
      body: JSON.stringify(body),
    });

    return response.results;
  }

  /**
   * Save a weblink to a space
   * POST /save-weblink
   */
  async saveWeblink(params: SaveWeblinkParams): Promise<{ id: string }> {
    const { spaceId, url, title, tags, mdText } = params;

    const body: any = {
      spaceId,
      origin: url,
    };

    if (title) {
      body.title = title;
    }

    if (tags && tags.length > 0) {
      body.tags = tags;
    }

    if (mdText) {
      body.mdText = mdText;
    }

    return await this.request<{ id: string }>("/save-weblink", {
      method: "POST",
      body: JSON.stringify(body),
    });
  }

  /**
   * Add content to daily note
   * POST /daily-note/:spaceId
   */
  async addToDailyNote(params: AddToDailyNoteParams): Promise<void> {
    const { spaceId, mdText, tags } = params;

    const body: any = {
      mdText,
    };

    if (tags && tags.length > 0) {
      body.tags = tags;
    }

    await this.request<void>(`/daily-note/${spaceId}`, {
      method: "POST",
      body: JSON.stringify(body),
    });
  }

  /**
   * Generate deep link to open content in Capacities app
   */
  generateDeepLink(spaceId: string, objectId?: string): string {
    if (objectId) {
      return `capacities://open/${spaceId}/${objectId}`;
    }
    return `capacities://open/${spaceId}`;
  }
}

// Export singleton instance
export const capacitiesAPI = new CapacitiesAPI();
