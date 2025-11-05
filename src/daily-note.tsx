import { useState } from "react";
import {
  Form,
  ActionPanel,
  Action,
  showToast,
  Toast,
  Icon,
  popToRoot,
} from "@raycast/api";
import { capacitiesAPI } from "./api/capacities";
import { useSpaces } from "./hooks/useSpaces";

interface FormValues {
  spaceId: string;
  mdText: string;
  tags: string;
}

export default function AddToDailyNote() {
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

    if (!values.mdText || !values.mdText.trim()) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Content required",
        message: "Please enter some content",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      // Parse tags (comma-separated)
      const tags = values.tags
        ? values.tags.split(",").map((tag) => tag.trim()).filter((tag) => tag.length > 0)
        : undefined;

      await capacitiesAPI.addToDailyNote({
        spaceId: values.spaceId,
        mdText: values.mdText.trim(),
        tags,
      });

      await showToast({
        style: Toast.Style.Success,
        title: "Added to daily note",
        message: "Your content has been added to today's note",
      });

      await popToRoot();
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Failed to add content",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form
      isLoading={isLoading || isSubmitting}
      actions={
        <ActionPanel>
          <Action.SubmitForm
            title="Add to Daily Note"
            icon={Icon.Calendar}
            onSubmit={handleSubmit}
          />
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

      <Form.TextArea
        id="mdText"
        title="Content"
        placeholder="Enter your note content (supports Markdown)"
        info="The content to add to your daily note"
        autoFocus
        enableMarkdown
      />

      <Form.TextField
        id="tags"
        title="Tags"
        placeholder="tag1, tag2, tag3"
        info="Comma-separated tags (optional)"
      />

      <Form.Description
        title="Tip"
        text="This will be added to today's daily note in the selected space"
      />
    </Form>
  );
}
