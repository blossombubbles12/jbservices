"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationItem } from "./navigation";

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="brand" href="/" aria-label="JB Trucking Services home" onClick={onClick}>
      <Image className="brand-mark" src="/icon.svg" width={46} height={46} alt="" unoptimized />
      <span className="brand-name" aria-hidden="true">TRUCKING<span>SERVICES</span></span>
    </Link>
  );
}

function NavigationLinks({ items, onNavigate }: { items: NavigationItem[]; onNavigate?: () => void }) {
  const id = useId();
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);

  function navigate() {
    setExpanded(null);
    onNavigate?.();
  }

  return items.map(({ label, href, children }, index) => {
    const current = pathname === href ? "page" : undefined;
    if (!children?.length) {
      return <Link key={href} href={href} aria-current={current} onClick={navigate}>{label}</Link>;
    }

    const open = expanded === href;
    const menuId = `${id}-${index}`;
    return (
      <div className="nav-branch" key={href}
        onBlur={(event) => {
          if (!onNavigate && !event.currentTarget.contains(event.relatedTarget)) setExpanded((value) => value === href ? null : value);
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !open) return;
          event.preventDefault();
          event.stopPropagation();
          setExpanded(null);
          event.currentTarget.querySelector("button")?.focus();
        }}>
        <div className="nav-branch-label">
          <Link href={href} aria-current={current} onClick={navigate}>{label}</Link>
          <button type="button" className="nav-expand" aria-label={`Toggle ${label} pages`}
            aria-expanded={open} aria-controls={menuId} onClick={() => setExpanded(open ? null : href)}>
            <ChevronDown size={16} aria-hidden="true" />
          </button>
        </div>
        <ul className="nav-dropdown" id={menuId} hidden={!open}>
          {children.map((child) => (
            <li key={child.href}><Link href={child.href} aria-current={pathname === child.href ? "page" : undefined} onClick={navigate}>{child.label}</Link></li>
          ))}
        </ul>
      </div>
    );
  });
}

export function Header({ items }: { items: NavigationItem[] }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const closeDrawer = () => drawer.current?.close();

  return (
    <header className="header">
      <div className="shell header-layout">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation"><NavigationLinks items={items} /></nav>
        <Link href="/quote" className="button primary header-quote">Get a Quote</Link>
        <button className="menu-toggle" type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}><Menu /></button>
        <dialog ref={drawer} className="drawer" aria-label="Site navigation" onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}>
          <div className="drawer-content">
            <div className="drawer-top"><Brand onClick={closeDrawer} /><button type="button" className="menu-toggle" aria-label="Close navigation" onClick={closeDrawer}><X /></button></div>
            <nav aria-label="Mobile navigation"><NavigationLinks items={items} onNavigate={closeDrawer} /></nav>
            <Link className="button primary" href="/quote" onClick={closeDrawer}>Get a Quote</Link>
          </div>
        </dialog>
      </div>
    </header>
  );
}
