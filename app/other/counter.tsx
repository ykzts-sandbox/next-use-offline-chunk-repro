"use client";

import { useState } from "react";

// A client component used only on /other, so its chunk is not loaded until the
// navigation to /other needs it.
export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button type="button" onClick={() => setCount((c) => c + 1)}>
      Clicked {count} times
    </button>
  );
}
