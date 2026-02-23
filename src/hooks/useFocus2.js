import { useEffect, useRef } from "react";

export function useFocus() {
  const ref = useRef();

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const select = () => {
    ref.current?.select();
  };

  const clear = () => {
    if (ref.current) {
      ref.current.value = "";
    }
  };

  return { ref, select, clear };
}
