export { cn } from "cn";

export function scrollToId(id: string, block: ScrollLogicalPosition = "start") {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block,
  });
  return true;
}
