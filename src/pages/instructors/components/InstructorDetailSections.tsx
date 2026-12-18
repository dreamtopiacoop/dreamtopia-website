import type { ReactNode } from 'react';
import type {
  InstructorCareerEntry,
  InstructorCertificate,
  InstructorEducationEntry,
  InstructorPublication,
} from '@/pages/instructors/types';

interface SectionProps {
  title: string;
  children: ReactNode;
}

export function ProfileSection({ title, children }: SectionProps) {
  return (
    <section className="border-t border-background-200 pt-7 first:border-t-0 first:pt-0">
      <h4 className="font-heading text-base font-bold tracking-tight text-primary-600">{title}</h4>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function CareerTimeline({ items }: { items: InstructorCareerEntry[] }) {
  return (
    <ul className="divide-y divide-background-200">
      {items.map((item) => (
        <li key={`${item.title}-${item.period ?? ''}`} className="py-3.5 first:pt-0 last:pb-0">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <p className="text-base font-semibold leading-relaxed text-foreground-950 break-words">{item.title}</p>
            {item.period && <p className="shrink-0 text-sm text-foreground-500">{item.period}</p>}
          </div>
          {item.tasks && (
            <p className="mt-1 text-sm leading-relaxed text-foreground-600 break-words">담당 업무 : {item.tasks}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function EducationList({ items }: { items: InstructorEducationEntry[] }) {
  return (
    <ul className="divide-y divide-background-200">
      {items.map((item) => (
        <li
          key={item.title}
          className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <p className="text-base font-medium leading-relaxed text-foreground-900 break-words">{item.title}</p>
          {item.period && <p className="shrink-0 text-sm text-foreground-500">{item.period}</p>}
        </li>
      ))}
    </ul>
  );
}

export function PublicationList({ items }: { items: InstructorPublication[] }) {
  return (
    <ul className="divide-y divide-background-200">
      {items.map((item) => (
        <li key={item.date} className="py-3.5 first:pt-0 last:pb-0">
          <p className="text-sm font-bold tracking-wide text-primary-600">{item.date}</p>
          <ul className="mt-1.5 space-y-1">
            {item.lines.map((line) => (
              <li key={line} className="text-base leading-relaxed text-foreground-700 break-words">
                {line}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function CertificateList({ items }: { items: InstructorCertificate[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.name} className="border-b border-background-200 py-3 last:border-b-0">
          <p className="text-base font-medium leading-relaxed text-foreground-900 break-words">{item.name}</p>
          {(item.issuer || item.issuedAt) && (
            <p className="mt-1 text-sm leading-relaxed text-foreground-500 break-words">
              {item.issuer ? `발급기관 : ${item.issuer}` : ''}
              {item.issuer && item.issuedAt ? ' · ' : ''}
              {item.issuedAt ?? ''}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}