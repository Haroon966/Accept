import styled from "styled-components";
import { varWithFallback } from "../styles/theme";

export const defaultBorderRadius = "0.5rem";
export const lightGray = "#999998";
export const greenButtonColor = "#189e72";

export const vscInputBackground = varWithFallback("input-background");
export const vscQuickInputBackground = varWithFallback("input-background");
export const vscBackground = varWithFallback("background");
export const vscForeground = varWithFallback("foreground");
export const vscButtonBackground = varWithFallback("primary-background");
export const vscButtonForeground = varWithFallback("primary-foreground");
export const vscEditorBackground = varWithFallback("editor-background");
export const vscTextCodeBlockBackground = varWithFallback(
  "textCodeBlockBackground",
);
export const vscListActiveBackground = varWithFallback("list-active");
export const vscFocusBorder = varWithFallback("border-focus");
export const vscListActiveForeground = varWithFallback(
  "list-active-foreground",
);
export const vscInputBorder = varWithFallback("input-border");
export const vscInputBorderFocus = varWithFallback("border-focus");
export const vscDescription = varWithFallback("description");
export const vscBadgeBackground = varWithFallback("badge-background");
export const vscBadgeForeground = varWithFallback("badge-foreground");
export const vscCommandCenterActiveBorder = varWithFallback(
  "command-border-focus",
);
export const vscCommandCenterInactiveBorder = varWithFallback("command-border");

export const Button = styled.button`
  padding: 8px 16px;
  margin: 8px 0;
  border-radius: ${defaultBorderRadius};
  border: none;
  color: ${vscButtonForeground};
  background-color: ${vscButtonBackground};
  font-weight: 500;
  transition:
    filter 0.2s ease,
    transform 0.15s ease;

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  &:hover:enabled {
    cursor: pointer;
    filter: brightness(1.08);
  }

  &:active:enabled {
    transform: scale(0.98);
  }
`;

export const SecondaryButton = styled.button`
  padding: 8px 16px;
  margin: 8px;
  border-radius: ${defaultBorderRadius};
  border: 1px solid ${vscInputBorder};
  color: ${vscForeground};
  background-color: ${vscInputBackground};
  font-weight: 500;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.15s ease;

  &:disabled {
    opacity: 0.6;
  }

  &:hover:enabled {
    cursor: pointer;
    background-color: ${vscListActiveBackground};
    border-color: ${vscFocusBorder};
  }

  &:active:enabled {
    transform: scale(0.98);
  }
`;

export const GhostButton = styled.button`
  padding: 6px 10px;
  border-radius: ${defaultBorderRadius};
  border: none;
  color: ${vscForeground};
  background-color: transparent;
  transition: background-color 0.2s ease;

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  &:hover:enabled {
    cursor: pointer;
    background-color: ${vscInputBackground};
  }
`;

export const ButtonSubtext = styled.span`
  display: block;
  margin-top: 0;
  text-align: center;
  color: ${lightGray};
  font-size: 0.75rem;
`;

export const CustomScrollbarDiv = styled.div`
  scrollbar-base-color: transparent;
  scrollbar-width: thin;
  background-color: ${vscBackground};

  & * {
    ::-webkit-scrollbar {
      width: 4px;
    }

    ::-webkit-scrollbar:horizontal {
      height: 4px;
    }

    ::-webkit-scrollbar-thumb {
      border-radius: 2px;
    }
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  box-sizing: border-box;
  margin: 4px 0;
  border-radius: ${defaultBorderRadius};
  border: 1px solid ${vscInputBorder};
  background-color: ${vscInputBackground};
  color: ${vscForeground};
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus {
    border-color: ${vscFocusBorder};
    box-shadow: 0 0 0 2px ${vscFocusBorder}40;
  }

  &::placeholder {
    color: var(--vscode-input-placeholderForeground, #8c8c8c);
  }

  &:invalid {
    border-color: var(--vscode-editorError-foreground, #f44336);
  }
`;

export const HeaderButton = styled.button<{
  inverted: boolean | undefined;
  backgroundColor?: string;
  hoverBackgroundColor?: string;
}>`
  background-color: ${({ inverted, backgroundColor }) => {
    return backgroundColor ?? (inverted ? vscForeground : "transparent");
  }};
  color: ${({ inverted }) => (inverted ? vscBackground : vscForeground)};

  border: none;
  border-radius: ${defaultBorderRadius};
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};

  &:focus {
    outline: none;
    border: none;
  }

  &:hover {
    background-color: ${({ inverted, hoverBackgroundColor }) =>
      typeof inverted === "undefined" || inverted
        ? (hoverBackgroundColor ?? vscInputBackground)
        : "transparent"};
  }

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 2px;
`;

export const StyledActionButton = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-radius: ${defaultBorderRadius};
  padding: 8px 12px;
  background-color: ${vscInputBackground};

  &:hover {
    background-color: ${vscListActiveBackground};
  }
`;

export const CloseButton = styled.button`
  border: none;
  background: transparent;
  color: ${vscDescription};
  position: absolute;
  top: 0.75rem;
  right: 1rem;
  padding: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: ${defaultBorderRadius};
  transition:
    color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    color: ${vscForeground};
    background-color: ${vscInputBackground};
  }
`;
