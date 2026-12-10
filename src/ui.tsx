import type { CSSProperties, ReactNode } from 'react'
import { AV, CHARS, STEPS, type CharKey } from './data'
import { useApp, type Screen } from './store'

// ---------- Tailwind 클래스 묶음 ----------
export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')

export const CARD = 'rounded-[22px] bg-white shadow-card'
export const btn = (size = 'h-[52px] px-7 text-base') =>
  cx('rounded-full border-0 bg-g font-bold text-white transition hover:brightness-110 disabled:bg-off disabled:hover:brightness-100', size)
export const ghost = (size = 'h-11 px-[18px] text-[15px]') =>
  cx('rounded-full border border-bd bg-white font-semibold text-ink transition hover:bg-mute disabled:text-dim disabled:hover:bg-white', size)
export const lab = (green = false) => cx('text-[13px] font-bold', green ? 'text-mint-ink' : 'text-sub')
export const q = (size = 'text-[27px]') => cx('m-0 leading-[1.45] font-extrabold tracking-[-0.6px]', size)
export const pill = (color = 'bg-mute text-ink', h = 'h-[30px]') =>
  cx('inline-flex items-center gap-[7px] rounded-full px-3 text-[13px] font-bold', h, color)
export const chip = (extra = 'h-[34px] text-sm bg-mute text-ink') =>
  cx('inline-flex items-center gap-1.5 rounded-full px-3.5', extra)
export const dot = (color = 'bg-g') => cx('inline-block h-2 w-2 rounded-full', color)
export const LOGO = 'font-outfit text-lg font-bold tracking-[2px]'
export const TOP = 'flex h-[68px] shrink-0 items-center gap-7 border-b border-line bg-white px-9'
export const CP = 'flex shrink-0 flex-col justify-between rounded-[26px] bg-white p-6 shadow-card'
export const GS = 'absolute -bottom-1 left-1/2 h-[18px] w-40 -translate-x-1/2 rounded-[50%] bg-[rgba(17,24,22,.07)]'
export const MAIN_COL = 'flex min-w-0 flex-1 flex-col'
export const HINT = 'animate-fade rounded-[14px] bg-lemon-s px-3.5 py-2.5 text-sm leading-normal text-lemon-deep'
export const SCRIM = 'absolute inset-0 z-10 flex items-center justify-center bg-[rgba(17,24,22,.45)]'
export const FIELD = 'h-[46px] rounded-xl border border-bd px-3.5 text-base outline-none focus:border-olive'
export const ANS = cx(CARD, 'flex flex-col gap-3.5 px-[22px] py-5')
export const ANS_LABEL = 'flex flex-col gap-2 text-sm font-semibold text-sub'
export const ANS_TEXT = 'resize-none border-0 bg-transparent p-0 text-[17px] leading-[1.6] text-ink outline-none'
export const RW = 'grid grid-cols-[150px_1fr] items-baseline gap-4 border-b border-hair px-1 py-3.5 last:border-b-0'
export const FX = 'flex h-[52px] items-center gap-3 rounded-[14px] px-4 text-[17px]'
export const FX_NUM = 'w-4 font-outfit font-bold text-mint-ink not-italic'
export const TABLE = cx(
  'w-full border-separate border-spacing-0 overflow-clip rounded-[22px] bg-white text-[15px] leading-normal shadow-card',
  '[&_td]:border-b [&_td]:border-line [&_td]:px-4 [&_td]:py-3 [&_td]:text-left [&_td]:align-middle',
  '[&_th]:border-b [&_th]:border-line [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:align-middle',
  '[&_thead_th]:text-sm [&_thead_th]:font-bold [&_thead_th]:text-sub',
  '[&_tbody_tr:last-child>*]:border-b-0',
  '[&_tfoot_td]:border-b-0 [&_tfoot_td]:bg-mute [&_tfoot_td]:text-base [&_tfoot_td]:font-extrabold',
  '[&_tfoot_th]:border-b-0 [&_tfoot_th]:bg-mute [&_tfoot_th]:text-base [&_tfoot_th]:font-extrabold',
)
export const CAPTION = 'px-1 pb-2 text-left text-[13px] font-bold text-sub'

