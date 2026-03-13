import React, { FC, memo, useEffect, useRef } from "react";
import Typed from "typed.js";

const TypeWriter: FC = memo(() => {
  const el = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!el.current) return;

    const typed = new Typed(el.current, {
      strings: ["Hi, I'm Sherry Hsu"],
      typeSpeed: 70,
      showCursor: true,
      cursorChar: "|",
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return <span ref={el} />;
});

TypeWriter.displayName = "TypeWriter";

export default TypeWriter;