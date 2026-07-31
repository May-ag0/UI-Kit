import React from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visuell variant av knappen */
  variant?: ButtonVariant;
  /** Viser en lasteindikator og hindrer nye klikk mens handlingen pågår. */
  isLoading?: boolean;
  /** Teksten eller innholdet som vises i knappen. */
  children: React.ReactNode;
}

/**
 * En gjenbrukbar knapp med støtte for ulike varianter og lastetilstand.
 *
 * Komponenten bruker et vanlig button-element. Det gir automatisk støtte
 * for tastaturnavigasjon, aktivering med Enter og mellomromstasten,
 * samt riktig semantikk for skjermlesere.
 *
 * Når isLoading er aktivert:
 * - deaktiveres knappen
 * - innholdet erstattes med en lasteindikator
 * - aria-busy informerer skjermlesere om at en handling pågår
 */
export function Button({
  variant = "primary",
  isLoading = false,
  disabled,
  children,
  className,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type="button"
      className={["btn", `btn--${variant}`, className]
        .filter(Boolean)
        .join(" ")}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      {...rest}
    >
      {isLoading ? (
        <>
          <span className="btn__spinner" aria-hidden="true" />
          <span>Laster …</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
