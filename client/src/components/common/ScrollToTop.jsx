import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Resets the window scroll position on every navigation so each page opens
// from the top instead of keeping the previous page's scroll spot.
export default function ScrollToTop() {
  const { key } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [key]);

  return null;
}
