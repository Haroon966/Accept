import { ComputerDesktopIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppPreviewPanel } from "../../components/AppPreviewPanel";
import { History } from "../../components/History";
import { Chat } from "./Chat";

const PREVIEW_PANEL_WIDTH_KEY = "continue-app-preview-panel-width";
const PREVIEW_PANEL_OPEN_KEY = "continue-app-preview-panel-open";
const DEFAULT_PREVIEW_WIDTH = 480;
const MIN_PREVIEW_WIDTH = 320;
const MAX_PREVIEW_WIDTH_RATIO = 0.7;

function getStoredPreviewWidth(): number {
  try {
    const w = localStorage.getItem(PREVIEW_PANEL_WIDTH_KEY);
    if (w != null) {
      const n = parseInt(w, 10);
      if (Number.isFinite(n) && n >= MIN_PREVIEW_WIDTH) return n;
    }
  } catch {
    // ignore
  }
  return DEFAULT_PREVIEW_WIDTH;
}

function getStoredPreviewOpen(): boolean {
  try {
    const o = localStorage.getItem(PREVIEW_PANEL_OPEN_KEY);
    if (o != null) return o === "true";
  } catch {
    // ignore
  }
  return true;
}

export default function GUI() {
  const [previewWidth, setPreviewWidth] = useState(getStoredPreviewWidth);
  const [isPreviewOpen, setIsPreviewOpen] = useState(getStoredPreviewOpen);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPreviewOpen) return;
    try {
      localStorage.setItem(PREVIEW_PANEL_WIDTH_KEY, String(previewWidth));
    } catch {
      // ignore
    }
  }, [previewWidth, isPreviewOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(PREVIEW_PANEL_OPEN_KEY, String(isPreviewOpen));
    } catch {
      // ignore
    }
  }, [isPreviewOpen]);

  const handleResize = useCallback(
    (e: MouseEvent) => {
      if (!isResizing || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const maxW = rect.width * MAX_PREVIEW_WIDTH_RATIO;
      // Resize from right: new width = right edge - cursor X
      const newWidth = Math.round(
        Math.max(MIN_PREVIEW_WIDTH, Math.min(maxW, rect.right - e.clientX)),
      );
      setPreviewWidth(newWidth);
    },
    [isResizing],
  );

  const handleResizeEnd = useCallback(() => {
    setIsResizing(false);
  }, []);

  useEffect(() => {
    if (!isResizing) return;
    window.addEventListener("mousemove", handleResize);
    window.addEventListener("mouseup", handleResizeEnd);
    return () => {
      window.removeEventListener("mousemove", handleResize);
      window.removeEventListener("mouseup", handleResizeEnd);
    };
  }, [isResizing, handleResize, handleResizeEnd]);

  const openPreview = useCallback(() => {
    setIsPreviewOpen(true);
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex w-screen flex-row overflow-hidden"
      style={{ cursor: isResizing ? "col-resize" : undefined }}
    >
      {/* Left: Replit-style — sidebar (History) + main (Chat) */}
      <div className="flex min-w-0 flex-1 flex-row overflow-hidden">
        <aside className="4xl:flex border-vsc-input-border no-scrollbar hidden w-96 flex-none overflow-y-auto border-0 border-r border-solid">
          <History />
        </aside>
        <main className="no-scrollbar flex min-w-0 flex-1 flex-col overflow-y-auto">
          <Chat />
        </main>
      </div>

      {/* Resizer */}
      {isPreviewOpen && (
        <button
          type="button"
          aria-label="Resize preview panel"
          className="flex w-1 flex-shrink-0 cursor-col-resize items-stretch border-0 border-l border-solid border-[color:var(--vscode-panel-border)] bg-[color:var(--vscode-panel-background)] hover:bg-[color:var(--vscode-toolbar-hoverBackground)]"
          onMouseDown={(e) => {
            e.preventDefault();
            setIsResizing(true);
          }}
        />
      )}

      {/* Right: In-built browser to run the developed app */}
      {isPreviewOpen ? (
        <AppPreviewPanel
          width={previewWidth}
          isOpen={true}
          onClose={() => setIsPreviewOpen(false)}
        />
      ) : (
        <div className="flex w-10 flex-shrink-0 flex-col items-center border-0 border-l border-solid border-[color:var(--vscode-panel-border)] bg-[color:var(--vscode-sideBar-background)] py-2">
          <button
            type="button"
            onClick={openPreview}
            className="rounded p-1.5 text-[color:var(--vscode-foreground)] hover:bg-[color:var(--vscode-toolbar-hoverBackground)]"
            title="Open app preview"
            aria-label="Open preview panel"
          >
            <ComputerDesktopIcon className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
