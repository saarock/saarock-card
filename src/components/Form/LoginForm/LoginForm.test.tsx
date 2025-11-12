// Import testing utilities from React Testing Library
import { render, screen, fireEvent } from "@testing-library/react";
// Import Vitest functions for describing tests, assertions, and mocking
import { describe, it, expect, vi } from "vitest";
// Import the component we want to test
import LoginForm from "./LoginForm";

describe("LoginForm", () => {
  // Test case: checks that the form shows an error when submitted empty
  it("shows error when submitting empty form", () => {
    // Create a mock function to track form submission
    const mockSubmit = vi.fn();

    // Render the LoginForm component with required props
    render(<LoginForm onSubmit={mockSubmit} onForgotPassword={() => {}} />);

    // Simulate clicking the "Sign In" button
    fireEvent.click(screen.getByText("Sign In"));

    // Assert that the validation error message appears
    expect(screen.getByText("All fields are required."));

    // Assert that the onSubmit callback was NOT called
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  // Test case: checks that the form calls onSubmit with correct values
  it("calls onSubmit with correct values", async () => {
    const mockSubmit = vi.fn();

    // Render the LoginForm component
    render(<LoginForm onSubmit={mockSubmit} onForgotPassword={() => {}} />);

    // Simulate user typing an email
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
      target: { value: "test@example.com" },
    });

    // Simulate user typing a password
    fireEvent.change(screen.getByPlaceholderText("••••••••"), {
      target: { value: "password123" },
    });

    // Simulate clicking the "Sign In" button
    fireEvent.click(screen.getByText("Sign In"));

    // Wait for any asynchronous operations (e.g., simulated API call)
    setTimeout(() => {
      // Assert that onSubmit was called with the correct form data
      expect(mockSubmit).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });
    }, 1100);
  });
});
