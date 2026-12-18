interface PageAction {
  label: string;
  href: string;
  icon: string;
  primary?: boolean;
}

interface PageHeroProps {
  category: string;
  badgeIcon: string;
  badgeText: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  actions?: PageAction[];
}

export default function PageHero({ category, badgeIcon, badgeText, titleLead, titleAccent, description, actions = [] }: PageHeroProps) {
  return (
    <section className="relative w-full bg-gradient-to-b from-primary-100 via-background-50 to-background-50 overflow-hidden">
      <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-accent-200/50 blur-3xl"></div>
      <div className="absolute top-10 -left-24 w-[320px] h-[320px] rounded-full bg-secondary-200/40 blur-3xl"></div>
      <div className="relative px-4 md:px-10 lg:px-20 py-12 md:py-20">
        <nav className="flex items-center gap-2 text-xs md:text-sm text-foreground-500">
          <a href="/" className="hover:text-primary-600 cursor-pointer">홈</a>
          <i className="ri-arrow-right-s-line"></i>
          <span className="text-primary-600 font-semibold">{category}</span>
        </nav>
        <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-50 border border-background-200 shadow-sm text-xs md:text-sm text-foreground-700">
              <i className={`${badgeIcon} text-primary-500`}></i>
              {badgeText}
            </span>
            <h1 className="font-heading font-extrabold text-3xl md:text-5xl mt-5 leading-[1.3] text-foreground-950">
              {titleLead}<br />
              <span className="text-primary-600">{titleAccent}</span>
            </h1>
            <p className="mt-5 text-foreground-600 text-sm md:text-base leading-relaxed">{description}</p>
          </div>
          {actions.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {actions.map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  className={
                    a.primary
                      ? 'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-500 text-background-50 text-sm font-semibold shadow-lg shadow-primary-500/25 hover:bg-primary-600 whitespace-nowrap cursor-pointer'
                      : 'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-background-50 border border-background-300 text-foreground-800 text-sm font-semibold hover:border-primary-400 hover:text-primary-600 whitespace-nowrap cursor-pointer'
                  }
                >
                  <i className={a.icon}></i> {a.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}