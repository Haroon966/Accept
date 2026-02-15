import { cn } from "../../util/cn";

interface CardProps extends React.ComponentProps<"div"> {
  children: React.ReactNode;
}

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        "bg-editor border-border shadow-card space-y-0 rounded-lg border px-4 py-3.5 transition-shadow",
        className,
      )}
    >
      {children}
    </div>
  );
}
