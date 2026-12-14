"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  width: number;
  height: number;
  title: string; // e.g. the company name
  subtitle: string; // e.g. the role
};

export function CertificateViewer({
  src,
  width,
  height,
  title,
  subtitle,
}: Props) {
  const [open, setOpen] = useState(false);
  // Start fetching the image as soon as the link is hovered/focused, so it is
  // ready by the time the card opens. (Lazy images in a closed dialog never load.)
  const [warm, setWarm] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onMouseEnter={() => setWarm(true)}
        onFocus={() => setWarm(true)}
        onTouchStart={() => setWarm(true)}
        aria-haspopup="dialog"
        className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ink-soft underline decoration-dotted underline-offset-4 transition-colors hover:text-accent"
      >
        View certificate
        <span aria-hidden>↗</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the backdrop lands on the <dialog> itself, not its content.
          if (e.target === dialogRef.current) setOpen(false);
        }}
        aria-label={`${title} certificate`}
        className="project-dialog m-auto max-h-[90vh] w-[min(92vw,44rem)] overflow-hidden rounded-2xl border border-line bg-card p-0 text-ink shadow-2xl backdrop:bg-black/55"
      >
        <div className="flex max-h-[90vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line-soft px-5 py-4 sm:px-6">
            <div>
              <h3 className="font-serif text-lg font-semibold leading-snug text-ink">
                {title}
              </h3>
              <p className="mt-0.5 text-sm text-ink-soft">{subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent hover:text-accent"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="overflow-y-auto p-4 sm:p-5">
            {(warm || open) && (
              <Image
                src={src}
                alt={`${title}: ${subtitle} certificate`}
                width={width}
                height={height}
                sizes="(max-width: 768px) 92vw, 704px"
                loading="eager"
                className="h-auto w-full rounded-lg border border-line-soft"
              />
            )}
          </div>

          <div className="border-t border-line-soft px-5 py-3 sm:px-6">
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs uppercase tracking-wide text-ink-faint transition-colors hover:text-accent"
            >
              Open full size ↗
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
