import React, { useEffect, useRef } from "react";
import "./Modal.css";

export interface ModalProps {
  /** Bestemmer om modalen skal være synlig. */
  isOpen: boolean;

  /** Funksjon som kjøres når modalen skal lukkes. */
  onClose: () => void;

  /** Overskriften som vises øverst i modalen. */
  title: string;

  /** Innholdet som vises inne i modalen. */
  children: React.ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * En modal som vises over resten av siden.
 *
 * Tilgjengelighet:
 * - role="dialog" forteller skjermlesere at elementet er en dialog.
 * - aria-modal="true" viser at brukeren skal forholde seg til modalen
 *   mens den er åpen.
 * - aria-labelledby kobler dialogen til overskriften.
 * - Fokus flyttes inn i modalen når den åpnes.
 * - Fokus returneres til elementet som hadde fokus før modalen ble åpnet.
 * - Escape lukker modalen.
 * - Fokus holdes inne i modalen når brukeren navigerer med Tab.
 */
export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useRef(
    `modal-title-${Math.random().toString(36).slice(2, 9)}`,
  ).current;
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedElement.current = document.activeElement as HTMLElement;

    const dialogNode = dialogRef.current;
    const focusableElements =
      dialogNode?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    const firstFocusable = focusableElements?.[0] ?? dialogNode;
    firstFocusable?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogNode) {
        const focusable =
          dialogNode.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedElement.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal__header">
          <h2 id={titleId} className="modal__title">
            {title}
          </h2>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Lukk dialog"
          >
            ×
          </button>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
