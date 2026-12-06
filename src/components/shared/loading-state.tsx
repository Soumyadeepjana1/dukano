import { Loader2 } from "lucide-react";

import { cn } from "cn";

interface LoadingStateProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
}

/** Full-area loading indicator with optional label. */
export function LoadingState({ label = "Loading…", className, ...props }: LoadingStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 py-16 text-muted-foreground",
        className
      )}
      role="status"
      {...props}
    >
      <Loader2 className="size-6 animate-spin" aria-hidden="true" />
      <p className="text-sm">{label}</p>
      <span className="sr-only">Loading</span>
    </div>
  );
}