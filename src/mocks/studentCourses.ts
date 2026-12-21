import type {
  CourseBadge,
  CourseInfoTable,
  CourseModule,
  CourseProcedure,
  CourseFeature,
} from '@/mocks/corporateCourses';

export interface CourseDiagramColumn {
  title: string;
  items: string[];
}

export interface CourseDiagram {
  heading: string;
  description?: string;
  top: string;
  left: string;
  right: string;
  bridge: string;
  columns: CourseDiagramColumn[];
}

export interface StudentCourse {
  slug: string;
  title: string;
  targetGroup: string;
  target: string;
  hours: string;
  summary: string;
  badges: CourseBadge[];
  points: string[];
  curriculum?: {
    heading: string;
    description?: string;
    groups?: CourseModule[];
    tables?: CourseInfoTable[];
  };
  diagram?: CourseDiagram;
  procedure?: CourseProcedure;
  features: CourseFeature[];
}

export const studentCourses: StudentCourse[] = [
  {
    slug: 'secondary-education',
    title: '중·고등 교육',
    targetGroup: '중·고등',
    target: '중학생 · 고등학생',
    hours: '진로 비전 교육 · 인성 리더십 교육',
    summary:
      '중·고등학생을 위한 진로 비전 교육과 인성 리더십 교육을 운영합니다. 학생이 자신의 진로를 그리고 바른 인성과 리더십을 갖춘 사람으로 성장하도록 돕는 학교 밀착형 교육입니다.',
    badges: [
      { icon: 'ri-graduation-cap-line', label: '교육 대상', value: '중학생 · 고등학생' },
      { icon: 'ri-compass-3-line', label: '교육 영역', value: '진로 · 인성' },
      { icon: 'ri-school-line', label: '운영 형태', value: '학교 밀착형' },
    ],
    points: [
      '진로 비전 교육으로 자신의 미래를 설계하기',
      '인성 리더십 교육으로 바른 인성과 리더십 기르기',
      '학생이 함께 참여하는 활동 중심 수업',
      '학교 현장에 맞춘 학년별 운영',
    ],
    curriculum: {
      heading: '교육 내용',
      description: '중·고등 교육은 진로 비전 교육과 인성 리더십 교육 두 가지 영역으로 구성됩니다.',
      groups: [
        {
          title: '진로 비전 교육',
          items: [
            '자신의 진로를 인식하고 방향 그리기',
            '진로 탐색 활동을 통한 비전 설정',
            '학생 상호작용 중심의 참여형 진로 수업',
          ],
        },
        {
          title: '인성 리더십 교육',
          items: [
            '바른 인성과 더불어 살아가는 태도 기르기',
            '학생 스스로 리더십을 발휘하는 활동',
            '모둠활동·조별과제를 통한 협력 경험',
          ],
        },
      ],
    },
    features: [
      {
        icon: 'ri-compass-3-line',
        title: '진로 비전 교육',
        text: '학생이 자신의 진로를 인식하고 미래의 비전을 세우도록 이끄는 진로 중심 교육입니다.',
      },
      {
        icon: 'ri-team-line',
        title: '인성 리더십 교육',
        text: '바른 인성과 협력의 리더십을 함께 기르는 인성·리더십 교육입니다.',
      },
    ],
  },
  {
    slug: 'success-job',
    title: '성공취업 교육 프로그램',
    targetGroup: '청년',
    target: '취업 준비생 · 위탁 목표 기업 지원자',
    hours: '4단계 추진 전략',
    summary:
      '위탁 목표 기업의 요구방향에 맞춘 교육프로그램을 통해 보다 전문화되고 체계화된 맞춤형 취업교육을 실시합니다. 자기진단부터 실전 직무역량까지 4단계로 이어지는 성공취업 프로그램입니다.',
    badges: [
      { icon: 'ri-user-search-line', label: '교육 대상', value: '취업 준비생' },
      { icon: 'ri-route-line', label: '추진 전략', value: '4단계' },
      { icon: 'ri-briefcase-4-line', label: '운영 방식', value: '기업 맞춤형' },
    ],
    points: [
      '나는 어떤 사람인가 — 자기이해 · 강점 찾기',
      '어떻게 할 것인가 — 기업 직무에 맞춘 역량 강화 교육 실시',
      '무엇을 할 것인가 — 전략수립 및 도전',
      '위탁 목표 기업의 요구방향에 맞춘 맞춤형 취업교육',
    ],
    curriculum: {
      heading: '교육 내용',
      description:
        '나를 이해하는 것에서 출발해 기업 직무에 맞는 역량을 기르고, 구체적인 취업 전략을 세워 도전하는 3개 영역으로 구성됩니다.',
      groups: [
        {
          title: '나는 어떤 사람인가? — 자기이해 · 강점 찾기',
          items: [
            '흥미와 적성, 채능, 적극 기여성, 성격, 행동유형, 기질 검사 실시',
            '자신에 대한 이해, 자기개발 파악',
            '직업 · 직무 선택을 위한 자신의 강점 파악하기',
            '직무관련 경험 정리서 작성',
            '필요한 경험들이나 직무 관련 교육 내용 정리',
          ],
        },
        {
          title: '어떻게 할 것인가? — 기업 직무에 맞춘 역량 강화 교육 실시',
          items: [
            '자신의 흥미와 적성을 바탕으로 자신에게 맞는 직무역량 파악하기',
            '기업의 인재상과 직무에 대한 구체적인 실무 내용 파악 및 적합기반 훈련',
            '직무분석을 통한 자신의 정확한 HOW TO 모델 개발',
          ],
        },
        {
          title: '무엇을 할 것인가? — 전략수립 및 도전',
          items: [
            '성공적인 커리어 개발을 위한 구체적인 Action Plan 작성',
            '기업이 필요로 하는 역량과 경쟁력 있는 자신감 고취',
            '지원 기업의 채용시기와 직무에 맞춘 취업 전략 수립',
            '기업의 핵심인재로서의 새로운 도전',
          ],
        },
      ],
    },
    procedure: {
      heading: '성공취업 프로그램 추진 4단계 전략',
      description: '자기진단부터 커리어 트랙·정밀 직무 역량 실전까지 4단계로 추진됩니다.',
      steps: [
        {
          no: '01',
          title: '자기진단',
          text: '직업선호도·흥미·성격 검사, 경험분석, 흥미·기술능력 향상, 돌발기준 설정을 통해 나를 진단합니다.',
        },
        {
          no: '02',
          title: '실전 가능한 직무설정',
          text: '이미지업 트렌드, NCS기반 직무이해(직무·직무기술서), 직무를 위한 역량 설정으로 실전 가능한 직무를 정합니다.',
        },
        {
          no: '03',
          title: '맞춤형 직무와 블라인드 역량 개발',
          text: '반드시 붙이는 입사지원서 작성법, 구조화 면접전략, 이력·직무 면접전략(PT)으로 역량을 개발합니다.',
        },
        {
          no: '04',
          title: '커리어 트랙 및 정밀 직무 역량 실전',
          text: '갈등관리 → 직무역량 강화, 개별 맞춤형 1:1 진로코칭으로 실전 역량을 완성합니다.',
        },
      ],
    },
    features: [
      {
        icon: 'ri-focus-3-line',
        title: '자기이해 중심 출발',
        text: '다양한 검사와 경험 정리를 바탕으로 자신의 강점을 정확히 파악하는 것에서 취업 전략을 시작합니다.',
      },
      {
        icon: 'ri-briefcase-4-line',
        title: '기업 맞춤형 훈련',
        text: '위탁 목표 기업의 인재상과 직무 요구방향에 맞춰 실무 중심의 맞춤형 취업교육을 실시합니다.',
      },
    ],
  },
  {
    slug: 'ncs-blind',
    title: '공기업/대기업 NCS기반 블라인드 채용 프로그램',
    targetGroup: '청년',
    target: '공기업 · 대기업 취업 준비생',
    hours: '4개 영역 (NCS가이드 · 입사지원서 · 필기 · 면접)',
    summary:
      '15년 이상 공기업/대기업 인사팀 담당 근무경력을 가진 NCS전문 강사가 최근 채용시장 트랜드를 분석하고 취업 준비생에게 맞는 공기업/대기업 맞춤 취업 컨설팅 프로그램입니다.',
    badges: [
      { icon: 'ri-user-search-line', label: '교육 대상', value: '공기업 · 대기업 준비생' },
      { icon: 'ri-award-line', label: '전문 강사진', value: 'NCS 전문 강사' },
      { icon: 'ri-layout-masonry-line', label: '교육 영역', value: '4개 영역' },
    ],
    points: [
      '15년 이상 공기업/대기업 인사팀 근무경력 강사진의 채용시장 트랜드 분석',
      '능력 중심 인재 채용 NCS가이드부터 면접전략까지 4개 영역 구성',
      '취업 준비생에게 맞는 공기업/대기업 맞춤 취업 컨설팅',
      '블라인드 채용 제도에 맞춘 실전 대비',
    ],
    curriculum: {
      heading: '교육 내용',
      description: '능력 중심 인재 채용 NCS가이드 · 입사지원서 작성 · 필기시험 · 면접전략의 4개 영역으로 구성됩니다.',
      groups: [
        {
          title: '능력 중심 인재 채용 NCS가이드',
          items: [
            '채용시장 트랜드',
            '능력중심 블라인드 채용 개요',
            '지역인재육성 채용 제도',
            '우대정책 활용법',
            'Target 기업 선정 방법 (전공, 적성별)',
            '성공취업 전략',
          ],
        },
        {
          title: '입사지원서 작성',
          items: [
            '기업 채용 공고문 분석',
            '직무 기술서 활용',
            'NCS기반 입사지원서 작성법',
            '자기소개서 작성',
            '경험/경력 기술서 작성',
            '인성검사 대비',
          ],
        },
        {
          title: '필기시험',
          items: [
            '직무능력평가',
            '직업기초능력 평가 (100p)',
            '기업별 출제경향',
            '인턴십 활용법',
            '필기시험 합격 전략',
            '모의평가 및 해설',
            '기타평가 (한국사, 영어 등)',
          ],
        },
        {
          title: '면접전략',
          items: [
            '면접 트랜드',
            '경험 면접',
            '상황 면접',
            '발표 면접',
            '토론 면접',
            '역할수행 면접',
            '집단 면접',
          ],
        },
      ],
    },
    features: [
      {
        icon: 'ri-award-line',
        title: 'NCS 전문 강사진',
        text: '15년 이상 공기업/대기업 인사팀 담당 근무경력을 가진 NCS전문 강사가 채용시장 트랜드를 분석해 지도합니다.',
      },
      {
        icon: 'ri-file-text-line',
        title: '4개 영역 통합 대비',
        text: 'NCS가이드부터 입사지원서, 필기시험, 면접전략까지 한 흐름으로 준비할 수 있도록 구성했습니다.',
      },
    ],
  },
  {
    slug: 'large-enterprise',
    title: '대기업 맞춤형 취업 프로그램',
    targetGroup: '청년',
    target: '대기업 취업 준비생 · 협동조합',
    hours: '3단계 사후관리',
    summary:
      '고용없는 취업지원 인프라 및 네트웍 확보, 취업 트랜드에 맞는 전문화된 프로그램 개발을 바탕으로, 대기업이 필요로 하는 직무 역량을 갖춘 맞춤형 인재를 양성하는 취업 프로그램입니다.',
    badges: [
      { icon: 'ri-user-search-line', label: '교육 대상', value: '대기업 취업 준비생' },
      { icon: 'ri-route-line', label: '사후관리', value: '3단계' },
      { icon: 'ri-building-4-line', label: '운영 방식', value: '기업 맞춤형' },
    ],
    points: [
      '고용없는 취업지원 인프라 및 네트웍 확보',
      '취업 트랜드에 맞는 전문화된 프로그램 개발',
      '신입역량을 통한 취업전 프로그램 지원하기',
      '취업지원 전인 코치로서 브랜드 가치 확보',
    ],
    curriculum: {
      heading: '교육 내용',
      description:
        '협동조합 드림토피아 · 대기업 대 취업매칭 · 타겟기업의 세 가지 축으로 대기업 맞춤 취업을 지원합니다.',
      groups: [
        {
          title: '협동조합 드림토피아',
          items: [
            '고용없는 취업지원 인프라 및 네트웍 확보',
            '취업 트랜드에 맞는 전문화된 프로그램 개발',
            '신입역량을 통한 취업전 프로그램 지원하기',
            '취업지원 전인 코치로서 브랜드 가치 확보',
          ],
        },
        {
          title: '대기업 대 취업매칭',
          items: [
            '맞춤형 기업교육을 통한 최적의 취업률, 최대효과 상승',
            '기업이 요구하는 직무 역량을 갖춘 맞춤형 인재 양성',
            '취업률 상승',
            '취업 브랜드 가치 향상 및 정책 인지도를 향한 기업고용 향상',
          ],
        },
        {
          title: '타겟기업',
          items: [
            '기업의 필요 직무역량을 갖춘 맞춤형 인재발굴',
            '신입사원의 안정적 조기적응을 통한 인력 유실 방지',
            '원만한 조직활동을 통한 조직 리더십 함양',
            '고용없는 인재에 맞는 역량 개발, 채용지원을 통한 생산성 향상',
          ],
        },
      ],
    },
    procedure: {
      heading: '취업률 100% 달성 3단계 사후관리',
      description: 'SHARE · STAR · DISCOVER의 3단계 사후관리로 취업 이후까지 지원합니다.',
      steps: [
        {
          no: '01',
          title: 'SHARE — 기업의 채용정보 및 기업정보 공유',
          text: '기업채용 프로그램 및 채용정보를 수시 제공하고, 기업의 수시채용정보를 우선 배려하여 기업 고용수요의 인력양성 채용정보를 제공합니다.',
        },
        {
          no: '02',
          title: 'STAR — 타겟기업 직무별 맞춤형 인재 양성',
          text: '타겟 기업 직무별 맞춤 교육을 실시하고, 취업상담 역량·직무 수준에 따른 실전적 채용교육과 기업의 인·적성 검사 대비전략을 수립합니다.',
        },
        {
          no: '03',
          title: 'DISCOVER — 기업 별 인재 채용 프로그램 및 맞춤지원',
          text: '기업의 채용 프로그램에 맞춘 맞춤전담 컨설팅과 기업의 수시채용 우선 추천, 취업 실시 시기를 사전에 전달합니다.',
        },
      ],
    },
    diagram: {
      heading: '대기업 맞춤형 취업 프로그램의 협업 구조',
      description:
        '협동조합 드림토피아를 중심으로 교육협의·인문협의(MOU)가 함께하며, 창업을 향한 및 취업의 발판을 만들어 갑니다. 아래는 교육협의·인문협의와 각 세부 대상별 역할입니다.',
      top: '협동조합 드림토피아',
      left: '교육협의',
      right: '인문협의 (MOU)',
      bridge: '창업을 향한 및 취업의 발판',
      columns: [
        {
          title: '2,4년제 대 취업예정자',
          items: [
            '맞춤형 기업교육을 통한 최적의 취업률, 최대효과 상승',
            '기업이 요구하는 직무 역량을 갖춘 맞춤형 인재 양성',
            '취업률 상승',
            '취업 브랜드 가치 향상 및 정책 인지도를 향한 기업고용 향상',
          ],
        },
        {
          title: '타겟기업',
          items: [
            '기업의 필요 직무역량을 갖춘 맞춤형 인재발굴',
            '신입사원의 안정적 조기적응을 통한 인력 유실 방지',
            '원만한 조직활동을 통한 조직 리더십 함양',
            '고용없는 인재에 맞는 역량 개발, 채용지원을 통한 생산성 향상',
          ],
        },
      ],
    },
    features: [
      {
        icon: 'ri-links-line',
        title: '협동조합 드림토피아',
        text: '취업지원 인프라와 네트웍을 갖춘 협동조합 드림토피아가 전인 코치로서 브랜드 가치를 함께 만들어 갑니다.',
      },
      {
        icon: 'ri-building-4-line',
        title: '기업 맞춤형 인재 양성',
        text: '기업이 요구하는 직무 역량을 갖춘 맞춤형 인재를 길러 최적의 취업률과 최대 효과를 이끌어냅니다.',
      },
    ],
  },
  {
    slug: 'mid-aged',
    title: '중장년 교육',
    targetGroup: '중장년',
    target: '만 40세 이상 구직자 · 재직자',
    hours: '8 ~ 24시간',
    summary:
      '쌓아온 경력을 자산으로 전환해 새로운 일자리를 찾도록 돕는 중장년 맞춤 생애경력설계·재취업 과정입니다. 경력기술서 작성부터 실전 면접까지 재취업 전 과정을 단계별로 코칭합니다.',
    badges: [
      { icon: 'ri-user-search-line', label: '교육 대상', value: '만 40세 이상 구직자' },
      { icon: 'ri-time-line', label: '교육 시간', value: '8 ~ 24시간' },
      { icon: 'ri-route-line', label: '운영 방식', value: '생애경력설계' },
    ],
    points: [
      '생애경력설계와 경력 전환 로드맵 수립',
      '경력기술서 작성 및 재취업 전략 수립',
      '직업훈련·자격 취득 연계와 실전 면접 코칭',
    ],
    curriculum: {
      heading: '교육 내용',
      description: '생애경력설계 · 경력 전환 · 서류 · 면접의 흐름으로 중장년 재취업을 단계별로 지원합니다.',
      groups: [
        {
          title: '생애경력설계 · 경력 전환',
          items: [
            '생애경력설계와 경력 전환 로드맵 수립',
            '보유 경력 자산 진단 및 강점 정리',
            '재취업 목표 직무 설정',
          ],
        },
        {
          title: '서류 · 면접 실전',
          items: [
            '경력기술서·이력서 작성 클리닉',
            '재취업 전략 수립',
            '직업훈련·자격 취득 연계',
            '실전 면접 코칭',
          ],
        },
      ],
    },
    features: [
      {
        icon: 'ri-compass-3-line',
        title: '생애경력설계',
        text: '쌓아온 경력을 자산으로 전환해 새로운 일자리를 찾도록 경력 전환 로드맵을 함께 설계합니다.',
      },
      {
        icon: 'ri-briefcase-4-line',
        title: '재취업 실전 코칭',
        text: '경력기술서 작성부터 실전 면접까지 재취업 전 과정을 단계별로 코칭합니다.',
      },
    ],
  },
];

