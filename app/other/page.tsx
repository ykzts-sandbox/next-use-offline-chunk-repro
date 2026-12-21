import { connection } from "next/server";
import { Suspense } from "react";

import { Counter } from "./counter";

export default function OtherPage() {
  return (
    <main>
      <h1>Other page</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Dynamic />
      </Suspense>
    </main>
  );
}

async function Dynamic() {
  await connection();
  return <Counter />;
}
