export interface TmBackgroundCard {
  no: string;
  icon: string;
  title: string;
  paragraphs: string[];
  keywords: string[];
}

export interface TmStrategy {
  no: string;
  icon: string;
  title: string;
  items: string[];
}

export interface TmProgramGroup {
  icon: string;
  title: string;
  items: string[];
}

export interface TmProgram {
  id: string;
  no: string;
  title: string;
  subtitle: string;
  purpose: string[];
  targets: string[];
  groupsHeading: string;
  groups: TmProgramGroup[];
  image: string;
  imageAlt: string;
}

export interface TmStrength {
  no: string;
  icon: string;
  title: string;
  items: string[];
}

export interface TmProcessStep {
  step: string;
  icon: string;
  title: string;
  text: string;
}

export interface TmEffect {
  icon: string;
  text: string;
}

export const tmBackground: TmBackgroundCard[] = [
  {
    no: '01',
    icon: 'ri-heart-3-line',
    title: '고객·시장·지역 중심적 사고 및 행동',
    paragraphs: [
      '전통시장의 지속 가능한 발전을 위해서는 신뢰를 최우선 가치로 삼고 고객만족을 중심으로 사고하고 행동하는 자세가 필요합니다.',
      '고객을 가족처럼 여기고 이웃 상인을 경쟁 상대가 아닌 상생의 파트너로 인식하며, 개인 중심에서 시장 공동체와 지역사회 중심으로 사고를 전환할 수 있도록 지원합니다.',
    ],
    keywords: ['고객 신뢰', '고객만족', '상생 협력', '지역사회'],
  },
  {
    no: '02',
    icon: 'ri-graduation-cap-line',
    title: '지속적이고 주기적인 상인 교육의 확대',
    paragraphs: [
      '전통시장 활성화를 위해서는 고객만족도 향상과 시장 브랜드 경쟁력 구축이 필요합니다.',
      '상인의 경영 마인드 혁신과 업종별 전문성 향상을 위한 지속적인 교육을 실시하고, 획일적이고 단기적인 교육에서 벗어나 업종별 맞춤형 교육 프로그램과 상인의 적극적인 참여를 유도합니다.',
    ],
    keywords: ['경영 마인드 혁신', '전문성 강화', '맞춤형 교육', '자발적 참여'],
  },
  {
    no: '03',
    icon: 'ri-store-3-line',
    title: '시장 및 개별 점포의 정체성 강화',
    paragraphs: [
      '시장과 개별 점포만의 차별화된 정체성을 구축하고 지역문화 및 관광자원과 연계하여 전통시장의 경쟁력을 높입니다.',
      '식재료 원산지 표시, 청결한 식자재 관리, 오일장을 활용한 지역밀착형 프로그램 개발 등 시장의 특성을 살린 차별화 전략을 수립합니다.',
    ],
    keywords: ['시장 정체성', '점포 차별화', '지역문화 연계', '시장 브랜드'],
  },
];

export const tmStrategies: TmStrategy[] = [
  {
    no: '01',
    icon: 'ri-service-line',
    title: '3대 서비스 혁신',
    items: ['결제 편의', '고객 신뢰', '위생 및 청결'],
  },
  {
    no: '02',
    icon: 'ri-shield-check-line',
    title: '2대 역량 강화',
    items: ['상인조직 역량 강화', '시장 안전관리 역량 강화'],
  },
  {
    no: '03',
    icon: 'ri-team-line',
    title: '공동체 의식 제고',
    items: ['상인 간 소통과 협력 강화', '상생하는 시장 공동체 형성', '상인회의 결속력 강화'],
  },
  {
    no: '04',
    icon: 'ri-lightbulb-flash-line',
    title: '차별화 전략 수립',
    items: ['시장 및 점포별 특성 분석', '차별화된 마케팅 전략 수립', '시장 정체성 및 경쟁력 강화'],
  },
];

