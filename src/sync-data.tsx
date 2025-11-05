import { showToast, Toast, popToRoot, LocalStorage } from "@raycast/api";

export default async function SyncData() {
  try {
    await showToast({
      style: Toast.Style.Animated,
      title: "Synchronizing data...",
    });

    // Clear the cache to force refresh on next load
    await LocalStorage.removeItem("capacities_spaces_cache");

    await showToast({
      style: Toast.Style.Success,
      title: "Data synchronized",
      message: "Your spaces data has been refreshed",
    });

    // Close the command
    await popToRoot();
  } catch (error) {
    await showToast({
      style: Toast.Style.Failure,
      title: "Synchronization failed",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
