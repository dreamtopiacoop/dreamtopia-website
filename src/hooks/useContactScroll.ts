import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// 고정 헤더 높이(h-20 = 80px)만큼 여유를 두고 상담 영역 상단을 맞춥니다.
const HEADER_OFFSET = 80;

const getContactTop = (): number | null => {
  if (typeof document === 'undefined') return null;
  const el = document.getElementById('contact');
  if (!el) return null;
  return Math.max(el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, 0);
};

/**
 * 상단 '문의하기' 버튼에서 메인 홈페이지의 상담 신청 영역(#contact)으로 이동합니다.
 * - 홈페이지에서는 부드럽게 스크롤합니다.
 * - 다른 페이지에서는 홈으로 이동한 뒤, 화면이 그려진 다음 정확한 위치로 이동합니다.
 */
export default function useContactScroll() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(() => {
    if (pathname === '/') {
      const top = getContactTop();
      if (top !== null) {
        window.scrollTo({ top, behavior: 'smooth' });
      }
      return;
    }

    navigate('/');

    // 홈 페이지가 렌더링된 후, 이미지·레이아웃이 자리 잡을 때까지 몇 차례 보정합니다.
    let tries = 0;
    const step = () => {
      const top = getContactTop();
      if (top !== null) {
        window.scrollTo({ top, behavior: 'auto' });
      }
      tries += 1;
      if (tries < 6) {
        window.setTimeout(step, tries < 3 ? 80 : 200);
      }
    };
    window.setTimeout(step, 0);
  }, [navigate, pathname]);
}