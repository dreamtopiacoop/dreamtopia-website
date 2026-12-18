import type { CSSProperties } from 'react';
import type { Instructor } from '@/pages/instructors/types';

interface Props {
  instructor: Instructor;
  /** 사진 영역(4:3)에 적용할 추가 클래스 */
  className?: string;
  /** 클릭 시 동작 (상세 프로필 열기) */
  onClick?: () => void;
  clickable?: boolean;
}

const DEFAULT_TOP = 8;
const DEFAULT_HEIGHT = 200;

/**
 * 배경이 제거된 인물 사진을 4:3 프레임 안에서
 * 상반신(가슴 아래 ~ 허리 위) 중심으로 잘라 보여줍니다.
 * - photoTop : 사진 상단이 프레임 상단에서 떨어지는 위치(%)
 * - photoHeight : 프레임 높이 대비 사진 높이(%)
 * 두 값을 인물별로 조정해 얼굴 크기와 눈높이를 맞춥니다.
 */
export default function InstructorPhoto({ instructor, className = '', onClick, clickable = false }: Props) {
  const src = instructor.photo ?? instructor.detailImage ?? instructor.image;
  const top = instructor.photoTop ?? DEFAULT_TOP;
  const height = instructor.photoHeight ?? DEFAULT_HEIGHT;

  const imgStyle: CSSProperties = {
    top: `${top}%`,
    height: `${height}%`,
    left: '50%',
    transform: 'translateX(-50%)',
  };

  const frameClass = `relative aspect-[4/3] w-full overflow-hidden bg-[#F3F5F7] ${className}`;

  if (!src) {
    return (
      <div className={frameClass}>
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-foreground-400">
          <span className="flex h-16 w-16 items-center justify-center">
            <i className="ri-user-line text-4xl"></i>
          </span>
          <span className="text-sm font-medium">프로필 준비 중</span>
        </div>
      </div>
    );
  }

  const image = (
    <img
      src={src}
      alt={`${instructor.name} 프로필 사진`}
      title={`드림토피아 강사 ${instructor.name}`}
      className="absolute max-w-none object-cover"
      style={imgStyle}
    />
  );

  if (!clickable) {
    return <div className={frameClass}>{image}</div>;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${instructor.name} 강사 상세 프로필 보기`}
      className={`${frameClass} block cursor-pointer`}
    >
      {image}
    </button>
  );
}