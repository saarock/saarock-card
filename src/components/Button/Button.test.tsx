/**
 * Button component tests
 *
 * This file tests the Button component for different types:
 * primary (default), secondary, text, and icon buttons.
 */

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom";
import Button from "./Button";


describe("Button", () => {
  // Test: Default primary button
  it("should render the primary button by default", () => {
    render(<Button />);
    const buttonElement = screen.getByRole("button");
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveClass("primary"); // Replace with actual class
  });

  // Test: Secondary button
  it("should render the secondary button", () => {
    render(<Button btnType="secondary" />);
    const buttonElement = screen.getByRole("button");
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveClass("secondary"); // Replace with actual class
  });

  // Test: Text button
  it("should render the text button", () => {
    render(<Button btnType="text" />);
    const buttonElement = screen.getByRole("button");
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveClass("text"); // Replace with actual class
  });

  // Test: Icon button
  it("should render the button with an icon", () => {
    render(<Button btnType="icon" />);
    const buttonElement = screen.getByRole("button");
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveClass("icon");
  });
});
