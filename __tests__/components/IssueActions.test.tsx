import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Theme } from "@radix-ui/themes";
import EditIssueButton from "@/app/issues/[id]/EditIssueButton";
import DeleteIssueButton from "@/app/issues/[id]/DeleteIssueButton";

const pushMock = jest.fn();
const refreshMock = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: pushMock,
    refresh: refreshMock,
  }),
}));

describe("EditIssueButton", () => {
  it("renders a link to the edit route for the given issue", () => {
    render(
      <Theme>
        <EditIssueButton issueId={42} />
      </Theme>,
    );

    const link = screen.getByRole("link", { name: /edit issue/i });
    expect(link).toHaveAttribute("href", "/issues/42/edit");
  });
});

describe("DeleteIssueButton", () => {
  beforeEach(() => {
    pushMock.mockClear();
    refreshMock.mockClear();
    global.fetch = jest.fn();
  });

  it("opens confirmation dialog and deletes the issue on confirm", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true });

    render(
      <Theme>
        <DeleteIssueButton issueId={42} />
      </Theme>,
    );

    await user.click(screen.getByRole("button", { name: /delete issue/i }));
    expect(
      screen.getByText(/are you sure\? this action cannot be undone\./i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^delete$/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/issues/42", {
        method: "DELETE",
      });
      expect(pushMock).toHaveBeenCalledWith("/issues");
      expect(refreshMock).toHaveBeenCalled();
    });
  });

  it("shows an error message if deletion fails", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false });

    render(
      <Theme>
        <DeleteIssueButton issueId={42} />
      </Theme>,
    );

    await user.click(screen.getByRole("button", { name: /delete issue/i }));
    await user.click(screen.getByRole("button", { name: /^delete$/i }));

    expect(
      await screen.findByText(/failed to delete issue\. please try again\./i),
    ).toBeInTheDocument();
    expect(pushMock).not.toHaveBeenCalled();
  });
});
