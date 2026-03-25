"use client";

import { forwardRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import { CircleAlert } from "lucide-react";

interface InputProps {
  label?: string;
  placeholder?: string;
  error?: string;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  prefix?: ReactNode;
  suffix?: ReactNode;
  name?: string;
  type?: "text" | "email" | "password" | "number" | "tel" | "url" | "file";
  disabled?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  value?: string;
  defaultValue?: string;
  readonly?: boolean;
  className?: string;
  inputClassName?: string;
  accept?: string;
  LeftIcon?: ReactNode;
  RightIcon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    label,
    placeholder,
    error,
    width = "full",
    height = 55,
    prefix,
    suffix,
    name,
    type = "text",
    disabled = false,
    onChange,
    onBlur,
    value,
    defaultValue,
    readonly = false,
    className,
    inputClassName,
    accept,
    ...rest
  } = props;

  return (
    <div className={clsx("flex flex-col gap-y-[4px]", className)}>
      {label && <h5 className="text-text-primary text-[14px] font-medium">{label}</h5>}
      <div style={{ width, height }} className={`relative w-[${width}px] h-[${height}px]`}>
        {prefix && <div className="absolute left-3 top-[50%] translate-y-[-50%]">{prefix}</div>}

        <input
          ref={ref}
          name={name}
          type={type}
          disabled={disabled}
          onChange={onChange}
          onBlur={onBlur}
          value={value}
          accept={accept}
          defaultValue={defaultValue}
          readOnly={readonly}
          className={clsx(
            "h-full w-full rounded-2xl text-left text-[14px] leading-[20px] placeholder:font-semibold placeholder:text-[#232323] focus:border-[2px] focus:border-[#1e1e1e] focus:outline-none",
            inputClassName,

            {
              "pl-[52px]": prefix,
              "pr-[52px]": prefix,
              "pl-3": !prefix,
              "border-brand-danger border-[1px]": error,
              "border-input-primary border-[2px]": !error,
              "cursor-not-allowed opacity-50": disabled,
            }
          )}
          placeholder={placeholder}
          {...rest}
        />

        {error && (
          <div className="absolute right-2 top-[50%] translate-y-[-50%]">
            <CircleAlert className="text-brand-danger h-4 w-4" />
          </div>
        )}

        {suffix && !error ? (
          <div className="absolute right-[24px] top-1/2 h-[22px] w-[19px] -translate-y-1/2">
            {suffix}
          </div>
        ) : null}
      </div>

      {error && (
        <p className="text-brand-danger text-right text-[14px] font-light leading-[14px]">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
