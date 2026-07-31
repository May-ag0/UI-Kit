import React, { useId } from "react";
import "./TextField.css";

type BaseProps = {
  label: string;
  errorMessage?: string;
  helpText?: string;
};

export type TextFieldProps = BaseProps &
  (
    | ({ as?: "input" } & Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        "id"
      >)
    | ({ as: "textarea" } & Omit<
        React.TextareaHTMLAttributes<HTMLTextAreaElement>,
        "id"
      >)
  );

export function TextField({
  label,
  errorMessage,
  helpText,
  className,
  as = "input",
  ...rest
}: TextFieldProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const helpId = `${inputId}-help`;

  const describedBy = errorMessage ? errorId : helpText ? helpId : undefined;

  const fieldClassName = [
    "text-field__input",
    as === "textarea" ? "text-field__input--textarea" : "",
    errorMessage ? "text-field__input--error" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={["text-field", className].filter(Boolean).join(" ")}>
      <label htmlFor={inputId} className="text-field__label">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={inputId}
          className={fieldClassName}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={describedBy}
          {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={inputId}
          className={fieldClassName}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={describedBy}
          {...(rest as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {errorMessage ? (
        <p id={errorId} className="text-field__error" role="alert">
          {errorMessage}
        </p>
      ) : helpText ? (
        <p id={helpId} className="text-field__help">
          {helpText}
        </p>
      ) : null}
    </div>
  );
}
