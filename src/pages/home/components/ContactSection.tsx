import { useState, type ChangeEvent, type FormEvent } from 'react';
import { corporateCourses } from '@/mocks/corporateCourses';
import { startupCourses } from '@/mocks/startupCourses';
import { studentCourses } from '@/mocks/studentCourses';
import { researchCourses } from '@/mocks/researchCourses';
import { traditionalMarketCourses } from '@/mocks/traditionalMarketCourses';

const SUBMIT_ADDR = 'https://readdy.ai/api/form/dc7pbu1f9nbr31sp8ou0';

const categoryCourses: Record<string, string[]> = {
  '기업교육': corporateCourses.map((c) => c.title),
  '취업/학생 교육': studentCourses.map((c) => c.title),
  '창업교육': startupCourses.map((c) => c.title),
  '리서치 서비스': researchCourses.map((c) => c.title),
  '전통시장활성화 사업': traditionalMarketCourses.map((c) => c.title),
};

const categories = Object.keys(categoryCourses);

const guides = [
  { icon: 'ri-phone-line', title: '전화 상담', text: '051-893-3600', sub: '평일 09:00 ~ 18:00' },
  { icon: 'ri-mail-line', title: '이메일', text: 'dreamtopia_coop@naver.com', sub: '24시간 접수 가능' },
  { icon: 'ri-time-line', title: '회신 안내', text: '영업일 기준 1일 이내', sub: '담당 컨설턴트가 연락드립니다' },
];

