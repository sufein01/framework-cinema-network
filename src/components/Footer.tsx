"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";

export function Footer() {
  const { resetDemo } = useApp();

  return (
    <footer className="mt-16 border-t border-line bg-[#141414]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center border border-amber/70">
                <span className="h-2.5 w-2.5 bg-amber" />
              </span>
              <span className="font-mono text-sm font-semibold tracking-[0.28em] text-ivory">
                FRAMEWORK
              </span>
            </Link>
            <p className="mt-5 max-w-xs font-display text-2xl leading-snug text-ivory">
              Where the next generation of cinema meets opportunity.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              A Design Thinking prototype connecting Moroccan cinema graduates
              with independent producers.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">Platform</p>
            <ul className="space-y-3 text-xs text-muted">
              <li><Link href="/discover" className="hover:text-ivory">Discover Talent</Link></li>
              <li><Link href="/scripts" className="hover:text-ivory">Scripts &amp; Pitches</Link></li>
              <li><Link href="/opportunities" className="hover:text-ivory">Open Calls</Link></li>
              <li><Link href="/inbox" className="hover:text-ivory">Micro-Pitch &amp; Inbox</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">For Graduates</p>
            <ul className="space-y-3 text-xs text-muted">
              <li><Link href="/portfolio" className="hover:text-ivory">My Portfolio</Link></li>
              <li><Link href="/opportunities" className="hover:text-ivory">Apply with a Micro-Demo</Link></li>
              <li><Link href="/inbox?view=graduate" className="hover:text-ivory">Application Status</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">For Producers</p>
            <ul className="space-y-3 text-xs text-muted">
              <li><Link href="/discover" className="hover:text-ivory">Video Demo Feed</Link></li>
              <li><Link href="/scripts" className="hover:text-ivory">Project Slate</Link></li>
              <li><Link href="/inbox?view=producer" className="hover:text-ivory">Received Pitches</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-[11px] text-muted/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 FRAMEWORK · Casablanca, Morocco · University Design Thinking Project</p>
          <div className="flex items-center gap-6">
            <span>Fictional demo content · Frontend only</span>
            <button
              type="button"
              onClick={resetDemo}
              className="font-mono uppercase tracking-[0.12em] text-amber/80 hover:text-amber cursor-pointer"
            >
              Reset demo
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
