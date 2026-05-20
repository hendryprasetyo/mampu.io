"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircle, AlertTriangle, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

const errorSectionVariants = cva("mt-4 rounded-xl border border-dashed", {
  variants: {
    variant: {
      default: "border-red-500 bg-red-500/5",
      error: "border-red-500 bg-red-500/5",
      warning: "border-orange-500 bg-orange-500/5",
      critical: "border-destructive bg-destructive/5",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const errorMediaVariants = cva(
  "flex size-20 items-center justify-center rounded-full",
  {
    variants: {
      variant: {
        default: "bg-red-500/10",
        error: "bg-red-500/10",
        warning: "bg-orange-500/10",
        critical: "bg-destructive/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const errorIconVariants = cva("size-10", {
  variants: {
    variant: {
      default: "text-red-500",
      error: "text-red-500",
      warning: "text-orange-500",
      critical: "text-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const errorTitleVariants = cva("text-base font-semibold xl:text-lg", {
  variants: {
    variant: {
      default: "text-red-500",
      error: "text-red-500",
      warning: "text-orange-500",
      critical: "text-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface ErrorSectionButtonProps {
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

export interface ErrorSectionProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof errorSectionVariants> {
  icon?: LucideIcon;
  title?: string;
  description?: string;
  button?: ErrorSectionButtonProps;
  secondaryButton?: ErrorSectionButtonProps;
}

const ICON_MAP: Record<string, LucideIcon> = {
  default: AlertTriangle,
  error: AlertTriangle,
  warning: AlertCircle,
  critical: AlertTriangle,
};

export const ErrorSection = React.forwardRef<HTMLDivElement, ErrorSectionProps>(
  (
    {
      className,
      variant = "default",
      icon: IconComponent,
      title = "Something went wrong",
      description = "An unexpected error occurred. Please try again.",
      button,
      secondaryButton,
      ...props
    },
    ref,
  ) => {
    const variantKey = variant as keyof typeof ICON_MAP;

    const DefaultIcon = IconComponent || ICON_MAP[variantKey] || AlertTriangle;

    return (
      <div
        ref={ref}
        className={cn(errorSectionVariants({ variant }), className)}
        {...props}
      >
        <Empty className="py-10">
          <EmptyHeader>
            <EmptyMedia className={cn(errorMediaVariants({ variant }))}>
              <DefaultIcon className={cn(errorIconVariants({ variant }))} />
            </EmptyMedia>

            <EmptyTitle className={cn(errorTitleVariants({ variant }))}>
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
                  variant={button.variant || "destructive"}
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

ErrorSection.displayName = "ErrorSection";
