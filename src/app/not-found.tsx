import Link from "next/link";
import { Nav } from "@/components/ui/Nav";

export default function NotFound() {
  return (
    <main style={{ background: "var(--c-bg)", minHeight: "100svh" }}>
      <Nav />
      <div style={{ minHeight: "100svh", display: "grid", placeContent: "center", justifyItems: "center", gap: "1.5rem" }}>
        <h1 className="caps tracked text-dimmer" style={{ fontSize: "11px", fontWeight: 400, margin: 0 }}>Page not found</h1>
        <Link href="/" className="story-link" data-cursor data-cursor-label="HOME">Back to the photographs</Link>
      </div>
    </main>
  );
}
