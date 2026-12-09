// 데모용 더미 데이터 (백엔드 없음)

export type CharKey = 'SS' | 'SA' | 'BA' | 'TO' | 'KO' | 'HO'

export const CHARS: Record<CharKey, { name: string; src: string; h: number }> = {
  SS: { name: '씨앗이', src: '/characters/ssiat.png', h: 332 },
  SA: { name: '새싹이', src: '/characters/saessak.png', h: 374 },
  BA: { name: '방울이', src: '/characters/bangul.png', h: 336 },
  TO: { name: '토리', src: '/characters/tori.png', h: 364 },
  KO: { name: '콩이', src: '/characters/kong.png', h: 334 },
  HO: { name: '홀씨', src: '/characters/holssi.png', h: 398 },
}
/** 캐릭터 배율: 작은 아바타 / 모달 / 단계 마무리·완성 순간 */
export const AV = 0.2
export const MODAL = 0.26
export const BIG = 0.46

export const STEPS = ['문제 정의', '아이디어 넓히기', '비교·평가', '구체화', '기획 카드']

// ---------- 유형별 진행 방식 (설계 자료 · 사용자 유형별 시작 경로) ----------
export type TypeId = 'A' | 'B' | 'C' | 'D'
export const TYPES: { id: TypeId; t: string; d: string }[] = [
  { id: 'A', t: 'A. 무(無) 아이디어형', d: '아이디어도 해결할 문제도 아직 없어요' },
  { id: 'B', t: 'B. 관심 분야형', d: '관심 있는 분야만 있어요' },
  { id: 'C', t: 'C. 문제 보유형', d: '해결하고 싶은 문제가 있어요' },
  { id: 'D', t: 'D. 아이디어 보유형', d: '아이디어가 이미 있어요 · 목적 1개 추가 선택' },
]
const FULL = ['관심 탐색', ...STEPS]
export const TYPE_PATH: Record<Exclude<TypeId, 'D'>, { path: string[]; mode: string }> = {
  A: { path: FULL, mode: '선택형 질문' },
  B: { path: FULL, mode: '선택형 질문' },
  C: { path: STEPS, mode: '문답형 질문' },
}
export const D_PURPOSES: { t: string; path: string[] }[] = [
  { t: '문제 역도출', path: ['문제 정의', '(필요 시) 아이디어 넓히기 · 비교·평가', '구체화', '기획 카드'] },
  { t: '개선·차별화', path: STEPS },
  { t: '후보 비교·선정', path: ['비교·평가', '구체화', '기획 카드'] },
  { t: '실현 가능성 검토', path: ['문제 정의(간이 확인)', '구체화', '기획 카드'] },
]

// ---------- S2 문제 정의 ----------
export type Scene = { who: string; situation: string; task: string; pain: string }
export const SCENE: Scene = {
  who: '친구와 여행 가는 대학생',
  situation: '여행지에서 갈 곳 정하기',
  task: '숙소 근처 맛집 비교',
  pain: '거리 · 영업시간이 따로 나와 비교가 안 됨',
}
export const S2_Q = {
  label: '질문 3 · 한 장면 떠올리기',
  text: '장소를 고를 때 가장 오래 붙잡고 있던 순간은 어떤 장면이었나요?',
  answer:
    '숙소 근처 맛집을 찾으려고 지도 앱, 블로그, 리뷰를 번갈아 봤는데 거리랑 영업시간이 다 따로 나와서 비교가 안 됐어요.',
  hint: '“언제, 어디서, 무엇을 하다가” 막혔는지 순서대로 적어 보세요.',
}
export const S2_FOLLOW = {
  answer: '지도 앱은 거리만, 블로그는 후기만 보여 주고 영업시간은 또 따로 찾아야 해서, 정보가 앱마다 흩어져 있었어요.',
  quote: '거리랑 영업시간이 다 따로 나와서 비교가 안 됐어요.',
  text: '거리와 영업시간을 왜 한곳에서 볼 수 없었을까요?',
  hint: '앱이나 사이트마다 보여 주는 정보가 어떻게 달랐는지 떠올려 보세요.',
}
export const S2_Q4 = {
  label: '질문 4 · 다른 장면',
  text: '비슷한 불편을 겪은 다른 장면이 있었나요?',
  answer: '동아리 회식 장소를 고를 때도 가격, 위치, 예약 가능 여부를 앱마다 따로 찾아봐야 했어요.',
}
export const S2_SUMMARY = {
  scene: '여행지에서 숙소 근처 맛집을 비교하다 막힘',
  before: '지도 앱 · 블로그 · 리뷰를 번갈아 검색',
  hmw: '어떻게 하면 여러 조건을 종합해 쉽게 고를 수 있을까?',
}
export const HMW_FULL = '어떻게 하면 여행자가 여러 조건을 종합해 자신에게 맞는 장소를 쉽게 고를 수 있을까?'

