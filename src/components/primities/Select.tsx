// src/components/primitives/Select.tsx
import type { SelectHTMLAttributes, ReactNode } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  children: ReactNode;
}

export const Select = ({
  label,
  helperText,
  children,
  ...props
}: SelectProps) => {
  const id = props.id ?? props.name ?? "select";

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-neutral-800">
          {label}
        </label>
      )}
      <select
        id={id}
        className="h-9 rounded-md border border-neutral-300 bg-white px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        {...props}
      >
        {children}
      </select>
      {helperText && <p className="text-xs text-neutral-500">{helperText}</p>}
    </div>
  );
};
