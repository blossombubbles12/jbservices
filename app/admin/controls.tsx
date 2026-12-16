"use client";
import { useFormStatus } from "react-dom";
import { useState } from "react";
import { Copy, Menu, X } from "lucide-react";
export function Save({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button className="primaryBtn" disabled={pending}>
      {pending ? "Please wait…" : children}
    </button>
  );
}
export function CopyLink({ code }: { code: string }) {
  const [label, set] = useState("Copy tracking link");
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(
            location.origin + "/track?code=" + code,
          );
          set("Link copied");
        } catch {
          set("Open tracking to copy URL");
        }
      }}
    >
      <Copy />
      {label}
    </button>
  );
}
export function Sidebar({ children }: { children: React.ReactNode }) {
  const [open, set] = useState(false);
  return (
    <>
      <button
        className="toggle"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <aside className={open ? "shown" : ""} onClick={() => set(false)}>
        {children}
      </aside>
    </>
  );
}
