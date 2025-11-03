import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90 dark:text-primary dark:bg-primary/20 dark:hover:bg-primary/40 dark:border dark:border-primary/20",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 dark:text-destructive dark:bg-destructive/20 dark:hover:bg-destructive/40",
        info: "bg-info text-info-foreground shadow-sm hover:bg-info/90 dark:text-info dark:bg-info/20 dark:hover:bg-info/40",
        success:
          "bg-success text-success-foreground shadow-sm hover:bg-success/90 dark:text-success dark:bg-success/20 dark:hover:bg-success/40",
        outline: "border text-foreground bg-background shadow-sm",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "",
        dark: "bg-background text-foreground hover:bg-background/90 dark:bg-background/20 dark:text-background dark:hover:bg-background/40",
        text: "text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      intent: {
        primary: "dark:hover:bg-primary/20 hover:bg-primary",
        secondary: "dark:hover:bg-secondary/20 hover:bg-secondary",
        accent: "dark:hover:bg-accent/20 hover:bg-accent",
        destructive: "dark:hover:bg-destructive/20 hover:bg-desctructive",
        info: "dark:hover:bg-info/20 hover:bg-info",
        success: "dark:hover:bg-success/20 hover:bg-success",
        warning: "dark:hover:bg-warning/20 hover:bg-warning",
      },
      size: {
        default: "h-9 px-4 [&_svg]:h-4 [&_svg]:w-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs [&_svg]:h-3 [&_svg]:w-3",
        lg: "h-10 rounded-md px-5 text-base [&_svg]:h-6 [&_svg]:w-6",
        icon: "h-9 w-9 [&_svg]:h-5 [&_svg]:w-5",
      },
    },
    compoundVariants: [
      {
        variant: "ghost",
        class: "hover:bg-primary/20 text-foreground hover:text-primary",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, intent, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className, intent }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
