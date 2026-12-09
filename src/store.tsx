import { createContext, useContext, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import {
  CARD_BASE,
  IDEAS_START,
  SCENE,
  S2_SUMMARY,
  PICK_WHY,
  type TypeId,
  SCORES_START,
  type Card,
  type Idea,
  type Scene,
  type Score,
} from './data'

export type Screen =
  | 'splash'
  | 'onboarding'
  | 'home'
  | 'type'
  | 's2'
  | 's3'
  | 's4'
  | 's5'
  | 's6'
  | 'develop'
  | 'commit'
  | 'history'
  | 'diff'

/** 화면별 주소 (라우터) */
export const PATH: Record<Screen, string> = {
  splash: '/',
  onboarding: '/onboarding',
  home: '/home',
  type: '/type',
  s2: '/s2',
  s3: '/s3',
  s4: '/s4',
  s5: '/s5',
  s6: '/s6',
  develop: '/idea/develop',
  commit: '/idea/commit',
  history: '/idea/history',
  diff: '/idea/diff',
}

export type S2Step = 'q' | 'follow' | 'q4' | 'wrap'
export type Version = { v: string; name: string; why: string; date: string; card: Card }

export type State = {
  type: TypeId
  /** D형 목적 (D_PURPOSES 인덱스) */
  purpose: number
  /** 지금까지 가 본 가장 먼 단계 (0=S2 … 4=S6) */
  reached: number
  s2Step: S2Step
  s2Answer: string
  followAnswer: string
  /** 원인 가설: 빈 값이면 부족(미확인) */
  cause: string
  s2Proceeded: boolean
  s1Added: boolean
  scene: Scene
  /** S2 마무리 요약 (직접 수정 가능) */
  s2Sum: { scene: string; before: string; hmw: string }
  /** SD-20[A]: 앞 단계를 고쳐서 생긴 재검토 표시 */
  review: { reason: string; criterion: string } | null
  ideas: Idea[]
  s3Answer: string
  scores: Score[][]
  /** 비교·평가에서 직접 적는 선정 이유 */
  pickWhy: string
  s5Idx: number
  s5Answers: Record<string, string>
  features: string[]
  card: Card
  versions: Version[]
  /** 지금 기준이 되는 버전 (versions 인덱스) */
  head: number
  work: Card | null
  developAnswered: boolean
  compare: number[]
  toast: { text: string; id: number } | null
}

export const initialState: State = {
  type: 'C',
  purpose: 1,
  reached: 0,
  s2Step: 'q',
  s2Answer: '',
  followAnswer: '',
  cause: '',
  s2Proceeded: false,
  s1Added: false,
  scene: SCENE,
  s2Sum: S2_SUMMARY,
  review: null,
  ideas: IDEAS_START,
  s3Answer: '',
  scores: SCORES_START,
  pickWhy: PICK_WHY,
  s5Idx: 1,
  s5Answers: {},
  features: [],
  card: CARD_BASE,
  versions: [],
  head: -1,
  work: null,
  developAnswered: false,
  compare: [],
  toast: null,
}

type Patch = Partial<State> & { screen?: Screen }
type Ctx = {
  s: State
  /** 상태를 바꾸고, screen이 있으면 그 주소로 이동 */
  set: (patch: Patch) => void
  go: (screen: Screen) => void
  toast: (text: string) => void
}
const AppCtx = createContext<Ctx | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(initialState)
  const navigate = useNavigate()
  const set: Ctx['set'] = ({ screen, ...rest }) => {
    if (Object.keys(rest).length) setS((prev) => ({ ...prev, ...rest }))
    if (screen) navigate(PATH[screen])
  }
  const go = (screen: Screen) => navigate(PATH[screen])
  const toast = (text: string) => set({ toast: { text, id: Date.now() } })
  return <AppCtx.Provider value={{ s, set, go, toast }}>{children}</AppCtx.Provider>
}

export function useApp() {
  const c = useContext(AppCtx)
  if (!c) throw new Error('AppProvider 밖에서 사용됨')
  return c
}

/** 버전 날짜 더미: 12/07부터 하루씩 */
export const dateOf = (n: number) => `12/${String(7 + n).padStart(2, '0')}`

/** 다음 버전 번호: 기록은 한 줄로 쌓이니 마지막 버전 기준 */
export function nextVersion(last: string, major: boolean) {
  const [ma, mi] = last.replace('v', '').split('.').map(Number)
  return major ? `v${ma + 1}.0` : `v${ma}.${mi + 1}`
}
