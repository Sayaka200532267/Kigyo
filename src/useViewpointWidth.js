// hooks/useViewportWidth.js
import { useEffect } from "react";

export function useViewportWidth() {
  useEffect(() => {
    const updateWidth = () => {
      const vw = document.documentElement.clientWidth; // スクロールバー除外幅
      document.documentElement.style.setProperty("--vw", `${vw}px`);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);
}
