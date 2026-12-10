import { useState, type ReactNode } from 'react'
import {
  COMMIT_NAME,
  COMMIT_WHY,
  DEVELOP_AFTER,
  DEVELOP_GOAL,
  DEVELOP_PRE,
  DEVELOP_Q,
  DIFF_KEYS,
  FIELD_LABEL,
  MAJOR_KEYS,
  type Card,
  type FieldKey,
} from '../data'
import { dateOf, nextVersion, useApp, type State } from '../store'
import {
  ANS,
  ANS_LABEL,
  ANS_TEXT,
  AnsBar,
  CARD,
  FIELD,
  Foot,
  Frame,
  HINT,
  KV,
  MAIN_COL,
  SCRIM,
  SIDE,
  Say,
  TABLE,
  Tabs,
  Tag,
  TopIdea,
  btn,
  chip,
  cx,
  dot,
  ghost,
  lab,
  pill,
  q,
} from '../ui'

const CRUMB = '내 아이디어 › 동선 맞춤 여행 장소 추천 › '
const headOf = (s: State) => s.versions[s.head]
const changedKeys = (a: Card, b: Card) => DIFF_KEYS.filter((k) => a[k] !== b[k])
const workOf = (s: State): Card => s.work ?? { ...headOf(s).card, ...DEVELOP_PRE }

function WorkTag({ base }: { base: string }) {
  return (
    <Tag tone="lemon" size="h-[30px] text-[13px]">
      작업 사본 · {base} 기준 · 아직 저장 전
    </Tag>
  )
}

function VersionPill({ v }: { v: string }) {
  return (
    <span className={pill()}>
      <span className={dot()} />
      현재 {v}
    </span>
  )
}

