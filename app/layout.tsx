import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Known | Personal branding workshop",
  description: "A hands-on personal branding workshop in Brooklyn. Turn a rough bio into a clear introduction and draft your first post.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
