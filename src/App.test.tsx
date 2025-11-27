import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

jest.mock("./hooks/useCustomers", () => ({
  useCustomers: jest.fn(),
}));

const mockCustomers = [
  { id: "1", name: "Alice", role: "ADMIN", email: "alice@example.com" },
  { id: "2", name: "Bob", role: "MANAGER", email: "bob@example.com" },
];

beforeEach(() => {
  const { useCustomers } = require("./hooks/useCustomers");
  useCustomers.mockReturnValue({
    customers: mockCustomers,
    loading: false,
    error: null,
  });
});

test("renders user types and shows Admin users by default", () => {
  render(<App />);
  expect(screen.getByText(/User Types/i)).toBeInTheDocument();

  const adminRadio = screen.getByLabelText("Admin") as HTMLInputElement;
  expect(adminRadio).toBeChecked();

  expect(screen.getByText("Admin Users")).toBeInTheDocument();
  expect(screen.getByText("Alice")).toBeInTheDocument();
});

test("switches role and displays Manager users", () => {
  render(<App />);
  const managerRadio = screen.getByLabelText("Manager") as HTMLInputElement;
  fireEvent.click(managerRadio);

  expect(managerRadio).toBeChecked();
  expect(screen.getByText("Manager Users")).toBeInTheDocument();
  expect(screen.getByText("Bob")).toBeInTheDocument();
});