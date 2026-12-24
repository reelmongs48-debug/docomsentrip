export const OFFICIAL_PURCHASE_URL = 'https://bitmon.shop/';

export interface FactItem {
  index: string;
  label: string;
  value: string;
}

export interface ScientificTrait {
  index: string;
  title: string;
  metric: string;
  summary: string;
  detail: string;
}

export interface AuthenticityCheck {
  id: string;
  index: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface PackageOption {
  id: string;
  tier: string;
  title: string;
  stripsCount: string;
  description: string;
  image: string;
  imageAlt: string;
  highlighted?: boolean;
}

export interface DosageStep {
  index: string;
  title: string;
  description: string;
}

export interface SideEffectGroup {
  id: string;
  frequencyLabel: string;
  severityLevel: 'common' | 'occasional' | 'rare';
  items: string[];
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const HERO_STATS: FactItem[] = [
  { index: '01', label: '주성분 및 함량', value: '타다라필 (Tadalafil) 20mg' },
  { index: '02', label: '제형 특성', value: '구강용해필름 (ODF)' },
  { index: '03', label: '지속 시간', value: '복용 후 최대 24~36시간' },
  { index: '04', label: '제조원 표기', value: '(주)씨엘팜 (C.L.Pharm Co.,Ltd.)' },
];

export const SCIENTIFIC_TRAITS: ScientificTrait[] = [
  {
    index: '01',
    title: '지속 시간',
    metric: '최대 36시간',
    summary: '한 번 복용으로 24~36시간 작용 유지',
    detail:
      'PDE5 억제제 계열인 타다라필은 반감기가 길어 ‘위켄드 필(Weekend Pill)’로도 불리며, 복용 시점에 대한 시간적 압박을 줄여줍니다.',
  },
  {
    index: '02',
    title: '음식 영향',
    metric: '식사 무관',
    summary: '고지방 식사 후에도 비교적 일정한 흡수',
    detail:
      '실데나필과 달리 음식 섭취에 따른 흡수 저하가 적은 편입니다. 다만 과도한 음주는 혈압 저하 및 효과 감소를 유발하므로 피해야 합니다.',
  },
  {
    index: '03',
    title: '발현 속도',
    metric: '30분~2시간',
    summary: '구강 점막을 통한 직접 흡수 경로',
    detail:
      '구강용해필름(ODF) 제형 특성상 물 없이 혀 위에서 녹여 복용하며, 성적 자극이 동반될 때 음경 해면체 혈류를 원활하게 합니다.',
  },
];

export const ODF_PROS = [
  {
    title: '구강 점막 흡수 및 빠른 사용감',
    description: '정제를 물과 함께 삼키기 어려운 환경에서도 구강 내 침으로 자연스럽게 녹아 편리합니다.',
  },
  {
    title: '물 없이 간편한 복용',
    description: '개별 포장을 개봉해 필름 한 장을 혀 위에 올리면 되므로 외출이나 여행 중에도 휴대가 간편합니다.',
  },
  {
    title: '카드형 낱개 패키징',
    description: '얇고 가벼운 파우치 형태로 지갑이나 카드케이스, 주머니 등에 깔끔하게 보관할 수 있습니다.',
  },
];

export const ODF_CONS = [
  {
    title: '습기에 매우 취약',
    description: '공기 중 수분에 닿으면 필름이 녹거나 변질될 수 있으므로 반드시 복용 직전에만 개별 포장을 개봉해야 합니다.',
  },
  {
    title: '정밀한 분할 복용 어려움',
    description: '정제형과 달리 얇은 필름을 반으로 쪼개어 용량을 임의로 나누거나 조절하기가 어렵습니다.',
  },
  {
    title: '전문의약품 분류 및 가격 차이',
    description: '특수 ODF 제형 공정이 적용되어 일반 정제 대비 단가가 높은 편이며, 개인별 적합성은 전문의 진료가 우선입니다.',
  },
];

export const AUTHENTICITY_CHECKS: AuthenticityCheck[] = [
  {
    id: 'health',
    index: '01',
    title: '현재 건강 상태 및 병용 약물 확인',
    summary: '심혈관계·간·신장 질환이나 혈압약을 복용 중이라면 복용 전 의료진 상담이 필수입니다.',
    bullets: [
      '협심증 치료제(질산염 제제)와 병용 시 치명적인 저혈압이 발생할 수 있어 절대 금지됩니다.',
      '현재 복용 중인 처방약과 기저질환 여부를 의료진에게 먼저 알리세요.',
    ],
  },
  {
    id: 'label',
    index: '02',
    title: '제품 정품 표시 및 유통 정보 6가지 대조',
    summary: '단순 ‘정품 인증’ 광고 문구만 믿지 말고 실물 패키지의 영문·국문 인쇄 정보를 직접 확인하세요.',
    bullets: [
      '제조사(C.L.Pharm) 및 제품명(SENTRIP / Tadalafil 20mg) 표기 여부',
      '개별 파우치의 제조번호(LOT)와 사용기한 일치 여부',
      '외관 훼손·재포장 흔적, 국내 허가 여부 및 정식 유통 경로 확인',
    ],
  },
  {
    id: 'price',
    index: '03',
    title: '비정상적인 저가 강조 및 출처 불명 주의',
    summary: '유통 경로와 성분·제조 정보가 불투명한 상태에서 지나치게 낮은 가격만 내세우는 판매처는 피해야 합니다.',
    bullets: [
      '직구·개인 수입은 약사법상 제한이 있으며 위조·함량 조작 위험이 존재합니다.',
      '포장 인쇄가 흐리거나 제조번호가 지워진 제품은 즉시 사용을 중단하세요.',
    ],
  },
  {
    id: 'procedure',
    index: '04',
    title: '허가사항 준수 및 전문의 상담 절차',
    summary: '타다라필 제제는 일반 건강기능식품이 아닌 전문의약품으로, 올바른 처방과 복용 안내가 필요합니다.',
    bullets: [
      '사업자 정보나 HTTPS 보안 연결은 사이트 기술 지표일 뿐 의약품 정품이나 적법성을 보장하지 않습니다.',
      '동봉된 첨부문서와 비뇨의학과 전문의 안내를 우선 기준으로 삼으세요.',
    ],
  },
];

export const DOSAGE_STEPS: DosageStep[] = [
  {
    index: '01',
    title: '전문의 안내 및 처방 기준 확인',
    description: '개인의 건강 상태와 함량에 따라 적정 용량이 다릅니다. 타인의 복용 경험이나 광고만으로 용량을 임의 결정하지 마세요.',
  },
  {
    index: '02',
    title: '성관계 30분~1시간 전 복용',
    description: '식사와 크게 무관하게 복용할 수 있으나, 과도한 음주 직후에는 부작용 위험이 커지므로 피하는 것이 좋습니다.',
  },
  {
    index: '03',
    title: '물 없이 혀 위에서 자연 용해',
    description: '복용 직전 마른 손으로 개별 포장을 뜯어 노란색 필름 1장을 혀 위에 올리고 침과 함께 천천히 녹여 삼킵니다.',
  },
  {
    index: '04',
    title: '중복·추가 복용 금지 및 상태 관찰',
    description: '비아그라(실데나필) 등 동일 PDE5 억제제와 절대 병용하지 말고, 효과가 부족하다고 임의로 추가 복용하지 마세요.',
  },
];

export const STORAGE_RULES: string[] = [
  '원래의 차광·기밀 개별 포장 상태를 그대로 유지하여 실온(1~30°C)에 보관하세요.',
  '직사광선과 고온 다습한 환경(욕실, 차량 내부 등)을 피해 서늘하고 건조한 곳에 두세요.',
  '필름 제형은 습기에 약하므로 미리 뜯어두지 말고 복용 직전에만 개봉하세요.',
  '어린이의 손이 닿지 않는 곳에 보관하고, 색상·냄새가 변했거나 훼손된 필름은 폐기하세요.',
];

export const ABSOLUTE_CONTRAINDICATIONS = [
  {
    title: '질산염 계열 약물 복용자 (절대 병용 금지)',
    detail: '니트로글리세린, 아질산아밀, 질산이소소르비드 등 협심증 치료제와 함께 복용 시 혈압이 급격히 떨어져 생명을 위협할 수 있습니다.',
  },
  {
    title: '최근 6개월 이내 심근경색·뇌졸중 병력자',
    detail: '중증 심혈관 사건이 최근에 있었거나 성행위가 심장에 부담을 줄 수 있는 상태에서는 복용해서는 안 됩니다.',
  },
  {
    title: '동일 계열(PDE5 억제제) 중복 복용자',
    detail: '실데나필(비아그라), 바데나필(레비트라) 등 다른 발기부전 치료제와 동시 복용 시 과다 복용으로 심각한 부작용을 유발합니다.',
  },
];

export const CAUTION_GROUPS: string[] = [
  '협심증·심부전·부정맥 등 심혈관 질환 환자',
  '조절되지 않는 고혈압 또는 저혈압 환자',
  '중증 간기능 장애 또는 신장 기능 장애 환자',
  '망막색소변성증 등 유전성 망막 질환 환자',
  '타다라필 성분 과민증 병력자',
  '만 18세 미만 미성년자 및 여성 (사용 대상 아님)',
];

export const SIDE_EFFECT_GROUPS: SideEffectGroup[] = [
  {
    id: 'common',
    frequencyLabel: '흔한 이상 반응 · 10% 이상',
    severityLevel: 'common',
    items: ['두통', '안면 홍조 (얼굴 화끈거림)', '코막힘'],
  },
  {
    id: 'occasional',
    frequencyLabel: '가끔 나타나는 반응 · 1~10%',
    severityLevel: 'occasional',
    items: ['소화 불편 및 속쓰림', '근육통 및 요통', '어지러움', '시각 이상 (청색 시야·광과민)', '심계항진 (두근거림)'],
  },
  {
    id: 'rare',
    frequencyLabel: '드문 이상 반응 · 1% 미만',
    severityLevel: 'rare',
    items: ['오심 (메스꺼움)', '피부 발진', '일시적 혈압 변화', '이명 (귀울림)'],
  },
];

export const EMERGENCY_SYMPTOMS: string[] = [
  '가슴 통증 또는 압박감',
  '호흡 곤란',
  '갑작스러운 시력 저하 또는 시야 상실',
  '갑작스러운 청력 감퇴 또는 이명',
];

export const PACKAGES: PackageOption[] = [
  {
    id: 'box-2',
    tier: '기본 구성 · 20매',
    title: '2박스 / 20매',
    stripsCount: '1박스(10매) × 2박스',
    description: '제품의 제형과 포장 구성, 복용감을 처음 확인하려는 경우 참고하는 기본 단위 구성입니다.',
    image: '/assets/sentrip/sentrip-box-2.png',
    imageAlt: '센트립 2박스 20매 패키지 이미지',
  },
  {
    id: 'box-4',
    tier: '주요 구성 · 40매',
    title: '4박스 / 40매',
    stripsCount: '1박스(10매) × 4박스',
    description: '참고 자료에서 가장 균형 잡힌 표준 구성을 찾는 경우로 안내되는 중간 단위 패키지입니다.',
    image: '/assets/sentrip/sentrip-box-4.png',
    imageAlt: '센트립 4박스 40매 패키지 이미지',
    highlighted: true,
  },
  {
    id: 'box-6',
    tier: '대용량 구성 · 60매',
    title: '6박스 / 60매',
    stripsCount: '1박스(10매) × 6박스',
    description: '장기 보관 시 습기와 사용기한 관리 기준을 함께 확인하며 비교하는 대용량 단위 구성입니다.',
    image: '/assets/sentrip/sentrip-box-6.png',
    imageAlt: '센트립 6박스 60매 패키지 이미지',
  },
];

export const FAQS: FaqEntry[] = [
  {
    id: 'faq-1',
    question: '센트립은 건강기능식품인가요?',
    answer:
      '아닙니다. 센트립은 타다라필(Tadalafil) 성분을 함유한 전문의약품 계열의 제품으로 안내되고 있습니다. 건강기능식품이 아니며, 국내 허가 여부와 상세 정보는 식품의약품안전처 의약품안전나라에서 확인해야 합니다.',
  },
  {
    id: 'faq-2',
    question: '비아그라(실데나필) 등 다른 제품과 함께 복용해도 되나요?',
    answer:
      '절대 안 됩니다. 타다라필과 실데나필·바데나필 등은 모두 같은 PDE5 억제제 계열이므로 성분이 중복되어 과다 복용이 됩니다. 급격한 혈압 저하나 지속발기증 등 위험한 이상 반응이 발생할 수 있습니다.',
  },
  {
    id: 'faq-3',
    question: '타다라필과 실데나필의 차이는 무엇인가요?',
    answer:
      '두 성분 모두 PDE5 억제제이지만 약동학적 특성이 다릅니다. 실데나필(비아그라)은 보통 4~6시간 지속되며 고지방 식사 영향을 받을 수 있는 반면, 타다라필(센트립·시알리스)은 최대 24~36시간 지속되며 음식 영향이 적은 편입니다. 개인 상태에 맞는 선택은 전문의 상담이 필요합니다.',
  },
  {
    id: 'faq-4',
    question: '필름형이 알약(정제)보다 효과가 더 강한가요?',
    answer:
      '주성분과 함량(20mg)이 동일하다면 약리학적 효과의 강도는 유사합니다. 차이는 주로 물 없이 혀 위에서 녹여 복용하는 편의성과 구강 점막을 통한 흡수 환경에 있으며, 체감 속도는 개인차가 있을 수 있습니다.',
  },
  {
    id: 'faq-5',
    question: '효과가 약하다고 느끼면 용량을 늘려도 되나요?',
    answer:
      '안 됩니다. 임의로 추가 복용하거나 용량을 늘리면 두통, 홍조, 저혈압 등 부작용 위험만 커집니다. 효과가 충분하지 않다고 느껴지면 반드시 비뇨의학과 전문의와 상담해 원인을 확인해야 합니다.',
  },
  {
    id: 'faq-6',
    question: '해외 직구나 처방 없는 온라인 구매는 안전한가요?',
    answer:
      '국내 미허가 의약품의 개인 수입은 약사법상 제한이 있으며, 위조 제품이나 성분·함량 조작 위험이 존재합니다. 안전한 치료를 위해서는 허가된 의료기관 진료와 정식 약국 조제 절차를 이용하는 것이 가장 안전합니다.',
  },
  {
    id: 'faq-7',
    question: '이상 반응이나 4시간 이상 발기가 지속되면 어떻게 해야 하나요?',
    answer:
      '가슴 통증, 심한 어지럼, 갑작스러운 시력·청력 변화가 나타나면 즉시 복용을 중단하고 의료 도움을 받아야 합니다. 특히 발기가 4시간 이상 지속되는 것은 지속발기증(Priapism)의 응급 신호이므로 지체 없이 응급실이나 119에 연락해야 합니다.',
  },
];

export const OFFICIAL_AGENCIES = [
  {
    name: '식품의약품안전처 의약품안전나라',
    role: '국내 의약품 허가 및 성분 조회',
    url: 'https://nedrug.mfds.go.kr',
  },
  {
    name: '대한비뇨의학회',
    role: '전문의 상담 및 비뇨기 의학 정보',
    url: 'https://www.urology.or.kr',
  },
  {
    name: '건강보험심사평가원',
    role: '의약품 안전사용 서비스(DUR) 안내',
    url: 'https://www.hira.or.kr',
  },
];
