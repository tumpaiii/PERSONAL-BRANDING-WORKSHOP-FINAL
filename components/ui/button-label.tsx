import { cn } from "@/lib/utils";

interface ButtonLabelProps {
  children: string;
  className?: string;
}

export default function ButtonLabel({ children, className }: ButtonLabelProps) {
  return (
    <span className={cn("button-label", className)}>
      <span className="button-label-text">{children}</span>
      <span className="button-label-copy" aria-hidden="true">{children}</span>
    </span>
  );
}
