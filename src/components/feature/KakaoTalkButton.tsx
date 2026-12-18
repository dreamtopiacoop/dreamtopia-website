const KAKAO_CHAT_URL = 'https://pf.kakao.com/_MxbKxmX/chat';

type KakaoTalkButtonProps = {
  /** desktop: 헤더 우측 텍스트 버튼 / compact: 모바일 헤더 아이콘 버튼 / full: 모바일 메뉴 전체 너비 버튼 */
  variant?: 'desktop' | 'compact' | 'full';
  onClick?: () => void;
};

/**
 * 상단 헤더의 '문의하기' 버튼 왼쪽에 배치되는 카카오톡 1:1 상담 버튼입니다.
 * PC 에서는 새 탭으로, 모바일에서는 카카오톡 상담 페이지로 연결됩니다.
 */
export default function KakaoTalkButton({ variant = 'desktop', onClick }: KakaoTalkButtonProps) {
  const baseClass =
    'items-center justify-center whitespace-nowrap rounded-full bg-[#FEE500] font-semibold text-foreground-950 shadow-md shadow-foreground-950/10 transition-colors duration-200 hover:bg-[#FADA0A] cursor-pointer';

  if (variant === 'compact') {
    return (
      <a
        href={KAKAO_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="카카오톡 상담 열기"
        onClick={onClick}
        className={`${baseClass} xl:hidden flex h-10 w-10 shrink-0`}
      >
        <i className="ri-kakao-talk-fill text-xl leading-none" aria-hidden="true"></i>
      </a>
    );
  }

  if (variant === 'full') {
    return (
      <a
        href={KAKAO_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="카카오톡 상담 열기"
        onClick={onClick}
        className={`${baseClass} flex w-full gap-2 px-5 py-3 text-sm`}
      >
        <i className="ri-kakao-talk-fill text-lg leading-none" aria-hidden="true"></i>
        카카오톡 상담
      </a>
    );
  }

  return (
    <a
      href={KAKAO_CHAT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="카카오톡 상담 열기"
      onClick={onClick}
      className={`${baseClass} hidden xl:inline-flex gap-2 px-5 py-3 text-sm`}
    >
      <i className="ri-kakao-talk-fill text-lg leading-none" aria-hidden="true"></i>
      카카오톡 상담
    </a>
  );
}