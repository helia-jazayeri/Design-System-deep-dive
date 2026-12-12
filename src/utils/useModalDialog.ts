import { useEffect, type RefObject } from 'react';

/**
 * Opens and closes a native <dialog> as a modal to match `isOpen`.
 * The browser then handles focus trapping, Escape and the inert background.
 * Falls back to the `open` attribute where showModal is missing (jsdom).
 */
export function useModalDialog(ref: RefObject<HTMLDialogElement | null>, isOpen: boolean) {
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    } else if (!isOpen && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  }, [ref, isOpen]);
}
