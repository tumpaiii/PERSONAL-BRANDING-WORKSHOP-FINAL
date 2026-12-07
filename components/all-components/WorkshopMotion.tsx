"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { initializeWorkshopInteractions } from "@/lib/workshop-interactions";

interface WorkshopMotionProps {
  className?: string;
}

export default function WorkshopMotion({ className }: WorkshopMotionProps) {
  useEffect(() => {
    let dispose: (() => void) | undefined;
    const frame = requestAnimationFrame(() => {
      dispose = initializeWorkshopInteractions();
    });
    return () => {
      cancelAnimationFrame(frame);
      dispose?.();
    };
  }, []);

  return className ? <span className={cn("hidden", className)} aria-hidden="true" /> : null;
}
