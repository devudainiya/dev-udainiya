import { useEffect, useRef, useState } from "react";

export function useArchiveScroll() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!open) {
      setExpanded(false);
      return;
    }

    timer.current = window.setTimeout(() => {
      setExpanded(true);
    }, 1800);

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [open]);

  return {
    open,
    expanded,
    openScroll: () => setOpen(true),
    closeScroll: () => setOpen(false),
  };
}