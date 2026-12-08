import { useLocation } from "react-router-dom";

/** React Router replacement for next/navigation's usePathname. */
export function usePathname(): string {
  return useLocation().pathname;
}
