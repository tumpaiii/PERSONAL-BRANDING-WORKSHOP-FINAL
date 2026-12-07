import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ComponentProps<"button"> {
  className?: string;
  asChild?: boolean;
}

export default function Button({ className, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(className ?? "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#204635] px-4 text-[#f6f3ec]")} {...props} />;
}
