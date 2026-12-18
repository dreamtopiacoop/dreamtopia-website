export interface CourseModule {
  title: string;
  items: string[];
}

export interface CourseFeature {
  icon: string;
  title: string;
  text: string;
}

export interface CourseDefinition {
  heading: string;
  paragraphs: string[];
}

export interface CourseProcedureStep {
  no: string;
  title: string;
  text: string;
}

export interface CourseProcedure {
  heading: string;
  description?: string;
  steps: CourseProcedureStep[];
}

export interface CourseModuleRow {
  no: string;
  name: string;
  content: string;
  target: string;
}

export interface CourseLearningModules {
  heading: string;
  description?: string;
  rows: CourseModuleRow[];
}

export interface CourseInfoRow {
  category: string;
  content: string;
}

export interface CourseInfoTable {
  heading: string;
  description?: string;
  rows: CourseInfoRow[];
}

export interface CourseBadge {
  icon: string;
  label: string;
  value: string;
}

export interface CourseCaseRow {
  org: string;
  program: string;
}

export interface CourseCaseTable {
  heading: string;
  description?: string;
  columns: [string, string];
  rows: CourseCaseRow[];
}

export interface CourseCurriculum {
  heading: string;
  description?: string;
  groups?: CourseModule[];
  tables?: CourseInfoTable[];
}

export interface CorporateCourse {
  slug: string;
  title: string;
  group: string;
  target: string;
  hours: string;
  summary: string;
  badges: CourseBadge[];
  points: string[];
  curriculum?: CourseCurriculum;
  caseTable?: CourseCaseTable;
  learningModules?: CourseLearningModules;
  procedure?: CourseProcedure;
  definition?: CourseDefinition;
  features: CourseFeature[];
}

