import { ArrowPathIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useCallback, useRef, useState } from "react";

const PREVIEW_URL_KEY = "continue-app-preview-url";
const DEFAULT_PREVIEW_URL = "http://localhost:5173";

function getStoredPreviewUrl(): string {
  try {
    const stored = localStorage.getItem(PREVIEW_URL_KEY);
    return stored && stored.trim() ? stored : DEFAULT_PREVIEW_URL;
  } catch {
    return DEFAULT_PREVIEW_URL;
  }
}

export interface AppPreviewPanelProps {
  /** Width in pixels when panel is open */
  width: number;
  /** Whether the panel is visible */
  isOpen: boolean;
  /** Callback when user closes the panel */
  onClose: () => void;
}

export function AppPreviewPanel({
  width,
  isOpen,
  onClose,
}: AppPreviewPanelProps) {
  const [url, setUrl] = useState(getStoredPreviewUrl);
  const [inputValue, setInputValue] = useState(getStoredPreviewUrl);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleLoadUrl = useCallback(() => {
    let u = inputValue.trim();
    if (!u) {
      u = DEFAULT_PREVIEW_URL;
      setInputValue(u);
    }
    if (!u.startsWith("http://") && !u.startsWith("https://")) {
      u = "http://" + u;
      setInputValue(u);
    }
    setUrl(u);
    try {
      localStorage.setItem(PREVIEW_URL_KEY, u);
    } catch {
      // ignore
    }
  }, [inputValue]);

  const handleRefresh = useCallback(() => {
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src;
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        handleLoadUrl();
      }
    },
    [handleLoadUrl],
  );

  if (!isOpen) return null;

  return (
    <div
      className="flex flex-col border-0 border-l border-solid border-[color:var(--vscode-panel-border)] bg-[color:var(--vscode-editor-background)]"
      style={{ width: `${width}px`, minWidth: 280 }}
    >
      {/* Toolbar: URL bar + actions */}
      <div className="flex flex-none items-center gap-2 border-0 border-b border-solid border-[color:var(--vscode-panel-border)] bg-[color:var(--vscode-panel-background)] px-2 py-1.5">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleLoadUrl}
          placeholder="http://localhost:5173"
          className="min-w-0 flex-1 rounded border border-solid border-[color:var(--vscode-input-border)] bg-[color:var(--vscode-input-background)] px-2 py-1 text-sm text-[color:var(--vscode-input-foreground)] placeholder:opacity-60 focus:border-[color:var(--vscode-focusBorder)] focus:outline-none"
          aria-label="Preview URL"
        />
        <button
          type="button"
          onClick={handleRefresh}
          className="rounded p-1.5 text-[color:var(--vscode-foreground)] hover:bg-[color:var(--vscode-toolbar-hoverBackground)]"
          title="Refresh"
          aria-label="Refresh preview"
        >
          <ArrowPathIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded p-1.5 text-[color:var(--vscode-foreground)] hover:bg-[color:var(--vscode-toolbar-hoverBackground)]"
          title="Close preview"
          aria-label="Close preview panel"
        >
          <XMarkIcon className="h-4 w-4" />
        </button>
      </div>
      {/* iframe preview */}
      <div className="relative min-h-0 flex-1 bg-[color:var(--vscode-editor-background)]">
        <iframe
          ref={iframeRef}
          src={url}
          title="App preview"
          className="h-full w-full border-0"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
          allow="clipboard-read; clipboard-write"
        />
      </div>
    </div>
  );
}
