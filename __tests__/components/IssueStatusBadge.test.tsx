import { render, screen } from "@testing-library/react";
import { Theme } from "@radix-ui/themes";
import IssueStatusBadge from "@/app/components/issueStatusBadge";

describe("IssueStatusBadge", () => {
  it.each([
    { status: "OPEN" as const, expectedLabel: "Open" },
    { status: "IN_PROGRESS" as const, expectedLabel: "In Progress" },
    { status: "CLOSED" as const, expectedLabel: "Closed" },
  ])("renders '$expectedLabel' for status $status", ({ status, expectedLabel }) => {
    render(
      <Theme>
        <IssueStatusBadge status={status} />
      </Theme>,
    );

    expect(screen.getByText(expectedLabel)).toBeInTheDocument();
  });
});
