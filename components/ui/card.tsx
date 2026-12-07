import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends ComponentProps<"div"> {
  className?: string;
}

export default function Card({ className, ...props }: CardProps) {
  return <div className={cn("rounded-2xl bg-[#f6f3ec] p-6 text-[#20251f]", className)} {...props} />;
}
