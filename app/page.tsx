import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Home</h1>
      <Link href="/other">Go to the other page</Link>
    </main>
  );
}
