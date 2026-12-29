import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Theme } from "@radix-ui/themes";
import IssueForm, { issueFormSchema } from "@/app/components/IssueForm";

jest.mock("next/dynamic", () => () => {
  const MockSimpleMDE = ({
    value = "",
    onChange,
    placeholder,
  }: {
    value?: string;
    onChange?: (val: string) => void;
    placeholder?: string;
  }) => (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
    />
  );
  return MockSimpleMDE;
});

describe("issueFormSchema", () => {
  it("rejects short titles and descriptions", () => {
    const result = issueFormSchema.safeParse({
      title: "ab",
      description: "too short",
    });
    expect(result.success).toBe(false);
  });

  it("accepts valid issue payloads", () => {
    const result = issueFormSchema.safeParse({
      title: "Login button unresponsive",
      description: "Clicking sign in on mobile Safari does not trigger OAuth.",
      status: "IN_PROGRESS",
    });
    expect(result.success).toBe(true);
  });
});

describe("IssueForm", () => {
  it("displays validation errors when submitted with invalid fields", async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(
      <Theme>
        <IssueForm
          defaultValues={{ title: "", description: "" }}
          onSubmit={onSubmit}
        />
      </Theme>,
    );

    await user.type(screen.getByPlaceholderText("Title"), "Hi");
    await user.type(screen.getByPlaceholderText("Description"), "Short");
    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(
      await screen.findByText("Title must be at least 3 characters"),
    ).toBeInTheDocument();
    expect(
      await screen.findByText("Description must be at least 10 characters"),
    ).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("calls onSubmit with typed values when valid", async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(
      <Theme>
        <IssueForm
          defaultValues={{ title: "", description: "" }}
          onSubmit={onSubmit}
          submitLabel="Create Issue"
        />
      </Theme>,
    );

    await user.type(
      screen.getByPlaceholderText("Title"),
      "Fix navbar collapse on mobile",
    );
    await user.type(
      screen.getByPlaceholderText("Description"),
      "Drawer should close automatically after navigating to a link.",
    );
    await user.click(screen.getByRole("button", { name: /create issue/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Fix navbar collapse on mobile",
          description:
            "Drawer should close automatically after navigating to a link.",
        }),
        expect.anything(),
      );
    });
  });
});