const TONE = { lemon: 'bg-lemon text-lemon-ink', mint: 'bg-gs text-mint-ink', red: 'bg-red-s text-red-ink' }
export function Tag({
  tone,
  children,
  size = 'h-6 text-xs',
  className,
}: {
  tone: keyof typeof TONE
  children: ReactNode
  size?: string
  className?: string
}) {
  return (
    <span className={cx('inline-flex items-center rounded-full px-[9px] align-[2px] font-bold', size, TONE[tone], className)}>
      {children}
    </span>
  )
}

// ---------- 캐릭터 ----------
export function Char({ c, k, className, style }: { c: CharKey; k: number; className?: string; style?: CSSProperties }) {
  const ch = CHARS[c]
  return (
    <img
      src={ch.src}
      alt={ch.name}
      className={cx('w-auto shrink-0', className)}
      style={{ height: Math.round(ch.h * k), ...style }}
    />
  )
}

export function Bubble({ children }: { children: ReactNode }) {
  return <div className="rounded-[18px_18px_18px_6px] bg-gs px-4 py-3.5 text-[15px] leading-[1.6]">{children}</div>
}

/** 작은 아바타 + 말풍선 */
export function Say({ c, children }: { c: CharKey; children: ReactNode }) {
  return (
    <div className="flex items-end gap-3">
      <Char c={c} k={AV} />
      <div className="flex flex-col gap-1 pb-1">
        <span className={lab()}>{CHARS[c].name}</span>
        <Bubble>{children}</Bubble>
      </div>
    </div>
  )
}

/** 단계 마무리·완성 순간의 큰 캐릭터 */
export function BigChar({ c, k }: { c: CharKey; k: number }) {
  return (
    <div className="relative flex justify-center pb-1.5">
      <span className={GS} />
      <Char c={c} k={k} className="relative" />
    </div>
  )
}

export function Status({ children }: { children: ReactNode }) {
  return (
    <span className={pill()}>
      <span className={dot()} />
      {children}
    </span>
  )
}

// ---------- 위·아래 바 ----------
const STAGE_SCREEN: Screen[] = ['s2', 's3', 's4', 's5', 's6']

/** 진행 표시줄: 지난 단계를 누르면 돌아가요 (SD-06[A]) */
export function TopSteps({ cur }: { cur: number }) {
  const { s, set, toast } = useApp()
  const back = (i: number) => {
    if (i === 0) set({ screen: 's2', s2Step: 'wrap' })
    else set({ screen: STAGE_SCREEN[i] })
  }
  const stepCls = 'group relative flex flex-1 flex-col gap-[7px] rounded border-0 bg-transparent p-0 text-left text-[13px]'
  const doneCls = 'text-ink hover:outline-2 hover:outline-offset-[6px] hover:outline-olive'
  return (
    <header className={TOP}>
      <span className={LOGO}>IDEA SEED</span>
      <nav aria-label="진행 단계 · 지난 단계를 누르면 돌아가요" className="mx-auto flex max-w-[600px] flex-1 gap-1.5">
        {s.s1Added && (
          <button className={cx(stepCls, doneCls, 'flex-[0.6]')} onClick={() => toast('관심 탐색은 이번 시연에 없어요')}>
            <i className="block h-1 w-full rounded-[9px] bg-[repeating-linear-gradient(90deg,#5C8A4A_0_4px,transparent_4px_7px)]" />
            + 관심 탐색
          </button>
        )}
        {STEPS.map((st, i) => {
          const on = i === cur
          const done = i < cur || (!on && i <= s.reached)
          return (
            <button
              key={st}
              className={cx(stepCls, on ? 'font-extrabold text-ink' : done ? doneCls : 'cursor-default! text-sub')}
              disabled={!done}
              aria-current={on ? 'step' : undefined}
              onClick={() => done && back(i)}
            >
              <i className={cx('block h-1 w-full rounded-[9px]', on ? 'bg-g' : done ? 'bg-g opacity-35' : 'bg-line')} />
              {(i < cur ? '✓ ' : '') + st}
              {done && (
                <span className="absolute top-[30px] -left-1.5 z-[5] hidden rounded-[10px] bg-ink px-3 py-2 text-[13px] font-semibold whitespace-nowrap text-white group-hover:block">
                  눌러서 ‘{st}’(으)로 돌아가기
                </span>
              )}
            </button>
          )
        })}
      </nav>
      <span className="flex items-center gap-1.5 text-[13px] text-sub">
        <span className={dot()} />
        자동 저장됨
      </span>
    </header>
  )
}

