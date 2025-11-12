/**
 * RegisterForm.test.tsx
 *
 * This file contains unit tests for the RegisterForm component.
 * It checks for rendering of input fields, validation errors, 
 * and successful submission.
 */

import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import RegisterForm from "./RegisterForm";
import "@testing-library/jest-dom";

describe("RegisterForm", () => {
  // Test 1: Ensure all fields and submit button render
  it("renders all input fields and submit button", () => {
    render(
      <RegisterForm
        onSubmit={vi.fn()}
        onOpenTerms={vi.fn()}
        onOpenPrivacy={vi.fn()}
        onAcceptTerms={vi.fn()}
      />
    );

    // Check input fields
    expect(screen.getByPlaceholderText("Your username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("98xxxxxxxx")).toBeInTheDocument();
    const passwordInputs = screen.getAllByPlaceholderText("••••••••");
    expect(passwordInputs[0]).toBeInTheDocument(); // Password
    expect(passwordInputs[1]).toBeInTheDocument(); // Confirm Password

    // Check submit button
    expect(
      screen.getByRole("button", { name: /Create Account/i })
    ).toBeInTheDocument();
  });

  // Test 2: Submit empty form and show error
  it("shows error when submitting empty form", () => {
    const mockSubmit = vi.fn();
    render(
      <RegisterForm
        onSubmit={mockSubmit}
        onOpenTerms={vi.fn()}
        onOpenPrivacy={vi.fn()}
        onAcceptTerms={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /Create Account/i }));

    // Error should appear
    expect(screen.getByText("All fields are required.")).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  // Test 3: Submit form with valid data
  it("calls onSubmit with correct data", () => {
    const mockSubmit = vi.fn();
    const mockAcceptTerms = vi.fn();

    render(
      <RegisterForm
        onSubmit={mockSubmit}
        onOpenTerms={vi.fn()}
        onOpenPrivacy={vi.fn()}
        onAcceptTerms={mockAcceptTerms}
      />
    );

    // Fill in form fields
    fireEvent.change(screen.getByPlaceholderText("Your username"), {
      target: { value: "testuser" },
    });
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("98xxxxxxxx"), {
      target: { value: "9801234567" },
    });

    const passwordInputs = screen.getAllByPlaceholderText("••••••••");
    fireEvent.change(passwordInputs[0], { target: { value: "password123" } });
    fireEvent.change(passwordInputs[1], { target: { value: "password123" } });

    // Accept terms
    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);
    expect(mockAcceptTerms).toHaveBeenCalledWith(true);

    // Submit form
    fireEvent.click(screen.getByRole("button", { name: /Create Account/i }));

    // Assert onSubmit is called with correct values
    expect(mockSubmit).toHaveBeenCalledWith({
      username: "testuser",
      email: "test@example.com",
      phone: "9801234567",
      password: "password123",
    });
  });
});
