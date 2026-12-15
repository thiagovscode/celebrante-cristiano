import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-normal tracking-wide transition-all duration-500 ease-soft select-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.15em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-olive text-ivory hover:bg-olive-deep hover:shadow-[0_12px_30px_-12px_rgba(45,52,38,0.6)]",
        wa: "bg-wa text-white hover:bg-wa-deep hover:shadow-[0_12px_30px_-10px_rgba(31,138,82,0.55)]",
        light: "bg-ivory/95 text-olive-deep hover:bg-white hover:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.4)]",
        outline: "border border-graphite/25 text-graphite hover:border-olive hover:bg-olive hover:text-ivory",
        ghostLight: "border border-ivory/50 text-ivory backdrop-blur-sm hover:bg-ivory hover:text-olive-deep",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-7 text-[0.95rem]",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";