// ---------- S3 발산 ----------
export type Idea = { title: string; desc: string; tag: string }
export const IDEAS_START: Idea[] = [
  { title: '조건 한 장 비교표', desc: '거리·영업시간·후기를 한 표에', tag: '정보 합치기' },
  { title: '동선 기반 추천', desc: '동선에 맞는 장소만 남기기', tag: '과정 빼기' },
]
export const IDEA_NEW: Idea = { title: '저장 장소 자동 정리', desc: '여기저기 저장한 장소를 동선별로 모아 주기', tag: '방금 추가' }
export const S3_Q = {
  label: '질문 2 · 합치거나 빼 보기',
  text: '지금은 정보를 직접 비교하고 있어요. 하나를 빼거나 다른 것과 합친다면 어떻게 달라질까요?',
  answer: '동선이랑 맛집 추천을 한 화면에 합치면 좋겠어요',
  hint: '지금 하는 일 중 하나를 없애면 무엇이 쉬워질까요?',
}

// ---------- S4 평가 ----------
export const CRITERIA = ['문제 명확성', '사용자 필요성', '차별성', '실현 가능성', '확장 가능성']
export const CRITERIA_DESC: Record<string, string> = {
  '문제 명확성': '문제 정의에서 정한 질문을 바로 겨냥하나요?',
  '사용자 필요성': '타깃 사용자가 실제로 원할까요?',
  차별성: '지금 쓰는 방법과 무엇이 다른가요?',
  '실현 가능성': '지금 가진 시간·기술로 만들 수 있나요?',
  '확장 가능성': '다른 상황으로 넓혀 쓸 수 있나요?',
}
export type Score = '' | '0' | '0.5' | '1'
/** [기준][후보] 점수 */
export const SCORES_START: Score[][] = [
  ['1', '1', '0.5'],
  ['0.5', '1', '0.5'],
  ['0.5', '1', '0.5'],
  ['1', '0.5', '1'],
  ['0.5', '1', '0.5'],
]
/** 기준을 누르면 토리가 쉽게 풀어 주는 설명 */
export const CRITERIA_GUIDE: Record<string, { easy: string; ask: string; ex: string }> = {
  '문제 명확성': {
    easy: '이 아이디어가 내가 처음에 찾은 불편을 정말 풀어 주는지 보는 거예요.',
    ask: '“이걸 쓰면 그 불편이 바로 줄어들까?”',
    ex: '“비교가 안 된다”가 문제라면, 비교를 쉽게 해 주는 후보일수록 점수가 높아요.',
  },
  '사용자 필요성': {
    easy: '내가 아니라 쓸 사람이 진짜 원할지 생각해 보는 거예요.',
    ask: '“그 사람이 귀찮아도 이걸 열어 볼까?”',
    ex: '여행 준비하는 대학생이 일부러 찾아 쓸 만큼 아쉬운 점을 풀어 주면 1점이에요.',
  },
  차별성: {
    easy: '지금 쓰는 방법보다 뭐가 더 나은지 보는 거예요.',
    ask: '“지도 앱으로도 되는 거 아니야?”',
    ex: '지도 앱 저장 목록으로도 충분하다면 점수가 낮고, 거기서 못 하는 걸 해 주면 높아요.',
  },
  '실현 가능성': {
    easy: '지금 가진 시간과 실력으로 만들 수 있는지 보는 거예요.',
    ask: '“이번 학기 안에 우리 팀이 만들 수 있을까?”',
    ex: '필요한 정보를 공개된 곳에서 가져올 수 있으면 점수가 높아요.',
  },
  '확장 가능성': {
    easy: '처음 상황 말고 다른 곳에서도 쓸 수 있는지 보는 거예요.',
    ask: '“여행 말고 다른 때도 쓸 수 있을까?”',
    ex: '모임 장소나 데이트 코스 고르기에도 쓸 수 있다면 점수가 높아요.',
  },
}
export const PICK_WHY = '동선에 맞는 곳만 남으니까 비교할 후보가 확 줄어서, 고르는 시간이 가장 많이 줄 것 같아요.'
export const TORI_Q: Record<string, string> = {
  '문제 명확성': '세 후보 모두 “비교가 안 된다”는 문제를 직접 줄여 주나요?',
  '사용자 필요성': '친구와 여행 가는 대학생이 이걸 쓰려고 앱을 하나 더 열까요?',
  차별성: '지도 앱에도 저장 목록이 있어요. 동선 추천은 그것과 무엇이 다른가요?',
  '실현 가능성': '장소 정보는 어디서 가져올 수 있을까요?',
  '확장 가능성': '여행 말고 다른 상황에서도 쓸 수 있을까요?',
}

