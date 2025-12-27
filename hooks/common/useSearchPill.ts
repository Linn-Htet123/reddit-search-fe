import { useRef, useState, useLayoutEffect } from "react";

export function useSearchPill(selectedSubreddit: string) {
  const pillRef = useRef<HTMLDivElement>(null);
  const [pillWidth, setPillWidth] = useState(50);

  useLayoutEffect(() => {
    if (selectedSubreddit && pillRef.current) {
      setPillWidth(pillRef.current.offsetWidth + 50);
    } else {
      setPillWidth(48);
    }
  }, [selectedSubreddit]);

  return { pillRef, pillWidth };
}