export const tmVisitingProgram: TmProgram = {
  id: 'visiting',
  no: '01',
  title: '찾아가는 현장교육',
  subtitle: '상인의 일터에서 시작하는 실질적인 변화',
  purpose: [
    '1인 점포 경영 등으로 집합교육 참여가 어려운 상인과 교육 사각지대에 있는 상인을 대상으로 직접 점포를 방문하여 맞춤형 현장교육 및 컨설팅을 실시합니다.',
    '점포별 문제점을 파악하고 상품 진열, 점포 환경, 고객 응대, 서비스 품질 등을 개선하여 시장의 신뢰도와 경쟁력 향상을 지원합니다.',
  ],
  targets: [
    '집합교육 참여가 어려운 1인 점포 운영 상인',
    '점포 환경 및 서비스 개선을 희망하는 상인',
    '상품 디스플레이 및 점포 리모델링 관련 컨설팅이 필요한 상인',
    '맞춤형 현장교육이 필요한 전통시장 상인',
  ],
  groupsHeading: '주요 교육 및 컨설팅 내용',
  groups: [
    {
      icon: 'ri-customer-service-2-line',
      title: '고객 서비스 및 친절도 향상',
      items: [
        '시장 신뢰도 제고 및 친절도 향상 프로그램 운영',
        '상인, 점포, 시장의 친절도 개선 및 실천 의지 확립',
        '서비스 품질 향상을 위한 점포별 맞춤형 컨설팅 및 교육',
      ],
    },
    {
      icon: 'ri-store-2-line',
      title: '상품 진열 및 점포 환경 개선',
      items: [
        '점포 디스플레이 컨설팅 및 보완·개선',
        '점포별 상품 진열환경 개선',
        '점포별 무분별한 매대 정비',
        '업종별·품목별 특성에 어울리는 매대 디자인 개선',
        'VMD 컨설팅 및 상품 재진열',
        '점포 리모델링 방향 설정',
        '제품별 컬러 차별화 마케팅',
      ],
    },
    {
      icon: 'ri-sparkling-line',
      title: '청결하고 쾌적한 시장 조성',
      items: [
        '깨끗하고 청결한 점포 이미지 형성',
        '깔끔한 점포 분위기 및 쾌적한 시장 분위기 연출',
        '청결하고 정이 넘치는 시장 환경 조성',
        '협소하고 지저분한 골목길 개선 및 고객 통행로 확보',
      ],
    },
    {
      icon: 'ri-clipboard-line',
      title: '교육 대상 선정 및 운영',
      items: [
        '상인회 추천',
        '개별 점포 방문 및 설문조사',
        '점포별 교육 수요 및 개선 필요사항 파악',
        '점포 특성에 맞춘 교육 및 컨설팅 실시',
      ],
    },
  ],
  image:
    'https://readdy.ai/api/search-image?query=Documentary%20photograph%20of%20a%20professional%20retail%20consultant%20visiting%20a%20small%20Korean%20traditional%20market%20shop%2C%20guiding%20an%20older%20merchant%20on%20how%20to%20arrange%20fresh%20products%20on%20a%20display%20shelf%2C%20both%20upper%20bodies%20and%20faces%20clearly%20visible%2C%20warm%20interior%20lighting%2C%20authentic%20market%20store%20setting%2C%20natural%20composition%2C%20clean%20editorial%20photography&width=1000&height=750&seq=tm-visiting-education-01&orientation=landscape',
  imageAlt: '전통시장 점포를 방문해 상품 진열과 고객 응대를 안내하는 찾아가는 현장교육 모습',
};

export const tmMerchantProgram: TmProgram = {
  id: 'merchant',
  no: '02',
  title: '상인특화교육',
  subtitle: '상인의 역량이 시장의 경쟁력이 됩니다',
  purpose: [
    '전통시장 상인회 간부 및 상인을 대상으로 전통시장의 3대 서비스 혁신과 2대 역량 강화를 중심으로 맞춤형 특화교육을 운영합니다.',
    '상인의 의식 함양과 역량 강화를 기반으로 상인조직의 자생력을 높이고, 시장 활성화 및 지속 가능성을 확보하며 변화하는 경영환경에 대한 대응력과 시장 경쟁력을 강화합니다.',
  ],
  targets: [
    '전통시장 상인회 간부',
    '전통시장 여성 상인',
    '전통시장 내 점포 운영 상인',
    '상인조직 및 시장 경쟁력 강화를 희망하는 교육 참여자',
  ],
  groupsHeading: '주요 교육 내용',
  groups: [
    {
      icon: 'ri-service-line',
      title: '3대 서비스 혁신 교육',
      items: ['결제 편의 향상', '고객 신뢰 확보', '위생 및 청결 관리'],
    },
    {
      icon: 'ri-shield-check-line',
      title: '2대 역량 강화 교육',
      items: ['상인조직 역량 강화', '시장 안전관리 역량 강화'],
    },
    {
      icon: 'ri-user-star-line',
      title: '상인 의식 및 경영 역량 강화',
      items: [
        '고객 중심적 사고와 행동',
        '상인 경영 마인드 혁신',
        '상인 간 협력 및 공동체 의식 강화',
        '시장 경쟁력 및 자생력 강화',
        '경영환경 변화에 대한 대응력 향상',
      ],
    },
  ],
  image:
    'https://readdy.ai/api/search-image?query=Documentary%20photograph%20of%20Korean%20traditional%20market%20merchants%20sitting%20in%20a%20bright%20training%20room%2C%20listening%20attentively%20to%20an%20instructor%20presenting%20at%20the%20front%2C%20faces%20clearly%20visible%2C%20notebooks%20and%20materials%20on%20the%20tables%2C%20warm%20natural%20light%2C%20authentic%20classroom%20atmosphere%2C%20clean%20editorial%20photography&width=1000&height=750&seq=tm-merchant-training-01&orientation=landscape',
  imageAlt: '전문 강사의 교육을 듣고 실습에 참여하는 전통시장 상인특화교육 현장',
};

