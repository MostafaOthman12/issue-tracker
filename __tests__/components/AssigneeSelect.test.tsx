import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Theme } from "@radix-ui/themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AssigneeSelect from "@/app/components/AssigneeSelect";

const refreshMock = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <Theme>{ui}</Theme>
    </QueryClientProvider>,
  );
}

describe("AssigneeSelect", () => {
  const mockUsers = [
    { id: "u1", name: "Alex Rivera", email: "alex@example.com" },
    { id: "u2", name: "Sarah Chen", email: "sarah@example.com" },
  ];

  beforeEach(() => {
    refreshMock.mockClear();
    global.fetch = jest.fn();
  });

  it("loads users from /api/users and displays the current assignee", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUsers,
    });

    renderWithProviders(<AssigneeSelect issueId={1} assignedToUserId="u2" />);

    expect(await screen.findByText("Sarah Chen")).toBeInTheDocument();
  });

  it("sends a PATCH request when assigning a user", async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockUsers,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: 1, assignedToUserId: "u1" }),
      });

    renderWithProviders(<AssigneeSelect issueId={1} assignedToUserId={null} />);

    const trigger = await screen.findByRole("combobox");
    await waitFor(() => expect(trigger).not.toBeDisabled());

    await user.click(trigger);
    await user.click(await screen.findByRole("option", { name: "Alex Rivera" }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/issues/1", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignedToUserId: "u1" }),
      });
      expect(refreshMock).toHaveBeenCalled();
    });
  });

  it("renders nothing when /api/users fails", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    renderWithProviders(<AssigneeSelect issueId={1} assignedToUserId={null} />);

    await waitFor(() => {
      expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
    });
  });
});
