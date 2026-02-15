import { XMarkIcon } from "@heroicons/react/24/outline";
import styled from "styled-components";
import {
  CloseButton,
  defaultBorderRadius,
  vscInputBackground,
  vscInputBorder,
} from ".";

const StyledCard = styled.div`
  margin: auto;
  border-radius: 0.75rem;
  background-color: ${vscInputBackground};
  border: 1px solid ${vscInputBorder};
  box-shadow:
    0 4px 6px -1px rgb(0 0 0 / 0.07),
    0 2px 4px -2px rgb(0 0 0 / 0.05);
  transition:
    box-shadow 0.2s ease,
    border-color 0.2s ease;
`;

interface ReusableCardProps {
  children: React.ReactNode;
  showCloseButton?: boolean;
  onClose?: () => void;
  className?: string;
  testId?: string;
}

export function ReusableCard({
  children,
  showCloseButton,
  onClose,
  className = "",
  testId,
}: ReusableCardProps) {
  return (
    <StyledCard
      className={`xs:py-5 xs:px-5 relative px-4 pb-4 pt-4 ${className}`}
      data-testid={testId}
    >
      {showCloseButton && (
        <CloseButton onClick={onClose}>
          <XMarkIcon className="flex h-5 w-5 hover:brightness-125" />
        </CloseButton>
      )}
      <div className="content">{children}</div>
    </StyledCard>
  );
}
