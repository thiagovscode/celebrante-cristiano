"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

type Props = {
  active?: string | null;
  onNavigate?: () => void;
  orientation?: "horizontal" | "vertical";
  tone?: "light" | "dark";
};

export function Navigation({ active, onNavigate, orientation = "horizontal", tone = "dark" }: Props) {
  return (
    <ul className={cn("flex", orientation === "horizontal" ? "items-center gap-1" : "flex-col gap-1")}>
      {navigation.map((item) => {
        const isActive = active === item.href.slice(1);
        return (
          <li key={item.href} className="relative">
            <Link
              href={`/${item.href}`}
              onClick={onNavigate}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "relative block rounded-full px-4 py-2 text-[0.92rem] tracking-wide transition-colors duration-300",
                orientation === "vertical" && "py-3 font-serif text-4xl tracking-normal text-olive-deep",
                orientation === "horizontal" && (tone === "light" ? "text-ivory/90 hover:text-white" : "text-graphite hover:text-olive"),
                isActive && orientation === "horizontal" && "text-olive",
              )}
            >
              {item.label}
              {isActive && orientation === "horizontal" && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute inset-x-4 -bottom-0.5 h-px bg-champagne"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
