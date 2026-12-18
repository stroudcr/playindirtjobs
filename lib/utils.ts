import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isDollarAmount(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= Number.MAX_SAFE_INTEGER / 100 &&
    Number(value.toFixed(2)) === value;
}

export function formatSalary(
  min?: number | null,
  max?: number | null,
  type: string | null = "annual"
): string {
  const suffix = type === "hourly" ? "/hr" : type === "monthly" ? "/mo" : "";
  const amount = (value: number) => "$" + value.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }) + suffix;

  if (min && max) return min === max ? amount(min) : amount(min) + " - " + amount(max);
  if (min) return "From " + amount(min);
  if (max) return "Up to " + amount(max);
  return "Pay not disclosed";
}

export function formatDate(date: string): string {
  const timestamp = Date.parse(date);
  if (!Number.isFinite(timestamp)) {
    console.error("[format-date] Invalid ISO date", { date });
    return "Recently";
  }

  const now = new Date();
  const diff = now.getTime() - timestamp;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
