"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export const AccordionItem = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("border-b border-graphite/15", className)} {...props} />
));
AccordionItem.displayName = "AccordionItem";

export const AccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex min-h-16 flex-1 items-center justify-between gap-6 py-5 text-left font-serif text-xl leading-snug text-graphite transition-colors hover:text-olive sm:text-2xl",
        className,
      )}
      {...props}
    >
      {children}
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-graphite/20 text-olive transition-all duration-500 ease-soft group-hover:border-champagne group-data-[state=open]:rotate-45 group-data-[state=open]:border-champagne group-data-[state=open]:bg-champagne/15">
        <Plus className="size-4" />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";

/** Animação de altura via CSS keyframes do Radix (variável --radix-accordion-content-height). */
export const AccordionContent = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden data-[state=closed]:animate-[acc-up_0.4s_var(--ease-soft)] data-[state=open]:animate-[acc-down_0.5s_var(--ease-soft)] motion-reduce:animate-none"
    {...props}
  >
    <div className={cn("pb-7 pr-12 text-[1.02rem] leading-relaxed text-graphite-soft", className)}>{children}</div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = "AccordionContent";