export function TopIdea({ crumb, right }: { crumb: string; right?: ReactNode }) {
  return (
    <header className={cx(TOP, 'justify-between')}>
      <div className="flex items-center gap-5">
        <span className={LOGO}>IDEA SEED</span>
        <span className="text-sm text-sub">{crumb}</span>
      </div>
      {right}
    </header>
  )
}

/** 아래 바: ← 이전 / 다음 → */
export function Foot({
  prev,
  onPrev,
  center,
  next,
  onNext,
  on = true,
  sub,
}: {
  prev?: string
  onPrev?: () => void
  center: string
  next: string
  onNext?: () => void
  on?: boolean
  sub?: string
}) {
  return (
    <footer className="flex h-[76px] shrink-0 items-center justify-between border-t border-line bg-white px-9">
      {prev ? (
        <button className={ghost('h-12 px-[22px] text-[15px]')} onClick={onPrev}>
          ← {prev}
        </button>
      ) : (
        <span />
      )}
      <span className="text-sm font-semibold text-sub">{center}</span>
      <div className="flex items-center gap-3">
        {sub && <span className="text-[13px] text-sub">{sub}</span>}
        <button className={btn()} disabled={!on} onClick={onNext}>
          {next} →
        </button>
      </div>
    </footer>
  )
}