export const tmStrengths: TmStrength[] = [
  {
    no: '01',
    icon: 'ri-focus-3-line',
    title: '효과 중심의 맞춤형 교육',
    items: [
      '교육 전·후 비교를 통한 효과성 검증',
      '풍부한 사례 중심 교육으로 현장 적용 용이',
      '자발적인 실천 의지 및 동기 부여',
      '점포별 문제점에 초점을 둔 맞춤 솔루션 제공',
    ],
  },
  {
    no: '02',
    icon: 'ri-user-star-line',
    title: '분야별 전문 강사진',
    items: [
      '전통시장 컨설팅 및 강의 경험이 풍부한 강사진',
      '교육 콘텐츠 자체 개발 및 프로그램 개발자의 직접 강의',
      '교과목별 전문 강사 투입',
      '찾아가는 현장교육에 전통시장 VMD 전문가 참여',
    ],
  },
  {
    no: '03',
    icon: 'ri-emotion-happy-line',
    title: '참여와 만족 중심의 교육',
    items: [
      '재미와 유머가 있는 교육',
      '실습과 활동으로 구성된 참여형 교육',
      '철저한 대상 분석을 통한 시장 맞춤형 교육',
      '사전 모니터링을 통한 실제 현장 사례 활용',
      '점포별 맞춤 교육',
    ],
  },
  {
    no: '04',
    icon: 'ri-settings-3-line',
    title: '체계적인 사업관리',
    items: [
      '육성사업단 및 관계기관과의 소통 채널 확보',
      '사업 내용 수시 보고 및 협의',
      '점포 컨설팅 보고서 작성 및 제출',
      '교육과정 만족도 설문 실시',
      '관련 심화교육 프로그램 소개',
      '사업 종료 시 운영 결과보고서 작성 및 제출',
    ],
  },
];

export const tmProcess: TmProcessStep[] = [
  {
    step: '01',
    icon: 'ri-search-eye-line',
    title: '사전 조사 및 현장 분석',
    text: '시장 현황, 상인 특성, 점포 환경 및 교육 수요 파악',
  },
  {
    step: '02',
    icon: 'ri-draft-line',
    title: '맞춤형 프로그램 설계',
    text: '시장 및 점포별 특성에 맞는 교육과 컨설팅 계획 수립',
  },
  {
    step: '03',
    icon: 'ri-presentation-line',
    title: '교육 및 현장 컨설팅',
    text: '전문 강사진을 통한 찾아가는 현장교육 및 상인특화교육 실시',
  },
  {
    step: '04',
    icon: 'ri-check-double-line',
    title: '효과 검증 및 만족도 조사',
    text: '교육 전·후 비교 및 교육 참여자 만족도 조사',
  },
  {
    step: '05',
    icon: 'ri-file-chart-line',
    title: '결과보고 및 후속 교육 안내',
    text: '컨설팅 보고서, 사업 운영 결과보고서 작성 및 심화교육 프로그램 안내',
  },
];

export const tmEffects: TmEffect[] = [
  { icon: 'ri-heart-3-line', text: '고객 신뢰 및 고객만족도 향상' },
  { icon: 'ri-user-star-line', text: '상인의 경영 및 서비스 역량 강화' },
  { icon: 'ri-store-2-line', text: '점포 환경과 상품 진열 개선' },
  { icon: 'ri-team-line', text: '시장 공동체 의식 및 상인조직 결속력 강화' },
  { icon: 'ri-award-line', text: '시장 및 개별 점포의 정체성 강화' },
  { icon: 'ri-plant-line', text: '전통시장의 경쟁력 및 지속 가능성 확보' },
];