import { useState } from "react";
import {
  Form,
  ActionPanel,
  Action,
  showToast,
  Toast,
  Clipboard,
  Icon,
  popToRoot,
} from "@raycast/api";
import { capacitiesAPI } from "./api/capacities";
import { useSpaces } from "./hooks/useSpaces";

interface FormValues {
  spaceId: string;
  url: string;
  title: string;
  tags: string;
  mdText: string;
}

export default function SaveWeblink() {
  const { spaces, isLoading } = useSpaces();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (values: FormValues) => {
    if (!values.spaceId) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Space required",
        message: "Please select a space",
      });
      return;
    }

    if (!values.url || !values.url.trim()) {
      await showToast({
        style: Toast.Style.Failure,
        title: "URL required",
        message: "Please enter a valid URL",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      // Parse tags (comma-separated)
      const tags = values.tags
        ? values.tags.split(",").map((tag) => tag.trim()).filter((tag) => tag.length > 0)
        : undefined;

      const result = await capacitiesAPI.saveWeblink({
        spaceId: values.spaceId,
        url: values.url.trim(),
        title: values.title.trim() || undefined,
        tags,
        mdText: values.mdText.trim() || undefined,
      });

      await showToast({
        style: Toast.Style.Success,
        title: "Weblink saved",
        message: "Your link has been saved to Capacities",
      });

      await popToRoot();
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Failed to save weblink",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const prefillFromClipboard = async () => {
    try {
      const clipboardText = await Clipboard.readText();
      if (clipboardText) {
        // Check if it's a URL
        try {
          new URL(clipboardText);
          return clipboardText;
        } catch {
          return "";
        }
      }
    } catch {
      return "";
    }
    return "";
  };

  return (
    <Form
      isLoading={isLoading || isSubmitting}
      actions={
        <ActionPanel>
          <Action.SubmitForm title="Save Weblink" icon={Icon.Link} onSubmit={handleSubmit} />
        </ActionPanel>
      }
    >
      <Form.Dropdown id="spaceId" title="Space" placeholder="Select a space">
        {spaces.map((space) => (
          <Form.Dropdown.Item
            key={space.id}
            value={space.id}
            title={space.title}
            icon={space.icon || Icon.Book}
          />
        ))}
      </Form.Dropdown>

      <Form.TextField
        id="url"
        title="URL"
        placeholder="https://example.com"
        info="The weblink URL (required)"
        autoFocus
      />

      <Form.TextField
        id="title"
        title="Title"
        placeholder="Custom title (optional)"
        info="Leave empty to use the page title"
      />

      <Form.TextField
        id="tags"
        title="Tags"
        placeholder="tag1, tag2, tag3"
        info="Comma-separated tags (optional)"
      />

      <Form.TextArea
        id="mdText"
        title="Description"
        placeholder="Add notes or description (supports Markdown)"
        info="Optional description or notes about this link"
        enableMarkdown
      />

      <Form.Description
        title="Tip"
        text="You can paste a URL from your clipboard to auto-fill the URL field"
      />
    </Form>
  );
}
