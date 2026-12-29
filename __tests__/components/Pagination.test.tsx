import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Theme } from "@radix-ui/themes";
import { Pagination } from "@/app/components/Pagination";

const pushMock = jest.fn();
let mockSearchParams = new URLSearchParams();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
  useSearchParams: () => mockSearchParams,
}));

describe("Pagination", () => {
  beforeEach(() => {
    pushMock.mockClear();
    mockSearchParams = new URLSearchParams("status=OPEN");
  });

  it("displays current page and total page count", () => {
    render(
      <Theme>
        <Pagination currentPage={1} itemCount={25} pageSize={10} />
      </Theme>,
    );

    expect(screen.getByText("Page 1 of 3")).toBeInTheDocument();
  });

  it("disables Prev button on the first page and navigates to next page preserving query params", async () => {
    const user = userEvent.setup();
    render(
      <Theme>
        <Pagination currentPage={1} itemCount={20} pageSize={10} />
      </Theme>,
    );

    const prevButton = screen.getByRole("button", { name: /prev/i });
    const nextButton = screen.getByRole("button", { name: /next/i });

    expect(prevButton).toBeDisabled();
    expect(nextButton).toBeEnabled();

    await user.click(nextButton);
    expect(pushMock).toHaveBeenCalledWith("?status=OPEN&page=2");
  });

  it("disables Next button on the last page and navigates to previous page", async () => {
    const user = userEvent.setup();
    render(
      <Theme>
        <Pagination currentPage={2} itemCount={20} pageSize={10} />
      </Theme>,
    );

    const prevButton = screen.getByRole("button", { name: /prev/i });
    const nextButton = screen.getByRole("button", { name: /next/i });

    expect(nextButton).toBeDisabled();
    expect(prevButton).toBeEnabled();

    await user.click(prevButton);
    expect(pushMock).toHaveBeenCalledWith("?status=OPEN&page=1");
  });
});
