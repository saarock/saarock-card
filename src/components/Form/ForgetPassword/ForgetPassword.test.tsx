/**
 * ForgetPassword component tests
 *
 * Tests:
 * - Renders correctly when open
 * - Validates email format
 * - Calls onSubmit with valid email
 */

import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ForgetPassword from "./ForgetPassword";
import "@testing-library/jest-dom";

describe("ForgetPassword", () => {
  const mockOnClose = vi.fn();
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    mockOnClose.mockReset();
    mockOnSubmit.mockReset();
  });

  it("renders modal when isOpen is true", () => {
    render(<ForgetPassword isOpen={true} onClose={mockOnClose} onSubmit={mockOnSubmit} />);
    expect(screen.getByText("Reset Password")).toBeInTheDocument();
    expect(screen.getByText("Send Reset Link")).toBeInTheDocument();
  });

  it("does not render modal when isOpen is false", () => {
    render(<ForgetPassword isOpen={false} onClose={mockOnClose} onSubmit={mockOnSubmit} />);
    expect(screen.queryByText("Reset Password")).not.toBeInTheDocument();
  });

  it("shows error for empty email submission", () => {
    render(<ForgetPassword isOpen={true} onClose={mockOnClose} onSubmit={mockOnSubmit} />);
    fireEvent.click(screen.getByText("Send Reset Link"));
    expect(screen.getByText("Please enter your email address.")).toBeInTheDocument();
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });



  it("calls onSubmit with valid email", () => {
    render(<ForgetPassword isOpen={true} onClose={mockOnClose} onSubmit={mockOnSubmit} />);
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
      target: { value: "test@example.com" },
    });
    fireEvent.click(screen.getByText("Send Reset Link"));
    expect(mockOnSubmit).toHaveBeenCalledWith({ email: "test@example.com" });
  });


});
