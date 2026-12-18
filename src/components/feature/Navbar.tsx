import { useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useContactScroll from '@/hooks/useContactScroll';
import { programCategories } from '@/mocks/programs';
import { corporateCourses } from '@/mocks/corporateCourses';
import { startupCourses } from '@/mocks/startupCourses';
import { studentCourses } from '@/mocks/studentCourses';
import { researchCourses } from '@/mocks/researchCourses';
import { traditionalMarketCourses } from '@/mocks/traditionalMarketCourses';
import KakaoTalkButton from '@/components/feature/KakaoTalkButton';

interface TraditionalMarketMenuItem {
  label: string;
  to: string;
  icon: string;
  children?: TraditionalMarketMenuItem[];
}

const routeMap: Record<string, string> = {
  corporate: '/corporate',
  startup: '/startup',
  student: '/student',
  research: '/research',
  'traditional-market': '/traditional-market',
};

const slugMap: Record<string, string[]> = {
  corporate: corporateCourses.map((c) => c.slug),
  startup: startupCourses.map((c) => c.slug),
  student: studentCourses.map((c) => c.slug),
  research: researchCourses.map((c) => c.slug),
  'traditional-market': traditionalMarketCourses.map((c) => c.slug),
};

const traditionalMarketMenu: TraditionalMarketMenuItem[] = [
  { label: '사업 소개', to: '/traditional-market#intro', icon: 'ri-information-line' },
  {
    label: '친절시장 만들기',
    to: '/traditional-market#kind-market',
    icon: 'ri-heart-3-line',
    children: [
      { label: '찾아가는 현장교육', to: '/traditional-market#visiting', icon: 'ri-road-map-line' },
      { label: '상인특화교육', to: '/traditional-market#merchant', icon: 'ri-user-voice-line' },
    ],
  },
];

const categoryHref = (id: string) => routeMap[id] ?? `#${id}`;

const courseHref = (categoryId: string, index: number) => {
  const slug = slugMap[categoryId]?.[index];
  return slug ? `${routeMap[categoryId]}#${slug}` : `#${categoryId}`;
};

export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const { pathname } = useLocation();
  const scrollToContact = useContactScroll();

  const handleContact = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(null);
    setMobile(false);
    scrollToContact();
  };

  const isHome = pathname === '/';
  const isAbout = pathname.startsWith('/about') || pathname.startsWith('/instructors');
  const isCategory = (id: string) => pathname.startsWith(routeMap[id] ?? `/${id}`);

  return (
    <header className="sticky top-0 z-50 w-full bg-background-50/90 backdrop-blur border-b border-background-200">
      <nav className="flex items-center justify-between h-20 px-4 md:px-10">
        <Link to="/" className="flex items-center gap-2.5 cursor-pointer">
          <img
            src="https://storage.helloreaddy.io/project_files/5f39c182-0a41-433e-b594-8c6676606105/8a81cb96-34a7-48b2-bb6f-d438cebcb1bb_compressed_--.webp"
            alt="협동조합 드림토피아 로고"
            title="협동조합 드림토피아"
            className="h-11 w-11 shrink-0 object-contain"
          />
          <span className="leading-tight">
            <span className="block font-heading font-extrabold text-xl text-foreground-950">드림토피아</span>
            <span className="block font-label text-[10px] tracking-[0.2em] text-primary-500">DREAMTOPIA</span>
          </span>
        </Link>

        <ul className="hidden xl:flex items-center gap-0.5 rounded-full bg-background-100 p-1.5">
          <li>
            <Link to="/" className={`block px-4 py-2.5 rounded-full text-sm whitespace-nowrap cursor-pointer ${isHome ? 'bg-background-50 font-semibold text-primary-600 shadow-sm' : 'text-foreground-700 hover:bg-background-50 hover:text-primary-600'}`}>
              홈
            </Link>
          </li>
          <li
            className="relative"
            onMouseEnter={() => setOpen('about')}
            onMouseLeave={() => setOpen(null)}
          >
            <Link to="/about" className={`flex items-center gap-0.5 px-4 py-2.5 rounded-full text-sm whitespace-nowrap cursor-pointer ${open === 'about' || isAbout ? 'bg-background-50 text-primary-600' : 'text-foreground-700 hover:bg-background-50 hover:text-primary-600'}`}>
              소개
              <i className={`ri-arrow-down-s-line transition-transform ${open === 'about' ? 'rotate-180' : ''}`}></i>
            </Link>
            {open === 'about' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-56">
                <div className="bg-background-50 rounded-2xl shadow-xl border border-background-200 p-2 fade-up">
                  <Link to="/about#company" onClick={() => setOpen(null)} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm text-foreground-700 hover:bg-primary-50 hover:text-primary-700 cursor-pointer">
                    <i className="ri-building-4-line text-primary-500"></i> 기업소개
                  </Link>
                  <Link to="/about#instructors" onClick={() => setOpen(null)} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm text-foreground-700 hover:bg-primary-50 hover:text-primary-700 cursor-pointer">
                    <i className="ri-team-line text-primary-500"></i> 강사소개
                  </Link>
                </div>
              </div>
            )}
          </li>
          {programCategories.map((c) => (
            <li
              key={c.id}
              className="relative"
              onMouseEnter={() => setOpen(c.id)}
              onMouseLeave={() => setOpen(null)}
            >
              <Link to={categoryHref(c.id)} className={`flex items-center gap-0.5 px-4 py-2.5 rounded-full text-sm whitespace-nowrap cursor-pointer ${open === c.id || isCategory(c.id) ? 'bg-background-50 text-primary-600' : 'text-foreground-700 hover:bg-background-50 hover:text-primary-600'}`}>
                {c.title}
                <i className={`ri-arrow-down-s-line transition-transform ${open === c.id ? 'rotate-180' : ''}`}></i>
              </Link>
              {open === c.id && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-80">
                  <div className="bg-background-50 rounded-2xl shadow-xl border border-background-200 p-2 fade-up">
                    {c.id === 'traditional-market'
                      ? traditionalMarketMenu.map((item) => (
                          <div key={item.label}>
                            <Link
                              to={item.to}
                              onClick={() => setOpen(null)}
                              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium text-foreground-700 hover:bg-primary-50 hover:text-primary-700 cursor-pointer"
                            >
                              <i className={`${item.icon} text-primary-500`}></i> {item.label}
                            </Link>
                            {item.children && (
                              <div className="mt-0.5 mb-1 ml-6 pl-3 border-l border-background-200 flex flex-col gap-0.5">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.label}
                                    to={child.to}
                                    onClick={() => setOpen(null)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-foreground-600 hover:bg-primary-50 hover:text-primary-700 cursor-pointer"
                                  >
                                    <i className={`${child.icon} text-primary-400 text-sm`}></i> {child.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))
                      : c.courses.map((course, i) => (
                          <Link key={course} to={courseHref(c.id, i)} onClick={() => setOpen(null)} className="block px-4 py-2.5 rounded-xl text-sm text-foreground-700 hover:bg-primary-50 hover:text-primary-700 cursor-pointer">
                            {course}
                          </Link>
                        ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-[10px] shrink-0">
          <KakaoTalkButton variant="desktop" />
          <a href="/#contact" onClick={handleContact} className="hidden xl:inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary-500 text-background-50 text-sm font-semibold shadow-md shadow-primary-500/25 hover:bg-primary-600 whitespace-nowrap cursor-pointer">
            <i className="ri-chat-3-line"></i> 문의하기
          </a>
          <KakaoTalkButton variant="compact" />
          <button type="button" onClick={() => setMobile(!mobile)} className="xl:hidden w-10 h-10 flex items-center justify-center cursor-pointer" aria-label="메뉴">
            <i className={`${mobile ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
          </button>
        </div>
      </nav>

      {mobile && (
        <div className="xl:hidden px-4 pb-6 border-t border-background-200">
          <Link to="/" className={`block py-3 ${isHome ? 'font-semibold text-primary-600' : 'text-foreground-700'}`}>홈</Link>
          <details className={`border-t border-background-200 py-3 ${isAbout ? 'text-primary-600' : ''}`}>
            <summary className={`cursor-pointer list-none flex items-center justify-between ${isAbout ? 'font-semibold' : 'font-medium'}`}>
              소개
              <i className="ri-arrow-down-s-line"></i>
            </summary>
            <div className="mt-2 pl-3">
              <Link to="/about#company" onClick={() => setMobile(false)} className="block py-1.5 text-sm text-foreground-600">기업소개</Link>
              <Link to="/about#instructors" onClick={() => setMobile(false)} className="block py-1.5 text-sm text-foreground-600">강사소개</Link>
            </div>
          </details>
          {programCategories.map((c) => (
            <details key={c.id} className={`border-t border-background-200 py-3 ${isCategory(c.id) ? 'text-primary-600' : ''}`}>
              <summary className={`cursor-pointer list-none flex items-center justify-between ${isCategory(c.id) ? 'font-semibold' : 'font-medium'}`}>
                {c.title}
                <i className="ri-arrow-down-s-line"></i>
              </summary>
              <div className="mt-2 pl-3">
                {c.id === 'traditional-market'
                  ? traditionalMarketMenu.map((item) => (
                      <div key={item.label}>
                        <Link
                          to={item.to}
                          onClick={() => setMobile(false)}
                          className="flex items-center gap-2 py-1.5 text-sm font-medium text-foreground-700"
                        >
                          <i className={`${item.icon} text-primary-500`}></i> {item.label}
                        </Link>
                        {item.children && (
                          <div className="mt-0.5 mb-1 ml-3 pl-3 border-l border-background-200 flex flex-col">
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.to}
                                onClick={() => setMobile(false)}
                                className="flex items-center gap-2 py-1.5 text-sm text-foreground-600"
                              >
                                <i className={`${child.icon} text-primary-400 text-sm`}></i> {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  : c.courses.map((course, i) => (
                      <Link key={course} to={courseHref(c.id, i)} onClick={() => setMobile(false)} className="block py-1.5 text-sm text-foreground-600">{course}</Link>
                    ))}
              </div>
            </details>
          ))}
          <div className="mt-4 flex flex-col gap-[10px]">
            <KakaoTalkButton variant="full" onClick={() => setMobile(false)} />
            <a href="/#contact" onClick={handleContact} className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary-500 text-background-50 text-sm font-semibold whitespace-nowrap cursor-pointer">
              <i className="ri-chat-3-line"></i> 문의하기
            </a>
          </div>
        </div>
      )}
    </header>
  );
}