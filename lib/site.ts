// Set NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_BASE_PATH at build time.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pasar-pagi.example"
).replace(/\/$/, "");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export const site = {
  name: "Pasar Pagi",
  url: siteUrl,
  basePath,
} as const;

/** Prefix a public asset path when the app is hosted under a sub-path. */
export function assetPath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${basePath}${path}`;
}