export const corporateCourses: CorporateCourse[] = [
  {
    slug: 'service-basic',
    title: '기업 서비스 직무 기본 교육 프로그램',
    group: '서비스 직무',
    target: '신입사원 · 고객 접점 서비스 직무',
    hours: '기본 8 ~ 16시간 (과정별 상이)',
    summary:
      '마인드 Setup · Service Skill-up · Sales Skill · 리더십 · 특화과정으로 이어지는 구성 MAP과 SERVE 서비스 역량 모델을 기반으로, 고객 접점 인재를 체계적으로 양성하는 서비스 직무 기본 과정입니다.',
    badges: [
      { icon: 'ri-group-line', label: '교육 대상', value: '신입사원 · 고객 접점' },
      { icon: 'ri-time-line', label: '교육 시간', value: '8 ~ 16시간' },
      { icon: 'ri-layout-masonry-line', label: '과정 구성', value: '5개 영역 · 20모듈' },
      { icon: 'ri-presentation-line', label: '운영 형태', value: '집합 · 워크숍' },
    ],
    points: [
      'SERVE 서비스 역량 모델 기반의 서비스 마인드 정립',
      'Setup → Skill-up → Sales Skill → 리더십 → 특화과정 단계형 구성',
      '20개 학습모듈로 세분화된 체계적 커리큘럼',
      '상황별 실습·사례로 현장 즉시 적용',
    ],
    curriculum: {
      heading: '교육 내용 — 과정 구성 MAP',
      description:
        '기업 서비스 직무 기본 교육 과정은 마인드 Setup · Service Skill-up · Sales Skill · 리더십 · 특화과정의 5개 영역으로 구성되며, 각 영역은 기본 · 적용·심화 · 강화과정으로 단계화됩니다.',
      groups: [
        {
          title: '마인드 Setup',
          items: [
            '기본과정 · Service 기본 과정',
            '적용·심화 · Synergy 기본과정',
            '강화과정 · SERMAR 과정 (마케팅전략가 양성)',
          ],
        },
        {
          title: 'Service Skill-up',
          items: [
            '적용·심화 · Image-top',
            '적용·심화 · Service 실무',
            '강화과정 · 행복한 삶을 위한 행복 소통법 (감정조절)',
            '강화과정 · 고객 맞춤형 상품 추천기법',
            '강화과정 · 불만고객 내면 다듬기',
          ],
        },
        {
          title: 'Sales Skill',
          items: [
            '기본과정 · 안내를 만드는 설득의 법칙',
            '적용·심화 · Star-Salesman을 위한 SALES 협상',
            '강화과정 · Win-Win 비즈니스 협상 과정',
            '강화과정 · 성공을 100% 프레젠테이션 기법',
          ],
        },
        {
          title: '리더십',
          items: [
            '기본과정 · 서비스 리더십 기본과정',
            '적용·심화 · 완생(完生)의 새 출발',
            '적용·심화 · 공무는 아름답다',
            '강화과정 · 슈퍼바이저를 위한 서비스 리더십',
          ],
        },
        {
          title: '특화과정',
          items: [
            '기본과정 · 신상품 지식인지 상품 전략',
            '적용·심화 · 서비스 접점 분석 및 피드백 · 미스터리 쇼핑',
            '적용·심화 · 새로운 소통 분석 및 피드백',
            '강화과정 · 조직 내일 정령 Boom-Up을 위한 조직 활성화 과정',
            '강화과정 · 핵심인재 발굴을 위한 사내 전문 강사 양성과정',
          ],
        },
      ],
    },
    learningModules: {
      heading: '기업 서비스 직무 기본 교육 학습모듈 (예시)',
      description:
        '과정 구성 MAP에 따라 마인드 Setup · Service Skill-up · Sales Skill · 리더십 · 특화과정의 20개 학습모듈로 세분화되어 운영됩니다.',
      rows: [
        { no: '01', name: 'Service 기본 과정', content: '서비스의 마인드, 마케팅, 타깃, 세그멘테이션 기본 정립', target: '친절 마인드' },
        { no: '02', name: 'Synergy 기본 과정', content: '고객만족을 위한 고객접점을 원활하게 하는 서비스 커뮤니케이션 과정', target: '고객접점 종사원' },
        { no: '03', name: 'SERMAR 과정', content: '서비스 마인드를 위한 가치경쟁력 향상 기본 과정', target: '슈퍼바이저 · 매장 관리자 · 점포운영직' },
        { no: '04', name: 'Image-top 과정', content: '비즈니스 이미지 메이킹 — 메이크업, 헤어스타일, 의사소통, 표정 등', target: '영업 및 고객접점 직원' },
        { no: '05', name: 'Service 실무 과정', content: '상황에 맞는 니즈와 상황에 대처하는 노하우 전수', target: '매장 · 점포 종사원' },
        { no: '06', name: 'Synergy 실무 과정', content: '서비스 수준 향상 컨설팅을 위한 표준 MOT 작업 및 적용', target: '전 종사원' },
        { no: '07', name: '행복한 나의 일, 행복한 고객', content: '고객과 사내 인간관계를 원활하게 하기 위한 감정 다듬기', target: '전 종사원' },
        { no: '08', name: '고객 맞춤형 상품 권유기법', content: '고객 Needs에 부합하는 맞춤 가치제안 / 고객의 관점에서 상품을 판매하기', target: '매장 · 종사원' },
        { no: '09', name: '불만고객 내 마인드 다듬기', content: '불만고객 문제에는 고객의 마음을 이해하는 것이 중요하다', target: '고객접점' },
        { no: '10', name: '안내를 만드는 설득의 법칙', content: '상품과 서비스의 가치를 밝히는 설득력 있는 안내 기본기를 구사하는 방법', target: '매장 · 점포 · 영업직' },
        { no: '11', name: 'Star-Salesman을 위한 SALES 협상', content: '고객과의 협상력을 높이는 SALES 협상 기본 프로세스', target: '영업담당 · 매장 직원 · 슈퍼바이저 · 관리자' },
        { no: '12', name: 'Win-Win 비즈니스 협상 과정', content: '이기는 협상이 아닌 상생이 우선하는 협상이다', target: '영업담당 · 영업팀장 · VOC담당' },
        { no: '13', name: '성공을 100% 프레젠테이션 기법', content: '100% 수주를 위한 입체 프레젠테이션 스킬', target: '입찰 제안 담당자' },
        { no: '14', name: '서비스 리더십 기본과정', content: '고객과 함께 성장하는 비즈니스맨의 서비스 마인드', target: '전 종사원' },
        { no: '15', name: '공무는 아름답다', content: '자신 · 직장 · 공공의 공무원의 다양한 경험 전달 및 소통', target: '매장 · 종사원 · 공무원' },
        { no: '16', name: '완생(完生)의 쉼, 새로운 시작', content: '완생(完生)을 통해 새로운 시작에 이르는 것을 의미', target: '전 종사원' },
        { no: '17', name: '슈퍼바이저를 위한 서비스 리더십', content: '슈퍼바이저의 역할과 리더십', target: '중간관리자 · 영업담당' },
        { no: '18', name: '조직활성화 과정', content: '조직 내 구성원 Boom-Up을 위한 조직 활성화 전략', target: '전 종사원' },
        { no: '19', name: '사내강사 양성과정', content: '명강사를 위한 전문 강사 양성 과정', target: '사내강사' },
        { no: '20', name: '새로운 소통 분석 및 피드백', content: '서비스 접점관리와 분석을 통한 피드백', target: '기타' },
      ],
    },
    definition: {
      heading: 'SERVE 서비스 역량 모델이란',
      paragraphs: [
        '기업의 영업이가 함께 있는 접점 종사원이 자신의 역할에 대한 가치기준을 새롭게 재정립하고 다양한 환경에서 전문적인 역량을 발휘할 수 있도록, 서비스 역량을 다섯 가지 기준으로 정립한 것이 SERVE 서비스 역량 모델입니다.',
        '접점 종사원이 지향하는 참된 서비스 역량 모델은 SERVE로, 고객을 진정으로 섬기고(Service) 진실된 서비스를 제공하고 고객과 진정한 성공 파트너가 되는 것을 의미합니다.',
      ],
    },
    features: [
      { icon: 'ri-eye-line', title: 'S · See', text: '전체 그림을 보는(See) 고객, 회사, 자신 모두에게 가장 있는 서비스인가를 우선 생각합니다.' },
      { icon: 'ri-links-line', title: 'E · Establish', text: '고객의 숨은 Needs를 탐색하기 위해 고객과 친밀하고 우호적인 인간관계를 수립합니다.' },
      { icon: 'ri-heart-3-line', title: 'R · Render', text: '고객감동을 위해 항상 고객의 입장에서 생각하고 유연하고 창의적인 서비스를 실현합니다.' },
      { icon: 'ri-star-line', title: 'V · Value', text: '다양하고 특별한 고객의 Needs를 더욱 가치 있게(Value) 여기고 존중합니다.' },
      { icon: 'ri-arrow-right-up-line', title: 'E · Extend', text: '불만고객의 문제는 즉시 회복하고 고객과의 관계를 더욱 강화하기 위해 힘씁니다.' },
    ],
  },
  {
    slug: 'work-learning',
    title: '일 학습 병행제',
    group: '일·학습병행',
    target: '재직자 · 일학습병행제 도입 희망 기업',
    hours: '훈련 기간 1년 내외',
    summary:
      '일학습병행제는 산업현장에서 요구하는 실무형 인재를 기르기 위해 학습근로자를 채용하고, 기업현장과 학교 등 교육기관에서 체계적 교육훈련을 제공해 그 역량을 국가가 인정하는 제도입니다.',
    badges: [
      { icon: 'ri-group-line', label: '교육 대상', value: '재직자 · 도입 희망 기업' },
      { icon: 'ri-calendar-2-line', label: '훈련 기간', value: '1년 내외' },
      { icon: 'ri-file-list-3-line', label: '훈련 기준', value: 'NCS 기반' },
      { icon: 'ri-route-line', label: '진행 절차', value: '6단계' },
    ],
    points: [
      '일과 학습을 병행하며 실무형 인재 양성',
      'NCS(국가직무능력표준) 기반 교육훈련과정 운영',
      '학습 결과를 국가 자격·학위로 인정',
      '참여 신청부터 일반근로자 전환까지 연계',
    ],
    curriculum: {
      heading: '교육 내용 — 일학습병행제의 이해',
      description: '일학습병행제의 개념과 운영 방식을 정확히 이해하고, 기업에 맞는 훈련 체계를 설계합니다.',
      groups: [
        {
          title: '일학습병행제란',
          items: [
            '산업현장에서 요구하는 실무형 인재를 기르기 위해 학습근로자를 채용',
            '기업현장 및 학교 등 교육기관에서 체계적인 교육훈련 제공',
            'NCS(국가직무능력표준) 기반 교육훈련과정·현장훈련 교과 운영',
            '일과 학습의 병행을 통해 자격·학위 취득 및 취업으로 연계',
            '학습 결과를 일정 요건을 갖춘 자에게 자격으로 인정',
          ],
        },
      ],
    },
    procedure: {
      heading: '신청방법 및 절차',
      description: '참여신청 및 선정부터 일반근로자 전환까지 6단계로 진행됩니다.',
      steps: [
        { no: '01', title: '참여신청 및 선정', text: '일학습병행기업에서 신청서를 작성·제출하면, 한국산업인력공단에서 심사하여 선정합니다.' },
        { no: '02', title: '교육훈련과정 개발 및 인증', text: '사업주는 NCS 및 기업의 직무분석을 통해 기업에 맞는 교육훈련과정을 개발하고, 한국산업인력공단(산업계)에서 적정 여부를 인정받습니다. (교육훈련과정은 정부에서 개발·제공하거나 자체 개발 시 기업에서 지원)' },
        { no: '03', title: '일·학습 병행(학습근로자) 선발 및 계약', text: '사업주는 학습근로자를 선발하여 근로계약을 체결합니다.' },
        { no: '04', title: '훈련 실시', text: '사업주는 학습근로자에게 일을 담당하게 하면서, 인정받은 교육훈련과정에 따라 일정 기간 현장훈련 및 원격 훈련을 실시합니다.' },
        { no: '05', title: '학습결과 평가', text: '교육훈련과정을 이수한 대상의 성과를 한국산업인력공단과 산업별협의체가 공동으로 평가하고 수료증 및 자격을 부여합니다.' },
        { no: '06', title: '취업성공 · 일반근로자 전환', text: '학습 결과 평가가 완료되면, 학습근로자에서 일반근로자로 전환됩니다.' },
      ],
    },
    features: [
      {
        icon: 'ri-file-list-3-line',
        title: 'NCS 기반 교육과정',
        text: '국가직무능력표준(NCS)을 기반으로 기업 직무에 맞는 교육훈련과정과 현장훈련 교과를 설계합니다.',
      },
      {
        icon: 'ri-award-line',
        title: '국가 자격·학위 인정',
        text: '일과 학습을 병행한 결과를 국가 자격과 학위로 인정받아 취업으로 연계합니다.',
      },
      {
        icon: 'ri-building-4-line',
        title: '전형 예시',
        text: '한국프레데터, 대한상공회의소 부산인력개발센터, 한국폴리텍대학, 부산디자인센터 등과 연계해 운영합니다.',
      },
    ],
  },
  {
    slug: 'employer-training',
    title: '사업주 직업능력개발훈련',
    group: '사업주 훈련',
    target: '고용보험 가입 사업주 · 재직자',
    hours: '훈련 기간에 따라 상이 (과정별 기준)',
    summary:
      '사업주가 근로자·채용예정자·직업지도자 등을 대상으로 직업능력개발훈련을 실시할 경우 소요비용의 일부를 지원해, 사업주 훈련을 촉진하고 근로자의 능력개발 향상을 도모하는 제도입니다.',
    badges: [
      { icon: 'ri-group-line', label: '교육 대상', value: '고용보험 가입 사업주' },
      { icon: 'ri-hand-coin-line', label: '지원 내용', value: '훈련비 · 숙식비 · 임금' },
      { icon: 'ri-route-line', label: '운영 절차', value: '5단계' },
      { icon: 'ri-scales-3-line', label: '제도 근거', value: '고용보험법' },
    ],
    points: [
      '고용보험 환급 기반 훈련비용 지원',
      '훈련과정 인정신청 → 실시신고 → 수료보고 → 비용신청',
      '훈련비·숙식비·임금 등 지원내용 안내',
      '사업주·근로자 능력개발 촉진',
    ],
    curriculum: {
      heading: '교육 내용 — 지원 내용',
      description: '고용보험에 가입한 근로자와 사업주에게 지원되는 내용을 정리했습니다.',
      tables: [
        {
          heading: '지원 내용',
          rows: [
            {
              category: '지원대상',
              content: '고용보험에 가입한 근로자 · 「대상 근로자」에 해당하는 기업',
            },
            {
              category: '지원금',
              content: '훈련비(기간 × 시간 × 면적 × 지원단가(훈련별 기준)) · 기간단가: 학습직무·직종 적용 / 자율단가: 사업주·근로자 협의',
            },
            {
              category: '숙식비',
              content: '식비 3,300원/일 · 숙식비 11,040원/일 · 반도 276,000원/일 (1일 5시간 이상 훈련 진행, 숙식 제공 시 지원)',
            },
            {
              category: '임금',
              content: '훈련기간(시간)과 직종적용 × 150% (소속근로자에게 지급한 임금 기준, 3시간 이상 훈련 실시 시 지원)',
            },
            {
              category: '지원한도',
              content: '1년 부담 보통 240% · 반도가 500만원 미만인 경우 500만원까지 지원',
            },
          ],
        },
      ],
    },
    procedure: {
      heading: '사업주 운영 절차',
      description: '한국산업인력공단의 승인·지정 절차에 따라 훈련이 운영됩니다.',
      steps: [
        { no: '01', title: '훈련과정 인정신청', text: '훈련 개시 5일 전까지 훈련과정 인정을 신청합니다.' },
        { no: '02', title: '실시신고', text: '훈련 개시 전일까지 훈련 실시 사실을 신고합니다.' },
        { no: '03', title: '학적자 변동신고', text: '훈련생 변동에 따라 변동 신고를 합니다. (훈련 개시 전 · 훈련시작 3일 이전)' },
        { no: '04', title: '훈련일수 보고', text: '훈련 종료 후 14일 이내에 훈련일수를 보고합니다.' },
        { no: '05', title: '훈련비용 신청', text: '훈련 종료 후 또는 3개월 훈련 실시 후 30일 이내에 훈련비용을 신청합니다.' },
      ],
    },
    features: [
      {
        icon: 'ri-hand-coin-line',
        title: '훈련비용 지원',
        text: '고용보험에 가입한 근로자·대상 근로자 해당 기업에 훈련비·숙식비·임금 등을 지원합니다.',
      },
      {
        icon: 'ri-file-shield-2-line',
        title: '행정 절차 안내',
        text: '훈련과정 인정신청부터 훈련비용 신청까지 기한에 맞춰 절차를 안내합니다.',
      },
    ],
  },
  {
    slug: 'worker-support',
    title: '근로자 지원프로그램 (EAP)',
    group: '근로자 지원',
    target: '재직자 및 가족',
    hours: '프로그램별 상이 (테마형 특강)',
    summary:
      '근로자 지원프로그램(EAP, Employee Assistance Program)은 근로자의 직무만족과 생산성에 부정적인 영향을 줄 수 있는 스트레스·건강·부부관계·자녀양육·일과 삶의 균형 등의 문제를 다루는 일체의 프로그램입니다.',
    badges: [
      { icon: 'ri-group-line', label: '교육 대상', value: '재직자 및 가족' },
      { icon: 'ri-presentation-line', label: '운영 형태', value: '테마형 특강' },
      { icon: 'ri-heart-pulse-line', label: '주요 효과', value: '스트레스 ↓ · 생산성 ↑' },
      { icon: 'ri-building-2-line', label: '운영 사례', value: '10개 기업' },
    ],
    points: [
      '근로자 개인과 기업 조직에 함께 효과',
      '직무 스트레스·건강·가족 등 생활 밀착형 주제',
      '조직 차원의 생산성·몰입도 향상',
      '다양한 기업 운영 사례 보유',
    ],
    curriculum: {
      heading: '교육 내용 — 근로자삶의 질(質) & 기업 생산성 향상',
      description: '근로자 개인과 기업 조직이 함께 얻는 효과를 중심으로 프로그램을 구성합니다.',
      groups: [
        {
          title: '근로자 개인',
          items: [
            '직무적 문제 해결 기능',
            '직무 스트레스 감소',
            '직무 몰입도 및 생산성 증대',
            '일과 삶의 균형 (Work-life balance)',
            '자기계발 기회',
          ],
        },
        {
          title: '기업 조직',
          items: [
            '노사화합 기여',
            '이직률 감소 (숙련 인력 유지)',
            '산업재해 예방 및 적극적 대처',
            '직무 몰입 향상',
            '생산성 및 성과 증대',
          ],
        },
      ],
    },
    caseTable: {
      heading: '기업교육 운영 사례',
      description: '다양한 기업·기관과 함께 운영한 근로자 지원프로그램(EAP) 사례입니다.',
      columns: ['기관 · 기업', '운영 프로그램'],
      rows: [
        { org: '버츄얼코리아이미지', program: '임원진 대상 「MBTI 성격 유형에 따른 리더십 워크숍」' },
        { org: '버츄얼이미지매니지먼트교육스쿨(주)', program: '전 직원 대상 「MBTI 성격 유형에 따른 조직활성화 워크숍」' },
        { org: '국립강릉 경상북도 협업', program: '코칭 프로그램 운영' },
        { org: 'KT텔레콤', program: '영업직원 대상 「최우선 업무실행 전략」 과정' },
        { org: 'KT MOS 부산·대구', program: '「직무적 직무능력향상 기본 과정」' },
        { org: 'KT텔레콤 하나로뱅크', program: '「필요한 관계가 다리없다」·「세일즈 실행역량 양성과정」' },
        { org: '리앤케이 화장품 부산지점', program: '「성과를 높이는 경영전략 과정」' },
        { org: '한화손해보험 협업', program: '「산업재해보상 및 리더십」 과정' },
        { org: '퓨리언스테크(주) 인재개발팀', program: '「현재직업 PPI가치, 정보분석 능력에 대한 CS교육」·「CS클래식 제작」' },
        { org: '초이스 인재양성 교육원', program: '「CS마인드 과정」·「백마의 미인 만들기」 과정 운영' },
      ],
    },
    features: [
      {
        icon: 'ri-heart-pulse-line',
        title: '근로자 개인 효과',
        text: '직무 스트레스 감소와 일과 삶의 균형, 자기계발 기회를 제공합니다.',
      },
      {
        icon: 'ri-building-2-line',
        title: '기업 조직 효과',
        text: '노사화합과 이직률 감소, 산업재해 예방으로 생산성과 성과를 높입니다.',
      },
    ],
  },
  {
    slug: 'stress-clinic-eap',
    title: '스트레스 클리닉 EAP 프로그램',
    group: '근로자 지원',
    target: '전 임직원 · 관리자',
    hours: '측정·상담 연계 (프로그램별 상이)',
    summary:
      '스트레스 수준 및 원인 파악, 개인에게 맞는 스트레스 관리기법 안내 등으로 구성되어 있으며, 사업장 내에서 마음의 안정 관리(WSRI)와 측정기기(HRV)를 통해 진행됩니다.',
    badges: [
      { icon: 'ri-group-line', label: '교육 대상', value: '전 임직원 · 관리자' },
      { icon: 'ri-pulse-line', label: '측정 도구', value: 'WSRI · HRV' },
      { icon: 'ri-user-heart-line', label: '운영 형태', value: '측정 + 상담 연계' },
      { icon: 'ri-building-2-line', label: '운영 사례', value: '9개 기관' },
    ],
    points: [
      '검증된 진단 TOOL을 활용한 스트레스 측정',
      '신체 반응(HRV) 기반 정량 평가',
      '개인·집단 맞춤형 관리 프로그램',
      '다양한 공공·기업 운영 사례',
    ],
    curriculum: {
      heading: '교육 내용 — EAP 프로그램',
      description: '스트레스 측정부터 관리 프로그램까지 단계적으로 진행됩니다.',
      groups: [
        {
          title: 'EAP 프로그램',
          items: [
            '스트레스 수준 및 원인 파악',
            '개인에게 맞는 스트레스 관리기법 안내',
            '사업장 내 마음의 안정 관리 (WSRI)',
            '측정기기(HRV)를 통한 진행',
            'EAP 전문 상담자의 측정 결과·기업 전반 안내',
          ],
        },
      ],
      tables: [
        {
          heading: '측정 방법',
          rows: [
            { category: '진단기', content: '검증된 진단 TOOL을 활용한 스트레스 수준 측정' },
            { category: '평가기', content: '신체적 정량화 감정도 및 미세한 신체 반응을 진단하여 스트레스로 인한 신체 변화 측정' },
            { category: '교육프로그램', content: '질환 및 일상 스트레스의 효과적 관리를 위한 맞춤형 프로그램 진행' },
          ],
        },
      ],
    },
    caseTable: {
      heading: '스트레스 클리닉 운영 사례',
      description: '공공기관·기업·의료기관과 함께 운영한 스트레스 클리닉 EAP 사례입니다.',
      columns: ['기관 · 기업', '운영 프로그램'],
      rows: [
        { org: '용호선택 산업직원 대상', program: 'CS마케팅상품권 운영' },
        { org: '한일 DSN행복', program: '행복한 일터를 위한 소통법' },
        { org: 'AIFA경영지정보이드', program: '백석문화 산업기술원 「소통리더십」 과정 운영' },
        { org: '경남 119상담병원진(주)', program: '「직무스트레스 예방」 마인드 셀 「소통」 운영' },
        { org: '울산 119소방상담진(주)', program: '행복한 공무원을 위한 힐링 소통 「소통리더십」' },
        { org: '부산경찰청 등 공무원단체', program: '「고객관리(CS) 감정근로·스트레스 예방」 과정' },
        { org: '부산광역시청·경상남도·사상구청 소속 영업직', program: '「CS교육」 과정' },
        { org: '부산광역시청 정신건강복지센터', program: '「고객센터 직원 소방 및 스트레스 관리」·「스트레스 예방」 과정' },
        { org: '부산아이이공 호텔', program: '「고객을 통한 진상 봉사활동 및 CS마인드」 관련' },
      ],
    },
    features: [
      {
        icon: 'ri-heart-pulse-line',
        title: '측정 기반 관리',
        text: '진단기·평가기·교육프로그램을 연계해 스트레스 수준에 맞춘 관리를 제공합니다.',
      },
      {
        icon: 'ri-user-heart-line',
        title: '전문 상담 연계',
        text: 'EAP 전문 상담자가 측정 결과와 스트레스 관리 방법을 함께 안내합니다.',
      },
    ],
  },
  {
    slug: 'legal-required',
    title: '법정의무교육',
    group: '법정의무',
    target: '전 사업장 · 전 직원',
    hours: '항목별 상이 (1시간 ~ 6시간)',
    summary:
      '모든 사업장은 고지에 지정되는 법정 의무교육을 매년 실시하여야 합니다. 성희롱 예방, 개인정보 보호, 퇴직연금, 산업안전보건, 장애인 인식개선 등 근로자 1명 이상 모든 사업장에 적용되는 항목을 빠짐없이 안내합니다.',
    badges: [
      { icon: 'ri-group-line', label: '교육 대상', value: '전 사업장 · 전 직원' },
      { icon: 'ri-time-line', label: '교육 시간', value: '1 ~ 6시간 (항목별)' },
      { icon: 'ri-list-check-2', label: '필수 항목', value: '5개 + 괴롭힘 금지' },
      { icon: 'ri-calendar-check-line', label: '이수 주기', value: '연 1회 이상' },
    ],
    points: [
      '근로자 1명 이상 모든 사업장 대상 법정 의무교육',
      '성희롱·개인정보·퇴직연금·산업안전·장애인 인식개선',
      '직장 내 괴롭힘 금지법(근로기준법) 교육 포함',
      '미이수 시 과태료 등 법적 리스크 관리',
    ],
    curriculum: {
      heading: '교육 내용',
      description: '항목별 법령 근거에 맞춰 교육을 구성합니다.',
      groups: [
        {
          title: '성희롱 예방 교육',
          items: [
            '「남녀고용평등법」 제13조 근거',
            '매년 전 직원 연 1회 이상 사내 교육 이수',
            '성희롱 예방 및 2차 피해 방지',
            '미이수 시 최대 500만원 과태료',
          ],
        },
        {
          title: '개인정보 보호 교육',
          items: [
            '「개인정보보호법」 제28조 근거',
            '전 직원 매년 1회 이상 이수',
            '개인정보 유출 예방·안전한 관리',
            '개인정보 처리·관리 이해도 제고',
          ],
        },
        {
          title: '퇴직연금 교육',
          items: [
            '퇴직연금 가입 사업장 근로자 대상',
            '연 1회 1시간 이상 진행',
            '퇴직연금 제도 이해',
            '미이수 시 최대 1,000만원 과태료',
          ],
        },
        {
          title: '산업안전보건 교육',
          items: [
            '「산업안전보건법」 제29조 근거',
            '사업장 근로자 본인 3시간 이상 이수',
            '사업주·근로자 이수 의무',
            '근로기준법 제73조 분기 6시간 이상',
          ],
        },
        {
          title: '장애인 인식개선 교육',
          items: [
            '「장애인고용촉진 및 직업재활법」 제86조 근거',
            '모든 사업주 및 근로자 이수',
            '1회 1시간 이상 권고',
          ],
        },
        {
          title: '직장 내 괴롭힘 금지법',
          items: [
            '「근로기준법」에 따라 행위자 처벌',
            '2019년 7월 16일부터 시행',
            '근로자 5인 이상 기업 적용',
            '3년 이하 징역 또는 3,000만원 이하 벌금',
          ],
        },
        {
          title: '직장 내 괴롭힘 예방 교육 (4단)',
          items: [
            '01 괴롭힘 방지교육의 필요성 — 괴롭힘의 개념·실태 이해',
            '02 괴롭힘 방지법 — 방지법의 주요 내용·요건',
            '03 괴롭힘 현황 및 사례 — 유형·사례로 알아보기',
            '04 괴롭힘 예방을 위한 역할 — 나와 상대의 차이 이해',
          ],
        },
      ],
      tables: [
        {
          heading: '법정의무교육 항목별 근거와 기준',
          description: '사업장 규모와 관계없이 근로자 1명 이상이면 이수해야 하는 항목을 정리했습니다.',
          rows: [
            { category: '성희롱 예방 교육', content: '「남녀고용평등법」 제13조 · 매년 전 직원 연 1회 이상 · 미이수 시 최대 500만원 과태료' },
            { category: '개인정보 보호 교육', content: '「개인정보보호법」 제28조 · 전 직원 매년 1회 이상 이수 의무' },
            { category: '퇴직연금 교육', content: '퇴직연금 가입 사업장 근로자 대상 · 연 1회 1시간 이상 · 미이수 시 최대 1,000만원 과태료' },
            { category: '산업안전보건 교육', content: '「산업안전보건법」 제29조 · 근로자 본인 3시간 이상 · 근로기준법 제73조 분기 6시간 이상' },
            { category: '장애인 인식개선 교육', content: '「장애인고용촉진 및 직업재활법」 제86조 · 모든 사업주 및 근로자 · 1회 1시간 이상 권고' },
          ],
        },
      ],
    },
    features: [
      {
        icon: 'ri-scales-3-line',
        title: '법령 근거 기반',
        text: '「남녀고용평등법」·「개인정보보호법」·「산업안전보건법」 등 법령 근거에 맞춰 교육을 구성합니다.',
      },
      {
        icon: 'ri-calendar-check-line',
        title: '이수 관리',
        text: '연간 일정에 맞춰 교육을 배치하고 이수 여부를 확인해 과태료 리스크를 줄입니다.',
      },
    ],
  },
];

