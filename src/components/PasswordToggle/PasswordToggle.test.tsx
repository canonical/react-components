import { render, screen } from "@testing-library/react";
import React from "react";

import PasswordToggle, { Label } from "./PasswordToggle";
import userEvent from "@testing-library/user-event";

describe("PasswordToggle", () => {
  it("can add additional classes", () => {
    render(
      <PasswordToggle label="password" id="test-id" className="extra-class" />,
    );
    expect(screen.getByLabelText("password")).toHaveClass(
      "p-form-validation__input",
    );
    expect(screen.getByLabelText("password")).toHaveClass("extra-class");
  });

  it("accepts a ref prop we can use to target the input element directly", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<PasswordToggle label="password" id="test-id" ref={ref} />);
    ref.current?.focus();
    expect(screen.getByLabelText("password")).toHaveFocus();
  });

  it("toggles the visibility of the password when the button is clicked", async () => {
    render(<PasswordToggle label="password" id="test-id" />);
    expect(screen.getByLabelText("password")).toHaveAttribute(
      "type",
      "password",
    );
    await userEvent.click(screen.getByRole("button", { name: Label.Show }));
    expect(screen.getByLabelText("password")).toHaveAttribute("type", "text");
  });

  it("implicitly accepts input props", () => {
    render(
      <PasswordToggle
        label="password"
        id="test-id"
        value="My test value"
        onChange={() => null}
      />,
    );
    expect(screen.getByLabelText("password")).toHaveAttribute(
      "value",
      "My test value",
    );
  });

  it("can display an error", async () => {
    render(<PasswordToggle error="Uh oh!" id="test-id" label="password" />);
    expect(screen.getByLabelText("password")).toHaveAccessibleErrorMessage(
      "Uh oh!",
    );
  });

  it("can display help", async () => {
    const help = "Save me!";
    render(<PasswordToggle help={help} id="test-id" label="password" />);
    expect(screen.getByLabelText("password")).toHaveAccessibleDescription(help);
  });

  it("sets required on the input", () => {
    render(<PasswordToggle id="test-id" label="password" required />);
    expect(screen.getByLabelText("password")).toBeRequired();
  });

  it("does not set required on the input by default", () => {
    render(<PasswordToggle id="test-id" label="password" />);
    expect(screen.getByLabelText("password")).not.toBeRequired();
  });

  it("blocks an empty form submit when required", async () => {
    const onSubmit = jest.fn((event) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <PasswordToggle id="test-id" label="password" required />
        <button type="submit">Send</button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("focuses the field before the toggle button", async () => {
    render(<PasswordToggle label="password" id="test-id" />);
    await userEvent.tab();
    expect(screen.getByLabelText("password")).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: Label.Show })).toHaveFocus();
  });
});
 