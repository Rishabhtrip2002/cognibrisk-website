import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group/btn relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full",
    "font-display font-semibold tracking-[-0.01em] whitespace-nowrap select-none",
    "transition-[background-color,color,box-shadow,transform,border-color] duration-300 ease-[var(--ease-out-expo)]",
    "disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        /* Orange CTA — ink text for AA contrast (5.7:1) */
        primary:
          "bg-orange text-ink shadow-[0_10px_30px_-12px_rgb(242_107_58/0.8)] hover:bg-burgundy-deep hover:text-white hover:shadow-[0_14px_34px_-12px_rgb(78_16_39/0.7)]",
        secondary:
          "border border-burgundy/25 bg-ivory/70 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-white",
        dark: "bg-burgundy text-white hover:bg-burgundy-deep",
        ghost: "text-ink hover:bg-sand",
        /* For dark backgrounds */
        light: "bg-white text-burgundy-deep hover:bg-orange hover:text-ink",
        outlineLight: "border border-white/35 text-white hover:border-white hover:bg-white/10",
      },
      size: {
        sm: "h-11 px-5 text-sm",
        md: "h-12 px-6 text-[0.95rem]",
        lg: "h-14 px-8 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
