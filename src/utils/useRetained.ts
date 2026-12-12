import { useEffect, useRef, useState } from 'react';

/**
 * Keeps what a closing panel shows on screen until its exit animation is over.
 * While `isOpen` it returns `value`; after it turns false it returns the last value for `holdMs`, then `null`.
 * Screens usually build the content from the open item (`tx ? … : null`), so without this the panel would
 * empty itself the moment it starts to fade out.
 */
export function useRetained<T>(isOpen: boolean, value: T, holdMs = 300): T | null {
  const last = useRef<T | null>(null);
  const wasOpen = useRef(false);
  const [isLeaving, setIsLeaving] = useState(false);
  if (isOpen) last.current = value;

  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
      setIsLeaving(false);
      return;
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    setIsLeaving(true);
    const timer = setTimeout(() => setIsLeaving(false), holdMs);
    return () => clearTimeout(timer);
  }, [isOpen, holdMs]);

  return isOpen ? value : isLeaving ? last.current : null;
}
