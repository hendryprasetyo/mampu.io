import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isEmpty = (value: unknown): boolean => {
  // null atau undefined
  if (value == null) {
    return true;
  }

  // string, array, atau typed array
  if (typeof value === "string" || Array.isArray(value)) {
    return value.length === 0;
  }

  // TypedArray (Uint8Array, Int32Array, dll.)
  if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView(value)) {
    // Semua TypedArray memiliki .byteLength
    return (value as ArrayBufferView).byteLength === 0;
  }

  // Map atau Set
  if (value instanceof Map || value instanceof Set) {
    return value.size === 0;
  }

  // Object biasa
  if (typeof value === "object") {
    for (const key in value as Record<string, unknown>) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        return false;
      }
    }
    return true;
  }

  // number, boolean, function, symbol → tidak dianggap kosong
  return false;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const cleanParams = <T extends Record<string, any>>(
  params: T,
  options?: { removeZero?: boolean },
): Partial<T> => {
  return Object.entries(params).reduce((acc, [key, value]) => {
    if (value === undefined || value === null) return acc;
    if (typeof value === "string" && value.trim() === "") return acc;
    if (options?.removeZero && value === 0) return acc;

    acc[key as keyof T] = value;
    return acc;
  }, {} as Partial<T>);
};
