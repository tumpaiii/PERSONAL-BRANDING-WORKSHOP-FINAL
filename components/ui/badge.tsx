import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends ComponentProps<"span"> {
  className?: string;
}

export default function Badge({ className, ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-lg bg-[#dde7dd] px-2.5 py-1 text-sm text-[#204635]", className)} {...props} />;
}
