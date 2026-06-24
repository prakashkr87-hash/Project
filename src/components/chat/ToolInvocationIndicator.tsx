"use client";

import { Loader2 } from "lucide-react";

interface ToolInvocation {
  toolName: string;
  args?: Record<string, any>;
  state: string;
  result?: any;
}

interface ToolInvocationIndicatorProps {
  toolInvocation: ToolInvocation;
}

function getFileName(path?: string): string {
  if (!path) return "";
  const parts = path.split("/").filter(Boolean);
  return parts[parts.length - 1] || path;
}

export function getToolCallDescription(toolInvocation: ToolInvocation): string {
  const { toolName, args } = toolInvocation;
  const fileName = getFileName(args?.path);

  if (toolName === "str_replace_editor") {
    switch (args?.command) {
      case "create":
        return fileName ? `Creating ${fileName}` : "Creating file";
      case "str_replace":
      case "insert":
        return fileName ? `Editing ${fileName}` : "Editing file";
      case "view":
        return fileName ? `Viewing ${fileName}` : "Viewing file";
      case "undo_edit":
        return fileName ? `Undoing changes to ${fileName}` : "Undoing changes";
      default:
        return fileName ? `Updating ${fileName}` : "Updating file";
    }
  }

  if (toolName === "file_manager") {
    switch (args?.command) {
      case "rename": {
        const newFileName = getFileName(args?.new_path);
        return fileName && newFileName
          ? `Renaming ${fileName} to ${newFileName}`
          : "Renaming file";
      }
      case "delete":
        return fileName ? `Deleting ${fileName}` : "Deleting file";
      default:
        return "Managing file";
    }
  }

  return toolName;
}

export function ToolInvocationIndicator({
  toolInvocation,
}: ToolInvocationIndicatorProps) {
  const description = getToolCallDescription(toolInvocation);
  const isComplete = toolInvocation.state === "result" && !!toolInvocation.result;

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isComplete ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{description}</span>
    </div>
  );
}