export const corporateStrategy = {
  label: 'STRATEGY OF THE TRAINING PROGRAM',
  heading: '기업교육 교육프로그램 전략',
  description:
    '구성원들이 주어진 과제를 조직적·체계적으로 해결할 수 있는 수단이 바로 체계적 문제해결 SKILL입니다. 이를 도입·정착시켜 조직성과의 향상 및 조직 구성원 공통의 언어와 업무방식으로 정착시켜 나갑니다.',
  pillars: [
    {
      no: '01',
      icon: 'ri-line-chart-line',
      title: 'PERFORMANCE IMPROVEMENT',
      text: '업무 생산성 및 조직 성과 향상을 지원하고, 직무 협업력과 리더십, Process & Skill Innovation을 이끌어냅니다.',
    },
    {
      no: '02',
      icon: 'ri-chat-3-line',
      title: '총체적 COMMON LANGUAGE 형성',
      text: '문제해결 Process와 Skill에 대한 이해를 실습 중심으로 함께 만들어 갑니다.',
    },
    {
      no: '03',
      icon: 'ri-refresh-line',
      title: 'PROCESS & CULTURE CHANGE',
      text: '구성원의 니즈를 바탕으로 일하는 프로세스와 조직 문화를 변화시킵니다.',
    },
    {
      no: '04',
      icon: 'ri-lightbulb-flash-line',
      title: 'THINKING & WORKING STYLE화',
      text: '일상화를 통한 효과적 직무 활용으로 사고와 일하는 방식을 정착시킵니다.',
    },
  ],
  note: '기업의 상황과 예산에 맞춰 과정을 조합·조정할 수 있습니다.',
};

export const corporateProcess = [
  { step: '01', title: '니즈 진단', text: '조직 과제와 교육 대상을 확인하고 사전 인터뷰를 진행합니다.' },
  { step: '02', title: '과정 설계', text: '진단 결과를 바탕으로 커리큘럼과 운영 방식을 확정합니다.' },
  { step: '03', title: '교육 운영', text: '분야별 전문 강사진이 실습·사례 중심으로 교육합니다.' },
  { step: '04', title: '성과 관리', text: '만족도·적용도 리포트로 성과를 확인하고 후속 과정을 제안합니다.' },
];