// ---------- 탭·목록 ----------
export function Tabs({
  items,
  value,
  onChange,
  className,
}: {
  items: ReactNode[]
  value: number
  onChange: (i: number) => void
  className?: string
}) {
  return (
    <div
      role="tablist"
      className={cx('flex gap-1 rounded-full bg-mute p-1 [&_em]:ml-1 [&_em]:font-outfit [&_em]:text-mint-ink [&_em]:not-italic', className)}
    >
      {items.map((t, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === value}
          className={cx(
            'h-[38px] flex-1 rounded-full border-0 px-3.5 text-sm font-bold whitespace-nowrap',
            i === value ? 'bg-white text-ink shadow-tab' : 'bg-transparent text-sub',
          )}
          onClick={() => onChange(i)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

export const SIDE = cx(CARD, 'flex shrink-0 flex-col self-start')

export function Side({
  items,
  value,
  onChange,
  children,
}: {
  items: ReactNode[]
  value: number
  onChange: (i: number) => void
  children: ReactNode
}) {
  return (
    <aside className={cx(SIDE, 'w-[340px] gap-3.5 p-4')}>
      <Trail />
      <Tabs items={items} value={value} onChange={onChange} />
      <div key={value} className="flex min-h-0 animate-fade flex-col">
        {children}
      </div>
    </aside>
  )
}

/** 서비스 핵심 가치: 내 생각 정리 → 기준으로 직접 판단 → 결과물 구체화가 쌓이는 모습 */
export const VALUES = [
  { n: '1', t: '생각 정리', d: '흐릿한 불편을 내 말로 또렷한 질문으로' },
  { n: '2', t: '기준으로 직접 판단', d: '5가지 기준에 내가 점수를 매기고 골라요' },
  { n: '3', t: '결과물로 구체화', d: '기능 · 검증 계획까지 기획 카드 한 장으로' },
]
export function Trail() {
  const { s } = useApp()
  const rows = [
    { done: s.reached >= 1, v: s.reached >= 1 ? s.s2Sum.hmw : '지금 정리하는 중' },
    { done: s.reached >= 3, v: s.reached >= 3 ? '동선 기반 추천 · 내가 고름' : s.reached === 2 ? '지금 점수 매기는 중' : '아직 고르기 전' },
    { done: s.reached >= 4, v: s.reached >= 3 ? `구체화 항목 ${Math.min(s.s5Idx, 6)} / 6 채움` : '아직 시작 전' },
  ]
  return (
    <div className="flex flex-col gap-1.5 rounded-2xl bg-bg px-3.5 py-3">
      <span className="text-[12px] font-bold text-sub">지금까지 내가 만든 것</span>
      {VALUES.map((x, i) => (
        <div key={x.n} className="flex items-center gap-2 text-[13px]">
          <i
            className={cx(
              'flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full font-outfit text-[11px] font-bold not-italic',
              rows[i].done ? 'bg-g text-white' : 'bg-white text-sub',
            )}
          >
            {rows[i].done ? '✓' : x.n}
          </i>
          <b className="shrink-0">{x.t}</b>
          <span className={cx('truncate', rows[i].done ? 'text-ink' : 'text-sub')}>{rows[i].v}</span>
        </div>
      ))}
    </div>
  )
}

export function KV({
  k,
  children,
  className,
  onClick,
}: {
  k: ReactNode
  children: ReactNode
  className?: string
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      title={onClick ? '눌러서 고치기' : undefined}
      className={cx(
        'flex flex-col gap-[3px] border-b border-hair px-1 py-[11px] last:border-b-0',
        onClick && 'cursor-pointer rounded-[10px] hover:bg-bg',
        className,
      )}
    >
      <span className="text-[13px] font-bold text-sub">{k}</span>
      <b className="text-base leading-normal font-semibold">{children}</b>
    </div>
  )
}

export function CK({ state, t, v }: { state?: 'ok' | 'now' | ''; t: string; v?: string }) {
  const mark = state === 'ok' ? '✓' : state === 'now' ? '·' : ''
  return (
    <div className="flex items-start gap-3 border-b border-hair px-1 py-3 last:border-b-0">
      <i
        className={cx(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold not-italic',
          state === 'ok' ? 'bg-g text-white' : state === 'now' ? 'border-2 border-olive bg-white text-mint-ink' : 'bg-mute text-sub',
        )}
      >
        {mark}
      </i>
      <div>
        <b className={cx('block text-[15px]', !state && 'font-semibold text-sub')}>{t}</b>
        {v && <span className="text-sm leading-normal text-sub">{v}</span>}
      </div>
    </div>
  )
}

export function Pend({ children }: { children: ReactNode }) {
  return <span className="font-medium text-pend">{children}</span>
}

export function Frame({ top, children, foot }: { top: ReactNode; children: ReactNode; foot: ReactNode }) {
  return (
    <>
      {top}
      <main className="flex min-h-0 flex-1 animate-fade gap-7 px-9 py-6">{children}</main>
      {foot}
    </>
  )
}

/** 답변 카드 아래 줄: 힌트 · 모르겠어요 | 오른쪽 버튼 */
export function AnsBar({ onHint, onUnknown, right }: { onHint?: () => void; onUnknown?: () => void; right: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-t border-line pt-3.5">
      <div className="flex gap-2">
        <button className={ghost()} onClick={onHint}>
          힌트
        </button>
        <button className={ghost()} onClick={onUnknown}>
          모르겠어요
        </button>
      </div>
      {right}
    </div>
  )
}
