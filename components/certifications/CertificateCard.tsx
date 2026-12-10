"use client";

import { Award, CheckCircle2, ExternalLink, Eye, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { CertificationItem } from "@/types";

export function CertificateCard({ item }: { item: CertificationItem }) {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewOpen]);

  return (
    <>
      <Card className="flex h-full flex-col justify-between overflow-hidden p-0">
        <div>
          {item.imageUrl ? (
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              aria-label={`Preview certificate image for ${item.title}`}
              className="group relative block aspect-[16/11] w-full overflow-hidden border-b border-white/[0.08] bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-green"
            >
              <Image
                src={item.imageUrl}
                alt={`${item.title} certificate preview`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-obsidian/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-colors group-hover:border-electric-green/60 group-hover:text-electric-green">
                <Eye className="h-3.5 w-3.5" />
                Preview
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-3 border-b border-white/[0.06] bg-surface/40 px-6 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet/35 bg-violet/10 text-violet">
                <Award className="h-5 w-5" />
              </span>
              <span className="font-mono text-xs text-muted-grey">
                {item.category}
              </span>
            </div>
          )}

          <div className="p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="blue">{item.category}</Badge>
              {!item.isPlaceholder && item.verificationUrl && (
                <Badge variant="green">
                  <CheckCircle2 className="h-3 w-3" />
                  Verified Credential
                </Badge>
              )}
              {item.isPlaceholder && (
                <Badge variant="warning">Template Placeholder</Badge>
              )}
            </div>

            <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
              {item.title}
            </h3>

            <p className="mt-1.5 text-sm font-medium text-subtle-blue">
              {item.issuer}
            </p>

            <p className="mt-2 text-sm leading-relaxed text-muted-grey">
              {item.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-6 py-4 text-xs">
          <div className="space-y-0.5">
            <p className="font-mono text-muted-grey">{item.date}</p>
            {item.credentialId && (
              <p className="font-mono text-[11px] text-white/75">
                ID: {item.credentialId}
              </p>
            )}
          </div>

          {item.verificationUrl && (
            <a
              href={item.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-electric-green/35 bg-electric-green/10 px-3 py-1.5 font-medium text-electric-green transition-colors hover:bg-electric-green/20"
            >
              <span>Verify</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </Card>

      {/* Lightbox Modal */}
      {previewOpen && item.imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} full preview`}
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-charcoal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-xs text-muted-grey">
                  {item.issuer} · {item.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close certificate preview"
                className="rounded-lg border border-white/10 p-1.5 text-muted-grey hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/11] w-full bg-obsidian">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="90vw"
                className="object-contain p-2"
              />
            </div>

            {item.verificationUrl && (
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs">
                <span className="font-mono text-muted-grey">
                  Credential ID: {item.credentialId}
                </span>
                <a
                  href={item.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-electric-green hover:underline"
                >
                  <span>Open Official Verification</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
