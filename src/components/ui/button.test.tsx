import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders its children", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("shows a spinner and disables itself while loading", () => {
    render(<Button loading>Saving</Button>);
    const button = screen.getByRole("button", { name: "Saving" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(screen.getByTestId("button-loading-spinner")).toBeInTheDocument();
  });

  it("prevents clicks while loading", () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Submitting</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("preserves an explicitly disabled state when not loading", () => {
    render(<Button disabled>Unavailable</Button>);
    expect(screen.getByRole("button", { name: "Unavailable" })).toBeDisabled();
  });

  it("does not render a spinner when not loading", () => {
    render(<Button>Ready</Button>);
    expect(screen.queryByTestId("button-loading-spinner")).not.toBeInTheDocument();
  });
});
