/** True when the 3D intro is about to run — entrance animations wait for it.
 *  Client-only: call from effects. */
export function introWillPlay(): boolean {
  return window.location.pathname === "/"
    && !sessionStorage.getItem("introPlayed")
    && !prefersReducedMotion();
}

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
