import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (previousPath.current === pathname) return undefined;
    previousPath.current = pathname;

    const main = document.getElementById("main-content");
    if (!main) return undefined;

    // Lazy routes can temporarily leave the previous heading hidden in Suspense.
    const focusHeading = () => {
      if (document.querySelector("dialog[open]")) return false;
      const heading = main.querySelector("h1");
      if (!heading) return false;
      for (
        let node = heading;
        node && node !== main;
        node = node.parentElement
      ) {
        if (node.hidden || getComputedStyle(node).display === "none")
          return false;
      }
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      return true;
    };

    if (focusHeading()) return undefined;
    const observer = new MutationObserver(() => {
      if (focusHeading()) observer.disconnect();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["open", "hidden", "style"],
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
