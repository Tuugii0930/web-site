/**
 * Prefixes a /public asset path with the deployment base path
 * (needed on GitHub Pages project sites such as /web-site).
 * Plain <img> tags and fetch() do not add basePath automatically.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${BASE}${path}`;
}
