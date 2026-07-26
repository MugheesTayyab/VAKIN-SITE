"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** FAQ accordion on Radix primitives — keyboard + ARIA handled upstream. */

export function Accordion({
  items,
  className,
}: {
  items: { q: string; a: string }[];
  className?: string;
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn("w-full divide-y divide-stone-200", className)}
    >
      {items.map((item, i) => (
        <AccordionPrimitive.Item key={i} value={`item-${i}`} className="py-2">
          <AccordionPrimitive.Header asChild>
            <h3 className="m-0">
              <AccordionPrimitive.Trigger
                className={cn(
                  "group flex w-full cursor-pointer items-center justify-between gap-6 py-4 text-left",
                  "text-heading transition-colors duration-200 hover:text-stone-600",
                )}
              >
                {item.q}
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border border-stone-200",
                    "transition-transform duration-300 ease-out",
                    "group-data-[state=open]:rotate-45 group-data-[state=open]:bg-yellow group-data-[state=open]:border-yellow",
                  )}
                >
                  <Plus className="size-4 text-ink" strokeWidth={2} />
                </span>
              </AccordionPrimitive.Trigger>
            </h3>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content
            className={cn(
              "overflow-hidden",
              "data-[state=open]:animate-[accordion-down_300ms_cubic-bezier(0.22,1,0.36,1)]",
              "data-[state=closed]:animate-[accordion-up_300ms_cubic-bezier(0.22,1,0.36,1)]",
            )}
          >
            <p className="max-w-[65ch] pb-5 text-stone-600">{item.a}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
