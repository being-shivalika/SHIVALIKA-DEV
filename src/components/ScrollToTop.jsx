import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    
    // If they refresh with a hash in the URL, the browser will still try to jump to it.
    // Strip the hash so they always start perfectly at the top (Hero section).
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    
    // Always force scroll to top on any navigation or refresh
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
