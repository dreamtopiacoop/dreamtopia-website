import type { ReactNode } from 'react';
import type {
  InstructorCareerEntry,
  InstructorCertificate,
  InstructorEducationEntry,
  InstructorIsoCertificate,
  InstructorPublication,
} from '@/pages/instructors/types';

interface SectionProps {
  icon: string;
  title: string;
  children: ReactNode;
}

export function ProfileSection({ icon, title, children }: SectionProps) {
  return (
    <section className="mt-7 first:mt-0">
      <h4 className="flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-2.5 font-heading text-sm font-bold text-primary-800">
        <span className="flex h-5 w-5 items-center justify-center">
          <i className={`${icon} text-base text-primary-600`}></i>
        </span>
        {title}
      </h4>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function CareerTimeline({ items }: { items: InstructorCareerEntry[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={`${item.title}-${item.period ?? ''}`} className="rounded-2xl border border-background-200 bg-background-50 px-4 py-3">
          <p className="text-sm font-semibold leading-relaxed text-foreground-950 break-words">{item.title}</p>
          {item.period && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-primary-600">
              <span className="flex h-3.5 w-3.5 items-center justify-center">
                <i className="ri-calendar-line text-[13px]"></i>
              </span>
              {item.period}
            </p>
          )}
          {item.tasks && (
            <p className="mt-1 text-xs leading-relaxed text-foreground-600 break-words">담당 업무 : {item.tasks}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function EducationList({ items }: { items: InstructorEducationEntry[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-2.5 rounded-2xl border border-background-200 bg-background-50 px-4 py-3">
          <span className="mt-0.5 flex h-4 w-4 items-center justify-center">
            <i className="ri-check-line text-sm text-primary-500"></i>
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-relaxed text-foreground-900 break-words">{item.title}</p>
            {item.period && <p className="mt-0.5 text-xs text-foreground-500">{item.period}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function PublicationList({ items }: { items: InstructorPublication[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.date} className="rounded-2xl border border-background-200 bg-background-50 px-4 py-3">
          <span className="inline-flex items-center rounded-full bg-secondary-100 px-2.5 py-0.5 text-[11px] font-semibold text-secondary-800">
            {item.date}
          </span>
          <ul className="mt-2 space-y-1">
            {item.lines.map((line) => (
              <li key={line} className="flex items-start gap-2 text-sm leading-relaxed text-foreground-700">
                <span className="mt-2 flex h-1 w-1 shrink-0 items-center justify-center rounded-full bg-primary-400"></span>
                <span className="break-words">{line}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function IsoCertificateGroup({ items }: { items: InstructorIsoCertificate[] }) {
  return (
    <div className="rounded-2xl border border-primary-100 bg-primary-50/50 p-3.5 md:p-4">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
        <h5 className="font-heading text-sm font-bold text-foreground-950">ISO 경영시스템 관련 자격</h5>
        <span className="inline-flex items-center rounded-full bg-primary-500 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-background-50 dark:text-foreground-950">
          {items.length}개 분야
        </span>
      </div>

      <ul className="mt-3 grid grid-cols-1 auto-rows-fr gap-2 md:grid-cols-2">
        {items.map((item) => (
          <li
            key={item.code}
            className="relative flex min-w-0 flex-col justify-center gap-1 rounded-xl border border-background-200 bg-background-50 px-3 py-2.5"
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-label text-xs font-bold whitespace-nowrap text-primary-600">{item.code}</span>
              <span className="min-w-0 text-xs font-semibold leading-snug text-foreground-900 break-words">{item.name}</span>
            </div>
            {item.issuer && item.issuedAt && (
              <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] leading-relaxed text-foreground-600">
                <span><span className="sr-only">발급기관 </span>{item.issuer}</span>
                <span aria-hidden="true">·</span>
                <span><span className="sr-only">발급일 </span>{item.issuedAt}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CertificateList({
  items,
  isoItems = [],
}: {
  items: InstructorCertificate[];
  isoItems?: InstructorIsoCertificate[];
}) {
  return (
    <div className="space-y-3">
      {isoItems.length > 0 && <IsoCertificateGroup items={isoItems} />}

      {items.length > 0 && (
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.name} className="rounded-2xl border border-background-200 bg-background-50 px-4 py-3">
              <p className="text-sm font-semibold leading-relaxed text-foreground-900 break-words">{item.name}</p>
              {item.issuer && (
                <p className="mt-1 text-xs leading-relaxed text-foreground-600 break-words">발급기관 : {item.issuer}</p>
              )}
              {item.issuedAt && <p className="mt-0.5 text-xs text-foreground-500">발급일 : {item.issuedAt}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}