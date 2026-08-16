import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ScrollScene } from "./3d/ScrollScene";
import { debugEnabled } from "./3d/Debug";
import { initEnvironment } from "./scroll/progress";
import "./styles.css";

/**
 * Mounts the cinematic sequence into the existing homepage.
 *
 * index.html owns the page; this bundle takes over one element. WebGL is only
 * attempted when the device can actually run it — otherwise the mount point is
 * left alone and the page's own hero shows through, so the site degrades to
 * what it already was rather than to a blank rectangle.
 */
function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const mount = document.getElementById("sfe-experience");

if (mount) {
  initEnvironment();
  if (supportsWebGL()) {
    mount.removeAttribute("data-fallback");
    createRoot(mount).render(
      <StrictMode>
        <ScrollScene debug={import.meta.env.DEV && debugEnabled()} />
      </StrictMode>,
    );
  }
}
