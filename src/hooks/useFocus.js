import { useEffect, useRef } from "react";

export function Focus() {
  const inputref = useRef();

  useEffect(() => {
    inputref.current?.focus(); // foco al cargar
  }, []);

  const select = () => inputref.current?.select();

  return { inputref, select };
}