export const studentStrategy = {
  label: 'STRATEGIES OF THE TRAINING PROGRAM',
  heading: '교육 프로그램의 전략 — AFBC 전략',
  description:
    '중·고등 진로, 인성, 비전, 리더십 교육을 아우르는 교육 프로그램의 전략입니다. 학생 스스로 자신을 이해하고 목표를 세워 도전하도록 이끄는 4단계 AFBC 전략으로 운영됩니다.',
  badges: [
    { icon: 'ri-graduation-cap-line', label: '교육 대상', value: '중·고등학생' },
    { icon: 'ri-compass-3-line', label: '전략 모델', value: 'AFBC 4단계' },
    { icon: 'ri-team-line', label: '운영 형태', value: '활동 중심' },
    { icon: 'ri-calendar-check-line', label: '사후 관리', value: '45일 학습 프로젝트' },
  ],
  pillars: [
    {
      letter: 'A',
      word: 'Attract',
      no: '01',
      icon: 'ri-door-open-line',
      title: 'OPPENING',
      text: '마음열기 · 팀 빌딩 · 팀 프로젝트',
    },
    {
      letter: 'F',
      word: 'Fort',
      no: '02',
      icon: 'ri-search-eye-line',
      title: '흥미 · 적성 탐색',
      text: '자기 이해 · 강점 발견 · 목표 설정',
    },
    {
      letter: 'B',
      word: 'Belief',
      no: '03',
      icon: 'ri-lightbulb-flash-line',
      title: 'VISION 설계',
      text: '신념 파악 · ABC기법 · 긍정적 사고',
    },
    {
      letter: 'C',
      word: 'Challenge',
      no: '04',
      icon: 'ri-run-line',
      title: '인생 ROADMAP',
      text: '자신감 충전 · 실행 계획 · 도전 의식',
    },
  ],
  note: '45일간 학습 프로젝트 · 수료 후 3개월 무료 상담 및 코칭',
  journey: {
    label: 'FOLLOW-UP JOURNEY',
    heading: '교육 이후의 여정 — 45일 학습 프로젝트 · 3개월 무료 코칭',
    description:
      'AFBC 전략은 교육으로 끝나지 않습니다. 수료 후 45일간의 학습 프로젝트로 실천을 이어가고, 그 결과를 함께 확인하며 3개월간 무료 상담과 코칭으로 성장을 지속합니다.',
    steps: [
      {
        no: '01',
        icon: 'ri-flag-2-line',
        title: '교육 수료',
        period: 'DAY 0',
        text: 'AFBC 4단계 과정을 마치고, 스스로 세운 실천 계획을 정리합니다.',
      },
      {
        no: '02',
        icon: 'ri-calendar-check-line',
        title: '45일 학습 프로젝트',
        period: 'DAY 1 ~ 45',
        text: '과정에서 세운 실천 계획의 실행력을 높이기 위해 45일간 학습 프로젝트를 운영합니다.',
      },
      {
        no: '03',
        icon: 'ri-award-line',
        title: '성과 확인 · 포상',
        period: 'DAY 45',
        text: '45일 후 실전 경험을 더해 향상된 결과를 가진 학생에게 포상합니다.',
      },
      {
        no: '04',
        icon: 'ri-customer-service-2-line',
        title: '3개월 무료 상담 · 코칭',
        period: '3 MONTHS',
        text: '블로그 등 자사 채널을 개방하여, 진로 상담과 코칭이 필요한 학생에게 3개월 무료 상담 및 코칭을 제공합니다.',
      },
    ],
  },
};

export const studentProcess = [
  { step: '01', title: '현황 진단', text: '학교·학년의 진로 교육 현황과 니즈를 파악합니다.' },
  { step: '02', title: '프로그램 설계', text: '대상과 목표에 맞는 진로 교육 과정을 설계합니다.' },
  { step: '03', title: '교육 운영', text: '전문 강사가 학교 현장에서 프로그램을 운영합니다.' },
  { step: '04', title: '성과 피드백', text: '활동 결과와 만족도를 정리해 다음 교육에 반영합니다.' },
];