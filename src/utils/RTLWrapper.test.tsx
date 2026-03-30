import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import RTLWrapper from "./RTLWrapper";

describe("RTLWrapper", () => {
  it("renders children", () => {
    render(<RTLWrapper>אַשְׁרֵי</RTLWrapper>);
    expect(screen.getByText("אַשְׁרֵי")).toBeInTheDocument();
  });

  it('sets lang="he"', () => {
    render(<RTLWrapper>אַשְׁרֵי</RTLWrapper>);
    expect(screen.getByText("אַשְׁרֵי")).toHaveAttribute("lang", "he");
  });

  it('sets dir="rtl"', () => {
    render(<RTLWrapper>אַשְׁרֵי</RTLWrapper>);
    expect(screen.getByText("אַשְׁרֵי")).toHaveAttribute("dir", "rtl");
  });

  it("renders as a span by default", () => {
    render(<RTLWrapper>אַשְׁרֵי</RTLWrapper>);
    expect(screen.getByText("אַשְׁרֵי").nodeName).toBe("SPAN");
  });

  it("renders as a custom element when as prop is provided", () => {
    render(<RTLWrapper as="p">אַשְׁרֵי</RTLWrapper>);
    expect(screen.getByText("אַשְׁרֵי").nodeName).toBe("P");
  });

  it("applies className when provided", () => {
    render(<RTLWrapper className="hebrew">אַשְׁרֵי</RTLWrapper>);
    expect(screen.getByText("אַשְׁרֵי")).toHaveClass("hebrew");
  });
});
