interface ProcessStep {
  step: string;
  title: string;
  text: string;
}

interface CourseProcessProps {
  steps: ProcessStep[];
  ctaTitle: string;
  ctaText: string;
}

export default function CourseProcess({ steps, ctaTitle, ctaText }: CourseProcessProps) {
  return (
    <>
      <section className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-16 md:py-20">
        <div className="text-center mb-10">
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">PROCESS</p>
          <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 text-foreground-950">교육 진행 절차</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((p) => (
            <div key={p.step} className="bg-background-50 rounded-3xl border border-background-200 p-6">
              <span className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-primary-500 text-background-50 text-sm font-bold">{p.step}</span>
              <h3 className="mt-4 font-bold text-lg">{p.title}</h3>
              <p className="mt-1 text-sm text-foreground-600 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full px-4 md:px-10 lg:px-20 py-16 md:py-20">
        <div className="rounded-[2rem] bg-gradient-to-r from-primary-600 to-secondary-500 text-background-50 p-8 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl shadow-primary-900/15">
          <div>
            <h2 className="font-heading font-extrabold text-2xl md:text-4xl">{ctaTitle}</h2>
            <p className="mt-3 text-primary-100">{ctaText}</p>
          </div>
          <a href="/#contact" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-background-50 text-primary-700 font-bold whitespace-nowrap cursor-pointer">
            <i className="ri-mail-line mr-2"></i>교육 문의하기
          </a>
        </div>
      </section>
    </>
  );
}