import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * 페이지 경로가 바뀔 때마다 자동으로 페이지 최상단으로 이동시킵니다.
 * 해시(#)가 포함된 링크(예: /about#instructors, 특정 과정 카드)는 해당 요소로 이동합니다.
 * 같은 페이지 안에서 다른 영역으로 이동할 때는 부드럽게 스크롤합니다.
 */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isSamePage = prevPathRef.current === pathname;
    prevPathRef.current = pathname;

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        // 같은 페이지 안에서의 앵커 이동만 부드럽게 처리합니다.
        target.scrollIntoView({ behavior: isSamePage ? 'smooth' : 'auto', block: 'start' });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash, key]);

  return null;
}