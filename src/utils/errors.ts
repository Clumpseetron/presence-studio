export function parseError(error: unknown): string {
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;
  return "An unexpected error occurred";
}

export function isNotFoundError(message: string): boolean {
  return message.toLowerCase().includes("not found");
}

export function isDuplicateError(message: string): boolean {
  return message.toLowerCase().includes("already exists") || message.toLowerCase().includes("duplicate");
}

export function isPermissionError(message: string): boolean {
  return message.toLowerCase().includes("permission");
}

export function isInvalidJsonError(message: string): boolean {
  return message.toLowerCase().includes("invalid json") || message.toLowerCase().includes("json");
}