// ---------- S5 구체화 ----------
export type S5Item = { key: string; label: string; q: string; answer: string; done?: string }
export const S5_ITEMS: S5Item[] = [
  { key: 'target', label: '타깃 사용자', q: '', answer: '', done: '친구와 여행을 계획하는 20대' },
  {
    key: 'features',
    label: '핵심 기능 3개',
    q: '동선 기반 추천을 처음 쓰는 사람이 꼭 해야 하는 일 3가지는 무엇인가요?',
    answer: '후보를 한 표로 비교하기',
  },
  {
    key: 'diff',
    label: '차별점',
    q: '지도 앱의 저장 목록과 비교하면, 동선 기반 추천만 해 줄 수 있는 일은 무엇인가요?',
    answer: '검색이 아닌 동선 기준으로 추천해요',
  },
  {
    key: 'hypo',
    label: '검증 가설',
    q: '이 아이디어가 맞다면, 사용자에게 어떤 변화가 생길까요?',
    answer: '동선 기준으로 보면 장소 결정 시간이 절반으로 줄 것이다',
  },
  {
    key: 'plan',
    label: '검증 계획',
    q: '그 가설을 가장 작게 확인해 보려면 무엇을 해 볼 수 있을까요?',
    answer: '친구 5팀에게 종이 비교표로 장소를 고르게 하고 시간 재기',
  },
  {
    key: 'next',
    label: '다음 할 일',
    q: '이번 주 안에 바로 해 볼 수 있는 일은 무엇인가요?',
    answer: '이번 주말에 종이 비교표를 만들어 친구 두 팀에게 보여 주기',
  },
]
export const FEATURES_START = ['숙소와 일정(동선) 입력하기', '동선 근처 후보를 조건으로 거르기']
export const FEATURE_3 = '후보를 한 표로 비교하기'

// ---------- 기획 카드 (16개 항목) ----------
export type FieldKey =
  | 'title'
  | 'oneLine'
  | 'target'
  | 'needs'
  | 'problem'
  | 'evidence'
  | 'before'
  | 'pain'
  | 'solution'
  | 'features'
  | 'diff'
  | 'hypo'
  | 'plan'
  | 'next'
  | 'tech'
  | 'techLog'
export type Card = Record<FieldKey, string>

