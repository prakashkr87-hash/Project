import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import {
  ToolInvocationIndicator,
  getToolCallDescription,
} from "../ToolInvocationIndicator";

afterEach(() => {
  cleanup();
});

test("describes str_replace_editor create command with file name", () => {
  const description = getToolCallDescription({
    toolName: "str_replace_editor",
    args: { command: "create", path: "/components/Card.jsx" },
    state: "result",
    result: "Success",
  });

  expect(description).toBe("Creating Card.jsx");
});

test("describes str_replace_editor str_replace command as editing", () => {
  const description = getToolCallDescription({
    toolName: "str_replace_editor",
    args: { command: "str_replace", path: "/App.jsx" },
    state: "result",
    result: "Success",
  });

  expect(description).toBe("Editing App.jsx");
});

test("describes str_replace_editor insert command as editing", () => {
  const description = getToolCallDescription({
    toolName: "str_replace_editor",
    args: { command: "insert", path: "/App.jsx" },
    state: "call",
  });

  expect(description).toBe("Editing App.jsx");
});

test("describes str_replace_editor view command", () => {
  const description = getToolCallDescription({
    toolName: "str_replace_editor",
    args: { command: "view", path: "/App.jsx" },
    state: "result",
    result: "contents",
  });

  expect(description).toBe("Viewing App.jsx");
});

test("describes str_replace_editor undo_edit command", () => {
  const description = getToolCallDescription({
    toolName: "str_replace_editor",
    args: { command: "undo_edit", path: "/App.jsx" },
    state: "call",
  });

  expect(description).toBe("Undoing changes to App.jsx");
});

test("describes file_manager rename command with both file names", () => {
  const description = getToolCallDescription({
    toolName: "file_manager",
    args: { command: "rename", path: "/Old.jsx", new_path: "/New.jsx" },
    state: "result",
    result: { success: true },
  });

  expect(description).toBe("Renaming Old.jsx to New.jsx");
});

test("describes file_manager delete command", () => {
  const description = getToolCallDescription({
    toolName: "file_manager",
    args: { command: "delete", path: "/Old.jsx" },
    state: "result",
    result: { success: true },
  });

  expect(description).toBe("Deleting Old.jsx");
});

test("falls back to generic file label when path is missing", () => {
  const description = getToolCallDescription({
    toolName: "str_replace_editor",
    args: { command: "create" },
    state: "call",
  });

  expect(description).toBe("Creating file");
});

test("falls back to raw tool name for unknown tools", () => {
  const description = getToolCallDescription({
    toolName: "some_other_tool",
    args: {},
    state: "call",
  });

  expect(description).toBe("some_other_tool");
});

test("renders friendly description text", () => {
  render(
    <ToolInvocationIndicator
      toolInvocation={{
        toolName: "str_replace_editor",
        args: { command: "create", path: "/App.jsx" },
        state: "result",
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Creating App.jsx")).toBeDefined();
});

test("shows a loading spinner while the tool call is pending", () => {
  const { container } = render(
    <ToolInvocationIndicator
      toolInvocation={{
        toolName: "str_replace_editor",
        args: { command: "create", path: "/App.jsx" },
        state: "call",
      }}
    />
  );

  expect(container.querySelector(".animate-spin")).not.toBeNull();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows a completion indicator once the tool call has a result", () => {
  const { container } = render(
    <ToolInvocationIndicator
      toolInvocation={{
        toolName: "str_replace_editor",
        args: { command: "create", path: "/App.jsx" },
        state: "result",
        result: "Success",
      }}
    />
  );

  expect(container.querySelector(".bg-emerald-500")).not.toBeNull();
  expect(container.querySelector(".animate-spin")).toBeNull();
});
