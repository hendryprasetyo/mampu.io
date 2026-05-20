"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import {
  AlertCircle,
  Inbox,
  Package,
  Search,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

const emptySectionVariants = cva("mt-4 rounded-xl border border-dashed", {
  variants: {
    variant: {
      default: "border-blue-500 bg-blue-500/5",

      blue: "border-blue-500 bg-blue-500/5",

      purple: "border-purple-500 bg-purple-500/5",

      green: "border-green-500 bg-green-500/5",

      orange: "border-orange-500 bg-orange-500/5",

      red: "border-destructive bg-destructive/5",

      gray: "border-gray-300 bg-gray-100 dark:border-gray-700 dark:bg-gray-900",
    },
  },

  defaultVariants: {
    variant: "default",
  },
});

const emptyMediaVariants = cva(
  "flex size-20 items-center justify-center rounded-full",
  {
    variants: {
      variant: {
        default: "bg-blue-500/10",

        blue: "bg-blue-500/10",

        purple: "bg-purple-500/10",

        green: "bg-green-500/10",

        orange: "bg-orange-500/10",

        red: "bg-destructive/10",

        gray: "bg-gray-200 dark:bg-gray-800",
      },
    },

    defaultVariants: {
      variant: "default",
    },
  },
);

const emptyIconVariants = cva("size-10", {
  variants: {
    variant: {
      default: "text-blue-500",

      blue: "text-blue-500",

      purple: "text-purple-500",

      green: "text-green-500",

      orange: "text-orange-500",

      red: "text-destructive",

      gray: "text-gray-500 dark:text-gray-400",
    },
  },

  defaultVariants: {
    variant: "default",
  },
});

const emptyTitleVariants = cva("text-base font-semibold xl:text-lg", {
  variants: {
    variant: {
      default: "text-blue-500",

      blue: "text-blue-500",

      purple: "text-purple-500",

      green: "text-green-500",

      orange: "text-orange-500",

      red: "text-destructive",

      gray: "text-gray-700 dark:text-gray-300",
    },
  },

  defaultVariants: {
    variant: "default",
  },
});

interface EmptySectionButtonProps {
  label: string;

  onClick: () => void;

  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";

  size?: "default" | "sm" | "lg" | "icon";

  disabled?: boolean;
}

export interface EmptySectionProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof emptySectionVariants> {
  icon?: LucideIcon;

  title?: string;

  description?: string;

  button?: EmptySectionButtonProps;

  secondaryButton?: EmptySectionButtonProps;
}

const ICON_MAP: Record<string, LucideIcon> = {
  default: Package,
  package: Package,
  alert: AlertCircle,
  search: Search,
  inbox: Inbox,
};

const EmptySection = React.forwardRef<HTMLDivElement, EmptySectionProps>(
  (
    {
      className,
      variant = "default",
      icon: IconComponent,
      title = "No Data Available",
      description = "There is currently no data to display.",
      button,
      secondaryButton,
      ...props
    },
    ref,
  ) => {
    const variantKey = variant as keyof typeof ICON_MAP;

    const DefaultIcon = IconComponent || ICON_MAP[variantKey] || Package;

    return (
      <div
        ref={ref}
        className={cn(emptySectionVariants({ variant }), className)}
        {...props}
      >
        <Empty className="py-10">
          <EmptyHeader>
            <EmptyMedia className={cn(emptyMediaVariants({ variant }))}>
              <DefaultIcon className={cn(emptyIconVariants({ variant }))} />
            </EmptyMedia>

            <EmptyTitle className={cn(emptyTitleVariants({ variant }))}>
              {title}
            </EmptyTitle>

            <EmptyDescription className="w-full text-xs text-muted-foreground sm:text-sm xl:text-base">
              {description}
            </EmptyDescription>
          </EmptyHeader>

          {(button || secondaryButton) && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {button && (
                <Button
                  onClick={button.onClick}
                  disabled={button.disabled}
                  variant={button.variant || "default"}
                  size={button.size || "default"}
                >
                  {button.label}
                </Button>
              )}

              {secondaryButton && (
                <Button
                  onClick={secondaryButton.onClick}
                  disabled={secondaryButton.disabled}
                  variant={secondaryButton.variant || "outline"}
                  size={secondaryButton.size || "default"}
                >
                  {secondaryButton.label}
                </Button>
              )}
            </div>
          )}
        </Empty>
      </div>
    );
  },
);

EmptySection.displayName = "EmptySection";

export { EmptySection, emptySectionVariants };
