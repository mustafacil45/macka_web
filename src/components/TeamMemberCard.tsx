"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { TeamMember } from "@/lib/types";
import { site } from "@/lib/site";

type Props = {
  member: TeamMember;
  index?: number;
};

function MailIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.062 2.062 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] : "";
  return `${first}${last}`.toLocaleUpperCase("tr-TR");
}

export function TeamMemberCard({ member, index = 0 }: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const email = member.email ?? site.email;
  const linkedIn = member.linkedIn ?? site.linkedIn;
  const initials = getInitials(member.name);
  const avatarTone =
    index % 3 === 2
      ? "bg-[#f2f2f2] text-[#a10f34]"
      : "bg-[#fae9ee] text-[#a10f34]";
  const role = member.role ?? "Avukat";
  const summary = member.summary ?? member.bio[1] ?? member.bio[0];

  useEffect(() => {
    if (!modalOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  return (
    <>
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-32px" }}
        transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => setModalOpen(true)}
        className="group flex min-h-[360px] w-full flex-col rounded-[8px] border border-black/[0.035] bg-white px-7 py-8 text-left shadow-[0_8px_28px_rgba(12,26,46,0.025)] transition-all hover:-translate-y-0.5 hover:border-black/[0.08] hover:shadow-[0_18px_40px_rgba(12,26,46,0.055)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a10f34]/30 sm:px-8 sm:py-9"
      >
        <div className={`flex h-[90px] w-[90px] items-center justify-center rounded-[8px] text-2xl font-bold ${avatarTone}`}>
          {initials}
        </div>
        <div className="mt-7">
          <h3 className="text-[20px] font-semibold leading-tight text-[#38495a]">
            Av. {member.name}
          </h3>
          <p className="mt-2 text-[15px] font-semibold text-[#a10f34]">{role}</p>
          {member.expertise && (
            <p className="mt-4 text-[14px] leading-6 text-[#6d7782]">
              {member.expertise}
            </p>
          )}
          <p className="mt-5 line-clamp-4 text-[15px] leading-7 text-[#7a8490]">
            {summary}
          </p>
        </div>
        <div
          className="mt-auto flex gap-3 pt-6"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <a
            href={`mailto:${email}`}
            aria-label={`${member.name} e-posta`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#f5f5f5] text-[#666] transition-colors hover:bg-[#fae9ee] hover:text-[#a10f34]"
            onClick={(e) => e.stopPropagation()}
          >
            <MailIcon />
          </a>
          <a
            href={linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#f5f5f5] text-[#666] transition-colors hover:bg-[#fae9ee] hover:text-[#a10f34]"
            onClick={(e) => e.stopPropagation()}
          >
            <LinkedInIcon />
          </a>
        </div>
      </motion.button>

      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${member.id}`}
        >
          <button
            type="button"
            className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
            aria-label="Kapat"
            onClick={() => setModalOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-primary/50 transition-colors hover:bg-[var(--color-accent-soft)] hover:text-primary"
              aria-label="Kapat"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className={`mx-auto flex h-28 w-28 shrink-0 items-center justify-center rounded-[8px] text-3xl font-bold sm:mx-0 ${avatarTone}`}>
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <h2
                  id={`modal-title-${member.id}`}
                  className="pr-8 text-2xl font-semibold tracking-tight text-primary"
                >
                  Av. {member.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#a10f34]">{role}</p>
                {member.expertise && (
                  <p className="mt-3 text-sm leading-6 text-primary/60">
                    {member.expertise}
                  </p>
                )}
                <div className="prose-macka mt-6">
                  {member.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-primary hover:bg-[var(--color-accent-soft)]"
                  >
                    <MailIcon />
                    {email}
                  </a>
                  <a
                    href={linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-primary hover:bg-[var(--color-accent-soft)]"
                  >
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
