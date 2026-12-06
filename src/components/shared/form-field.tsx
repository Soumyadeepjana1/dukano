"use client";

import * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "cn";

interface FormFieldProps extends React.ComponentProps<typeof Input> {
  label: string;
  /** Shown under the input; red when `error` is present. */
  hint?: string;
  error?: string;
  required?: boolean;
}

/**
 * Labeled input used in forms and dialogs.
 * Renders label, input, and validation message. Let Dev 2 wire real state.
 */
export function FormField({
  label,
  hint,
  error,
  required,
  className,
  id,
  ...props
}: FormFieldProps) {
  const fieldId = id ?? props.name;

  return (
    <div className={cn("grid gap-1.5", className)}>
      <Label htmlFor={fieldId} className={cn(error && "text-destructive")}>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>
      <Input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        className={cn(error && "border-destructive focus-visible:ring-destructive/40")}
        {...props}
      />
      {error ? (
        <p id={`${fieldId}-error`} className="text-xs text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}