// 14 아이디어 발전 (작업 사본)
export function Develop() {
  const { s, set, toast } = useApp()
  const [ans, setAns] = useState(s.developAnswered ? '' : DEVELOP_Q.answer)
  const [hint, setHint] = useState(false)
  const head = headOf(s)
  const work = workOf(s)
  const changed = changedKeys(head.card, work)
  const shown: FieldKey[] = ['target', 'solution', ...changed.filter((k) => k !== 'target' && k !== 'solution')]

  const send = () => {
    if (!ans.trim()) return toast('답변을 적어 주세요')
    set({ work: { ...work, ...DEVELOP_AFTER }, developAnswered: true })
    toast('답변을 카드에 반영했어요')
  }

  return (
    <Frame
      top={<TopIdea crumb={CRUMB + '발전하기'} right={<WorkTag base={head.v} />} />}
      foot={
        <Foot
          prev="카드로 돌아가기"
          onPrev={() => set({ screen: 's6', work })}
          center={`바뀐 항목 ${changed.length}개 · 저장 전에는 버전이 생기지 않아요`}
          next="버전 저장"
          on={changed.length > 0}
          onNext={() => set({ screen: 'commit', work })}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-[18px]')}>
        <div className="flex items-center gap-2">
          <span className={lab()}>발전 목적</span>
          <span className={cx(chip(), 'font-bold')}>{DEVELOP_GOAL}</span>
        </div>
        <Say c="HO">
          {s.developAnswered ? '오른쪽 카드에 반영했어요. 마음에 들면 버전으로 저장해요.' : '답하면 바뀔 곳을 오른쪽 카드에 바로 보여 줄게요.'}
        </Say>
        <div className="flex flex-col gap-2.5">
          <span className={lab(true)}>{DEVELOP_Q.label}</span>
          <h1 className={q()}>{DEVELOP_Q.text}</h1>
        </div>
        <div className={ANS}>
          <label className={ANS_LABEL}>
            내 답변
            <textarea
              value={s.developAnswered ? DEVELOP_Q.answer : ans}
              readOnly={s.developAnswered}
              onChange={(e) => setAns(e.target.value)}
              className={cx(ANS_TEXT, 'h-[72px]')}
            />
          </label>
          {hint && <div className={HINT}>힌트 · {DEVELOP_Q.hint}</div>}
          <AnsBar
            onHint={() => setHint(!hint)}
            onUnknown={() => toast('괜찮아요. 지금까지 바뀐 내용만 저장해도 돼요')}
            right={
              <button className={btn()} onClick={send} disabled={s.developAnswered}>
                {s.developAnswered ? '반영됨' : '답변 보내기'}
              </button>
            }
          />
        </div>
      </section>
      <aside className={cx(SIDE, 'w-[380px] gap-3.5 p-4')}>
        <div className="flex items-center justify-between p-1">
          <b className="text-base">작업 사본 카드</b>
          <span className="text-[13px] text-sub">16개 중 {changed.length}개 바뀜</span>
        </div>
        <div>
          {shown.map((k) =>
            changed.includes(k) ? (
              <div key={k} className="my-[3px] flex animate-fade flex-col gap-[3px] rounded-xl bg-gs px-3 py-2.5">
                <span className="flex justify-between text-[13px] font-bold text-sub">
                  {FIELD_LABEL[k]}
                  <Tag tone="mint" size="h-[22px] text-xs">
                    {head.card[k] ? '바뀜' : '추가'}
                  </Tag>
                </span>
                <b className="text-base leading-normal font-semibold">{work[k]}</b>
                {head.card[k] && <s className="text-[13px] text-strike">{head.card[k]}</s>}
              </div>
            ) : (
              <KV key={k} k={FIELD_LABEL[k]}>
                {work[k]}
              </KV>
            ),
          )}
        </div>
      </aside>
    </Frame>
  )
}

const MOD = <Tag tone="lemon">수정</Tag>
const ADD = <Tag tone="mint">추가</Tag>
const DEL = <Tag tone="red">삭제</Tag>
const tagOf = (o: string, n: string) => (!o ? ADD : !n ? DEL : MOD)

/** ' · '로 나뉜 목록이면 바뀐 조각만 강조 */
function tokenDiff(o: string, n: string) {
  const ot = o.split(' · ')
  const nt = n.split(' · ')
  if (ot.length < 2 || nt.length < 2) return null
  const join = (parts: ReactNode[]) => parts.flatMap((p, i) => (i ? [' · ', p] : [p]))
  return {
    old: join(
      ot.map((t, i) =>
        nt.includes(t) ? (
          t
        ) : (
          <span key={i} className="rounded bg-red-s px-1 py-px text-red-ink line-through">
            {t}
          </span>
        ),
      ),
    ),
    neu: join(
      nt.map((t, i) =>
        ot.includes(t) ? (
          t
        ) : (
          <span key={i} className="rounded bg-gs px-1 py-px font-bold text-mint-ink">
            {t}
          </span>
        ),
      ),
    ),
  }
}

// 15 버전 저장 (Commit)
export function Commit() {
  const { s, set, toast } = useApp()
  const head = headOf(s)
  const work = workOf(s)
  const changed = changedKeys(head.card, work)
  const last = s.versions[s.versions.length - 1].v
  const isMajor = changed.some((k) => MAJOR_KEYS.includes(k))
  const minorV = nextVersion(last, false)
  const majorV = nextVersion(last, true)
  const first = s.versions.length === 1
  const [major, setMajor] = useState(isMajor)
  const [name, setName] = useState(first ? COMMIT_NAME : '')
  const [why, setWhy] = useState(first ? COMMIT_WHY : '')
  const v = major ? majorV : minorV

  const save = () => {
    const auto = `${changed.map((k) => FIELD_LABEL[k]).join(' · ')} 변경 (AI 요약)`
    const nv = { v, name: name.trim() || '이름 없는 버전', why: why.trim() || auto, date: dateOf(s.versions.length), card: work }
    set({
      versions: [...s.versions, nv],
      head: s.versions.length,
      work: null,
      developAnswered: false,
      compare: [s.head, s.versions.length],
      screen: 'history',
    })
    toast(`${v}로 저장했어요`)
  }

  const opt = (isM: boolean, ver: string, t: string, d: string) => {
    const on = major === isM
    return (
      <label
        className={cx(
          'flex flex-1 cursor-pointer flex-col gap-1 rounded-2xl border-2 px-4 py-3.5',
          on ? 'border-olive bg-gs2' : 'border-line bg-white',
        )}
      >
        <input type="radio" name="ver" checked={on} onChange={() => setMajor(isM)} className="sr-only" />
        <span className="flex items-center justify-between">
          <b className="font-outfit text-[22px]">{ver}</b>
          {isM === isMajor && <Tag tone="mint">추천</Tag>}
        </span>
        <b className="text-sm">{t}</b>
        <span className="text-[13px] leading-[1.45] text-sub">{d}</span>
      </label>
    )
  }

  return (
    <Frame
      top={<TopIdea crumb={CRUMB + '버전 저장'} right={<WorkTag base={head.v} />} />}
      foot={
        <Foot
          prev="계속 다듬기"
          onPrev={() => set({ screen: 'develop' })}
          center={`변경 ${changed.length}개 · ${head.v} → ${v}`}
          next={`${v}로 저장`}
          onNext={save}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-3.5')}>
        <div className="flex flex-col gap-1.5">
          <span className={lab(true)}>버전 저장 · Commit</span>
          <h1 className={q()}>{head.v}에서 이렇게 바뀌어요</h1>
        </div>
        <div className={cx(CARD, 'px-[22px] py-1.5')}>
          {changed.map((k) => {
            const o = head.card[k]
            const n = work[k]
            const td = tokenDiff(o, n)
            return (
              <div key={k} className="grid grid-cols-[110px_60px_1fr] items-baseline gap-3 border-b border-hair px-1 py-3.5 last:border-b-0">
                <b className="text-[15px]">{FIELD_LABEL[k]}</b>
                {tagOf(o, n)}
                <div className="flex flex-col gap-[3px]">
                  {o && <s className="text-sm text-strike">{o}</s>}
                  <span className="text-base leading-normal">{td ? td.neu : n || '비어 있음'}</span>
                </div>
              </div>
            )
          })}
        </div>
        <span className="px-1 text-sm text-sub">저장해도 {head.v}은 그대로 남아요. 언제든 비교하고 되돌릴 수 있어요.</span>
      </section>
      <aside className={cx(SIDE, 'w-[420px] gap-4 p-[22px]')}>
        <div className="flex flex-col gap-2">
          <span className={lab()}>버전 번호</span>
          <div className="flex gap-2.5">
            {opt(false, minorV, '작은 수정', '문제 · 타깃 · 핵심 해결책은 그대로예요')}
            {opt(true, majorV, '방향 전환', '문제나 타깃이 바뀌었을 때')}
          </div>
        </div>
        <label className="flex flex-col gap-2">
          <span className={lab()}>버전 이름 (선택)</span>
          <input className={FIELD} value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 저장 장소 불러오기 결합" />
        </label>
        <label className="flex flex-col gap-2">
          <span className={lab()}>바꾼 이유 (선택)</span>
          <textarea
            className="h-[84px] resize-none rounded-xl border border-bd px-3.5 py-3 text-base leading-normal outline-none focus:border-olive"
            value={why}
            onChange={(e) => setWhy(e.target.value)}
          />
          <span className="text-[13px] text-sub">비워 두면 AI 변경 요약이 이유로 저장돼요.</span>
        </label>
      </aside>
    </Frame>
  )
}

/** 복원: 지우지 않고 그 내용을 새 버전으로 올림 */
function useRestore() {
  const { s, set, toast } = useApp()
  return (i: number) => {
    const src = s.versions[i]
    const v = nextVersion(s.versions[s.versions.length - 1].v, false)
    set({
      versions: [...s.versions, { v, name: `${src.v}으로 복원`, why: `${src.v} 내용으로 되돌림`, date: dateOf(s.versions.length), card: src.card }],
      head: s.versions.length,
      work: null,
      developAnswered: false,
      screen: 'history',
    })
    toast(`${src.v} 내용을 ${v}로 저장했어요`)
  }
}

// 16 버전 이력 (깃 형식 타임라인)
export function History() {
  const { s, set, toast } = useApp()
  const restore = useRestore()
  const [view, setView] = useState<number | null>(null)
  const cur = headOf(s)
  const toggle = (i: number) => {
    const has = s.compare.includes(i)
    set({ compare: has ? s.compare.filter((x) => x !== i) : [...s.compare, i].slice(-2) })
  }
  const sel = [...s.compare].sort((a, b) => a - b)
  const list = s.versions.map((v, i) => ({ ...v, i })).reverse()

  return (
    <Frame
      top={<TopIdea crumb={CRUMB + '버전'} right={<VersionPill v={cur.v} />} />}
      foot={
        <Foot
          prev="카드 보기"
          onPrev={() => set({ screen: 's6' })}
          center={`버전 ${s.versions.length}개`}
          next="아이디어 발전시키기"
          onNext={() => set({ screen: 'develop', work: null, developAnswered: false })}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-4')}>
        <div className="flex items-center justify-between">
          <h1 className={q()}>버전 기록</h1>
          <Tabs
            items={['이력', '비교']}
            value={0}
            onChange={(i) => i === 1 && (sel.length === 2 ? set({ screen: 'diff' }) : toast('비교할 버전 2개를 골라 주세요'))}
            className="w-60"
          />
        </div>
        <div className={cx(CARD, 'py-1.5 pr-[22px] pl-3.5')}>
          {list.map((v, n) => {
            const isCur = v.i === s.head
            const last = n === list.length - 1
            return (
              <div key={v.v} className="flex gap-3.5">
                <div className="flex w-10 shrink-0 flex-col items-center self-stretch">
                  <span
                    className={cx(
                      'mt-5 h-[18px] w-[18px] shrink-0 rounded-full',
                      isCur ? 'bg-g shadow-[0_0_0_5px_#E4EFDF]' : 'border-[3px] border-olive bg-white',
                    )}
                  />
                  {!last && <span className="mt-0.5 w-[3px] flex-1 bg-g-line" />}
                </div>
                <div className={cx('flex flex-1 items-center gap-4 py-3.5', !last && 'border-b border-hair')}>
                  <input
                    type="checkbox"
                    aria-label={`${v.v} 비교에 선택`}
                    checked={s.compare.includes(v.i)}
                    onChange={() => toggle(v.i)}
                    className="h-5 w-5 cursor-pointer accent-olive"
                  />
                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-center gap-2.5">
                      <b className="font-outfit text-xl">{v.v}</b>
                      <b className="text-base">{v.name}</b>
                      {isCur && <Tag tone="mint">현재</Tag>}
                      <span className="ml-auto text-[13px] text-sub">{v.date}</span>
                    </div>
                    <span className="text-[15px] text-sub">{v.why}</span>
                  </div>
                  <div className="flex gap-1.5">
                    <button className={ghost('h-[38px] px-[18px] text-sm')} onClick={() => setView(v.i)}>
                      보기
                    </button>
                    {!isCur && (
                      <button className={ghost('h-[38px] px-[18px] text-sm')} onClick={() => restore(v.i)}>
                        복원
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <span className="px-1 text-sm text-sub">기록은 한 줄로만 쌓여요. 복원해도 지우지 않고, 복원한 내용이 새 버전으로 올라가요.</span>
      </section>
      <aside className={cx(SIDE, 'w-80 gap-[18px] p-[22px]')}>
        <Say c="HO">두 버전을 골라 무엇이 바뀌었는지 비교해 보세요.</Say>
        <div className="flex flex-col gap-2.5 rounded-2xl bg-bg px-4 py-3.5">
          <span className={lab()}>비교할 버전</span>
          <div className="flex items-center gap-2 font-outfit text-xl font-bold">
            {sel[0] !== undefined ? s.versions[sel[0]].v : '–'}
            <span className="text-base text-dim">↔</span>
            {sel[1] !== undefined ? s.versions[sel[1]].v : '–'}
          </div>
          <button className={btn('h-[46px] px-7 text-base')} disabled={sel.length !== 2} onClick={() => set({ screen: 'diff' })}>
            선택한 2개 비교
          </button>
        </div>
      </aside>
      {view !== null && <CardModal i={view} onClose={() => setView(null)} />}
    </Frame>
  )
}

function CardModal({ i, onClose }: { i: number; onClose: () => void }) {
  const { s } = useApp()
  const v = s.versions[i]
  return (
    <div className={SCRIM} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={cx(CARD, 'flex max-h-[640px] w-[640px] animate-fade flex-col gap-2.5 px-[30px] py-[26px]')}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <b className="font-outfit text-[22px]">{v.v}</b>
            <b className="text-[17px]">{v.name}</b>
          </div>
          <button className={ghost('h-[38px] px-[18px] text-[15px]')} onClick={onClose}>
            닫기
          </button>
        </div>
        <div className="overflow-auto">
          {DIFF_KEYS.map((k) => (
            <KV key={k} k={FIELD_LABEL[k]}>
              {v.card[k] || <span className="font-medium text-pend">비어 있음</span>}
            </KV>
          ))}
        </div>
      </div>
    </div>
  )
}

// 17 버전 비교 (Diff) · AI 변경 요약 · 복원
export function Diff() {
  const { s, set } = useApp()
  const restore = useRestore()
  const [ai, bi] = [...s.compare].sort((x, y) => x - y)
  const a = s.versions[ai]
  const b = s.versions[bi]
  const changed = changedKeys(a.card, b.card)
  const target = bi === s.head ? ai : bi
  const tv = s.versions[target]
  const nextV = nextVersion(s.versions[s.versions.length - 1].v, false)
  const labels = changed.map((k) => FIELD_LABEL[k])
  const summary =
    changed.includes('features') && b.card.features.includes('저장 장소') && !a.card.features.includes('저장 장소')
      ? '저장 장소 불러오기를 합쳐 ‘이미 모아 둔 곳까지 비교’로 범위를 넓혔어요. 핵심 기능이 바뀌어 차별점도 함께 고쳐졌어요.'
      : changed.length
        ? `${labels.join(', ')} 항목이 바뀌었어요.`
        : '두 버전의 내용이 같아요.'

  return (
    <Frame
      top={<TopIdea crumb={CRUMB + '버전'} right={<VersionPill v={headOf(s).v} />} />}
      foot={
        <Foot
          prev="이력으로"
          onPrev={() => set({ screen: 'history' })}
          center={`${a.v} ↔ ${b.v} · ${changed.length}개 변경`}
          next="아이디어 발전시키기"
          onNext={() => set({ screen: 'develop', work: null, developAnswered: false })}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-4')}>
        <div className="flex items-center justify-between">
          <h1 className={q()}>
            {a.v} → {b.v}, 무엇이 바뀌었나요?
          </h1>
          <Tabs items={['이력', '비교']} value={1} onChange={(i) => i === 0 && set({ screen: 'history' })} className="w-60" />
        </div>
        <div className="flex items-center gap-2 text-sm text-sub">
          {ADD}
          {DEL}
          {MOD}
          <span className="ml-1.5">16개 항목 중 {changed.length}개 변경</span>
        </div>
        <table className={TABLE}>
          <thead>
            <tr>
              <th scope="col" className="w-[18%]">
                항목
              </th>
              <th scope="col" className="w-[10%]">
                변경
              </th>
              <th scope="col" className="w-[36%]">
                {a.v}
              </th>
              <th scope="col" className="w-[36%]">
                {b.v}
              </th>
            </tr>
          </thead>
          <tbody>
            {changed.map((k) => {
              const o = a.card[k]
              const n = b.card[k]
              const td = tokenDiff(o, n)
              return (
                <tr key={k}>
                  <th scope="row">{FIELD_LABEL[k]}</th>
                  <td>{tagOf(o, n)}</td>
                  <td className={o ? undefined : 'text-strike'}>{td ? td.old : o ? <s className="text-strike">{o}</s> : '비어 있음'}</td>
                  <td className={n ? 'bg-gs2' : 'bg-[#F6E7E3] text-strike'}>{td ? td.neu : n || '비어 있음'}</td>
                </tr>
              )
            })}
            {!changed.length && (
              <tr>
                <td colSpan={4} className="text-sub">
                  바뀐 항목이 없어요.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <span className="px-1 text-[15px]">
          <b>바꾼 이유</b> · {b.why}
        </span>
      </section>
      <aside className={cx(SIDE, 'w-80 gap-4 p-[22px]')}>
        <Say c="HO">
          <b className="mb-1 block text-[13px] text-mint-ink">AI 변경 요약</b>
          {summary}
        </Say>
        <div className="flex flex-col gap-2 rounded-2xl bg-bg px-4 py-3.5">
          <span className={lab()}>이 버전으로 되돌리기</span>
          <span className="text-sm leading-normal text-sub">
            {tv.v} 내용을 새 버전 {nextV}으로 저장해요. 지금 기록은 지워지지 않아요.
          </span>
          <button className={ghost()} onClick={() => restore(target)}>
            {tv.v} 복원하기
          </button>
        </div>
      </aside>
    </Frame>
  )
}
