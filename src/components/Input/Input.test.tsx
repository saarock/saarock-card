/**
 * Input component tests
 *
 * This file tests the Input component to ensure it renders correctly,
 * displays the placeholder, and handles user input.
 */

import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Input from "./Input";
import "@testing-library/jest-dom";


describe("Input", () => {
  // Test: Input should render without crashing
  it("renders the input component", () => {
    render(<Input placeholder="Enter text" />);
    const inputElement = screen.getByPlaceholderText("Enter text");
    expect(inputElement).toBeInTheDocument();
  });

  // Test: Input displays correct placeholder
  it("displays the correct placeholder text", () => {
    render(<Input placeholder="Type your email" />);
    const inputElement = screen.getByPlaceholderText("Type your email");
    expect(inputElement).toBeInTheDocument();
  });

  // Test: Input value changes when user types
  it("updates value when typing", () => {
    const handleChange = vi.fn();
    render(<Input placeholder="Type here" onChange={handleChange} />);
    const inputElement = screen.getByPlaceholderText("Type here");

    fireEvent.change(inputElement, { target: { value: "Hello World" } });

    // The onChange handler should be called once
    expect(handleChange).toHaveBeenCalled();
    expect((inputElement as HTMLInputElement).value).toBe("Hello World");
  });

  // Optional: Test for type prop
  it("accepts type prop correctly", () => {
    render(<Input type="password" placeholder="Password" />);
    const inputElement = screen.getByPlaceholderText("Password") as HTMLInputElement;
    expect(inputElement.type).toBe("password");
  });
});