export default function ContactSection() {
  const [category, setCategory] = useState<string>(categories[0]);
  const [course, setCourse] = useState<string>(categoryCourses[categories[0]][0]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');
  const [textCount, setTextCount] = useState(0);

  const handleCategory = (e: ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value;
    setCategory(next);
    setCourse(categoryCourses[next][0]);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.currentTarget;
    const raw = new FormData(form);
    const payload = new URLSearchParams();

    const alt = String(raw.get('company_alt') ?? '').trim();
    raw.forEach((value, key) => {
      if (key === 'company_alt') return;
      const text = String(value).trim();
      if (text) payload.append(key, text);
    });

    if (alt) {
      setStatus('success');
      setMessage('상담 신청이 접수되었습니다. 담당 컨설턴트가 곧 연락드립니다.');
      return;
    }

    setStatus('sending');
    setMessage('');

    try {
      const response = await fetch(SUBMIT_ADDR, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
      const responseText = await response.text();
      let parsed: { code?: string; message?: string; meta?: { message?: string; detail?: string } } | null = null;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = null;
      }

      const serverMessage = parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || '';
      const ok = response.ok && parsed?.code === 'OK';

      if (!ok || serverMessage.includes('spam')) {
        setStatus('error');
        setMessage(serverMessage || `신청을 접수하지 못했습니다. 잠시 후 다시 시도해 주세요. (${response.status})`);
        return;
      }

      setStatus('success');
      setMessage('상담 신청이 접수되었습니다. 담당 컨설턴트가 곧 연락드립니다.');
      form.reset();
      setCategory(categories[0]);
      setCourse(categoryCourses[categories[0]][0]);
      setTextCount(0);
    } catch {
      setStatus('error');
      setMessage('네트워크 오류로 신청을 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    }
  };

  return (
    <section id="contact" className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-16 md:py-24 scroll-mt-20">
      <div className="text-center mb-10 md:mb-14">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">CONTACT</p>
        <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 text-foreground-950">희망 과정을 선택하고 상담을 신청하세요</h2>
        <p className="mt-4 text-foreground-600 text-sm md:text-base">분야와 과정을 알려주시면 담당 컨설턴트가 맞춤 과정을 제안해 드립니다.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        <aside className="lg:col-span-2 rounded-[2rem] bg-gradient-to-br from-primary-600 to-secondary-500 text-background-50 p-7 md:p-9 shadow-xl shadow-primary-900/15">
          <p className="font-label text-xs tracking-[0.2em] text-primary-100">DREAMTOPIA CONSULTING</p>
          <h3 className="font-heading font-extrabold text-2xl md:text-3xl mt-3 leading-snug">대상과 목적에 맞는<br />교육을 함께 설계합니다</h3>
          <p className="mt-4 text-sm text-primary-100 leading-relaxed">기업교육·취업/학생 교육·창업교육·리서치 서비스·전통시장활성화 5개 분야 전 과정을 상담해 드립니다.</p>
          <ul className="mt-8 space-y-4">
            {guides.map((g) => (
              <li key={g.title} className="flex items-start gap-3">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-background-50/15 flex items-center justify-center">
                  <i className={`${g.icon} text-lg`}></i>
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-primary-100">{g.title}</p>
                  <p className="font-semibold text-sm md:text-base break-words">{g.text}</p>
                  <p className="text-xs text-primary-100 mt-0.5">{g.sub}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <form
          className="lg:col-span-3 bg-background-50 rounded-[2rem] border border-background-200 p-6 md:p-9 shadow-sm"
          data-readdy-form
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label htmlFor="name" className="block text-sm font-semibold text-foreground-800 mb-2">이름 <span className="text-primary-500">*</span></label>
              <input id="name" name="name" type="text" required maxLength={40} placeholder="홍길동" className="box-border w-full px-4 py-3 rounded-xl bg-background-100 border border-background-200 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:bg-background-50" />
            </div>
            <div className="min-w-0">
              <label htmlFor="phone" className="block text-sm font-semibold text-foreground-800 mb-2">연락처 <span className="text-primary-500">*</span></label>
              <input id="phone" name="phone" type="tel" required maxLength={20} placeholder="010-0000-0000" className="box-border w-full px-4 py-3 rounded-xl bg-background-100 border border-background-200 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:bg-background-50" />
            </div>
            <div className="min-w-0">
              <label htmlFor="email" className="block text-sm font-semibold text-foreground-800 mb-2">이메일 <span className="text-primary-500">*</span></label>
              <input id="email" name="email" type="email" required maxLength={80} placeholder="you@example.com" className="box-border w-full px-4 py-3 rounded-xl bg-background-100 border border-background-200 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:bg-background-50" />
            </div>
            <div className="min-w-0">
              <label htmlFor="organization" className="block text-sm font-semibold text-foreground-800 mb-2">소속 / 기관</label>
              <input id="organization" name="organization" type="text" maxLength={60} placeholder="예) ○○고등학교, ○○기업" className="box-border w-full px-4 py-3 rounded-xl bg-background-100 border border-background-200 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:bg-background-50" />
            </div>
            <div className="min-w-0">
              <label htmlFor="category" className="block text-sm font-semibold text-foreground-800 mb-2">희망 분야 <span className="text-primary-500">*</span></label>
              <select id="category" name="category" required value={category} onChange={handleCategory} className="box-border w-full px-4 py-3 rounded-xl bg-background-100 border border-background-200 text-sm text-foreground-900 focus:outline-none focus:border-primary-400 focus:bg-background-50 cursor-pointer">
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="course" className="block text-sm font-semibold text-foreground-800 mb-2">희망 과정 <span className="text-primary-500">*</span></label>
              <select id="course" name="course" required value={course} onChange={(e) => setCourse(e.target.value)} className="box-border w-full px-4 py-3 rounded-xl bg-background-100 border border-background-200 text-sm text-foreground-900 focus:outline-none focus:border-primary-400 focus:bg-background-50 cursor-pointer">
                {categoryCourses[category].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="message" className="block text-sm font-semibold text-foreground-800">문의 내용</label>
              <span className="text-xs text-foreground-400">{textCount} / 500</span>
            </div>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={500}
              placeholder="교육 대상, 인원, 희망 일정 등 궁금하신 내용을 적어주세요."
              onChange={(e) => setTextCount(e.target.value.length)}
              className="box-border w-full px-4 py-3 rounded-xl bg-background-100 border border-background-200 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:bg-background-50 resize-none"
            ></textarea>
          </div>

          <input
            type="text"
            name="company_alt"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            readOnly
            className="form-assist-field"
          />

          {message && (
            <p className={`mt-4 flex items-start gap-2 text-sm rounded-xl px-4 py-3 ${status === 'success' ? 'bg-primary-50 text-primary-700' : 'bg-accent-100 text-foreground-900'}`}>
              <i className={`${status === 'success' ? 'ri-checkbox-circle-line' : 'ri-error-warning-line'} mt-0.5`}></i>
              <span>{message}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-primary-500 text-background-50 font-semibold shadow-lg shadow-primary-500/25 hover:bg-primary-600 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
          >
            <i className={status === 'sending' ? 'ri-loader-4-line animate-spin' : 'ri-send-plane-line'}></i>
            {status === 'sending' ? '접수 중...' : '상담 신청하기'}
          </button>
          <p className="mt-3 text-xs text-foreground-500 text-center">보내주신 정보는 상담 안내 목적으로만 사용됩니다.</p>
        </form>
      </div>
    </section>
  );
}