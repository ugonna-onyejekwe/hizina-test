import {
  Controller,
  Control,
  FieldValues,
  Path,
  ControllerRenderProps,
  ControllerFieldState,
} from "react-hook-form";

import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ControlledFieldProps<T extends FieldValues, TName extends Path<T>> = {
  name: TName;
  control: Control<T, unknown, T>;
  label?: string | ReactNode;
  description?: string | ReactNode;
  children: (
    field: ControllerRenderProps<T, TName>,
    fieldState: ControllerFieldState,
  ) => React.ReactNode;
  alignItem?: "center" | "start";
  labelClassName?: string;
  errorMessage?: string;
};

export function ControlledField<T extends FieldValues, TName extends Path<T>>({
  name,
  control,
  label,
  description,
  children,
  alignItem = "start",
  labelClassName,
  errorMessage,
}: ControlledFieldProps<T, TName>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className="gap-1">
          {label && (
            <FieldLabel
              htmlFor={name}
              className={cn(
                alignItem === "center" && "justify-center ",
                labelClassName,
                "font-normal text-sm",
              )}
            >
              {label}
            </FieldLabel>
          )}

          {children(field, fieldState)}

          {(description || errorMessage) && (
            <FieldDescription
              className={cn(
                alignItem === "center" && "text-center ",
                errorMessage && "text-red-500",
              )}
            >
              {!errorMessage ? description : errorMessage}
            </FieldDescription>
          )}

          {fieldState.error && (
            <FieldError
              className={cn(
                alignItem === "center" && "text-center ",
                "text-xs",
              )}
              errors={[fieldState.error]}
            />
          )}
        </Field>
      )}
    />
  );
}