export const FIELD_LABEL: Record<FieldKey, string> = {
  title: '아이디어 이름',
  oneLine: '한 줄 소개',
  target: '타깃 사용자',
  needs: '사용자 니즈',
  problem: '문제 정의',
  evidence: '문제 근거',
  before: '기존 방식',
  pain: '남은 불편',
  solution: '핵심 해결책',
  features: '핵심 기능',
  diff: '차별점',
  hypo: '검증 가설',
  plan: '검증 계획',
  next: '다음 할 일',
  tech: '적용 사고 기법',
  techLog: '기법 활용 내역',
}
export const TAB_FIELDS: { name: string; keys: FieldKey[] }[] = [
  { name: '문제', keys: ['target', 'needs', 'problem', 'evidence', 'before', 'pain'] },
  { name: '해결', keys: ['oneLine', 'solution', 'features', 'diff'] },
  { name: '검증', keys: ['hypo', 'plan', 'next'] },
]
/** 바뀌면 큰 버전(v2.0)을 추천하는 항목 */
export const MAJOR_KEYS: FieldKey[] = ['problem', 'target', 'solution']
/** 버전 비교에서 보여 줄 항목 순서 */
export const DIFF_KEYS: FieldKey[] = [
  'title',
  'oneLine',
  'target',
  'needs',
  'problem',
  'evidence',
  'before',
  'pain',
  'solution',
  'features',
  'diff',
  'hypo',
  'plan',
  'next',
]

export const CARD_BASE: Card = {
  title: '동선 맞춤 여행 장소 추천',
  oneLine: '숙소·일정 동선에 맞는 장소만 골라 주는 추천 서비스',
  target: '친구와 여행을 계획하는 20대 대학생',
  needs: '여러 조건을 한 번에 보고 빨리 결정하고 싶음',
  problem: '어떻게 하면 여러 조건을 종합해 쉽게 고를까?',
  evidence: '장소 결정에 사흘 걸림 (인터뷰 1건)',
  before: '지도 앱 · 블로그 · 리뷰를 번갈아 검색',
  pain: '거리 · 영업시간이 따로 나와 비교가 안 됨',
  solution: '동선 기준으로 후보를 걸러 비교',
  features: '동선 입력 · 조건 필터 · 후보 비교표',
  diff: '검색이 아닌 동선 기준 추천',
  hypo: '동선 기준으로 보면 장소 결정 시간이 절반으로 줄 것이다',
  plan: '친구 5팀에게 종이 비교표로 장소를 고르게 하고 시간 재기',
  next: '',
  tech: '5 Whys · HMW · SCAMPER · 역발상',
  techLog: '4건',
}

/** TechniqueLog: 질문할 때는 숨기고, 카드 15·16에만 자동 기록 */
export const TECH_LOG = [
  { stage: '문제 정의', tech: '5 Whys', how: '“왜 한곳에서 볼 수 없었을까?” 2번', result: '정보가 앱마다 흩어져 있음' },
  { stage: '문제 정의', tech: 'HMW', how: '불편을 “어떻게 하면…?” 질문으로', result: '우리의 질문 완성' },
  { stage: '아이디어 넓히기', tech: 'SCAMPER', how: '합치기 · 빼기 관점으로 질문', result: '비교표 · 동선 추천' },
  { stage: '아이디어 넓히기', tech: '역발상', how: '“새로 찾지 말고 이미 저장한 곳에서 고른다면?”', result: '저장 장소 자동 정리' },
]

// ---------- 아이디어 발전 (작업 사본) ----------
export const DEVELOP_GOAL = '미리 저장해 둔 장소까지 함께 비교하기'
/** 꼬리질문 1에 답해서 이미 바뀐 항목 */
export const DEVELOP_PRE: Partial<Card> = {
  features: '동선 입력 · 후보 비교표 · 저장 장소 불러오기',
  diff: '동선 추천 + 내가 저장해 둔 장소까지 한 곳에서',
}
export const DEVELOP_Q = {
  label: '꼬리질문 2',
  text: '가고 싶은 장소를 발견하면, 지금은 어디에 모아 두나요?',
  answer: '지도 앱 즐겨찾기, 인스타 저장, 메모장에 흩어져 있어서 막상 고를 때 다시 찾아야 해요.',
  hint: '지난 여행 때 가고 싶던 곳을 어디에 저장했는지 떠올려 보세요.',
}
/** 꼬리질문 2에 답하면 바뀌는 항목 */
export const DEVELOP_AFTER: Partial<Card> = { next: '저장 장소 불러오기 화면 종이 프로토타입 만들기' }
export const COMMIT_NAME = '저장 장소 불러오기 결합'
export const COMMIT_WHY = '고르는 것보다 저장한 곳을 다시 찾는 데 시간이 더 걸린다는 걸 알게 됨'
