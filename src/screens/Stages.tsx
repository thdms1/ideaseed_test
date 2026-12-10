import { useState } from 'react'
import {
  CRITERIA,
  CRITERIA_DESC,
  CRITERIA_GUIDE,
  FEATURES_START,
  FEATURE_3,
  MODAL,
  HMW_FULL,
  IDEA_NEW,
  S2_SUMMARY,
  S3_Q,
  S5_ITEMS,
  TORI_Q,
  type Score,
} from '../data'
import { useApp } from '../store'
import {
  ANS,
  ANS_LABEL,
  ANS_TEXT,
  AnsBar,
  CARD,
  CK,
  Char,
  FX,
  FX_NUM,
  Foot,
  Frame,
  HINT,
  KV,
  MAIN_COL,
  SCRIM,
  Say,
  Side,
  TABLE,
  Tag,
  TopSteps,
  btn,
  cx,
  ghost,
  lab,
  q,
} from '../ui'

// 09 S3 아이디어 넓히기
export function S3() {
  const { s, set, toast } = useApp()
  const [tab, setTab] = useState(0)
  const [ans, setAns] = useState(s.ideas.length < 3 ? S3_Q.answer : '')
  const [hint, setHint] = useState(false)
  const hmw = s.s2Sum.hmw === S2_SUMMARY.hmw ? HMW_FULL : s.s2Sum.hmw
  const enough = s.ideas.length >= 3

  const send = () => {
    if (!ans.trim()) return toast('답변을 적어 주세요')
    const has = s.ideas.some((i) => i.title === IDEA_NEW.title)
    const idea = has ? { title: ans.trim().slice(0, 14), desc: ans.trim(), tag: '방금 추가' } : IDEA_NEW
    set({ ideas: [...s.ideas.map((i) => ({ ...i, tag: i.tag === '방금 추가' ? '내 아이디어' : i.tag })), idea] })
    setAns('')
    toast('답변에서 새 후보를 만들었어요')
  }

  return (
    <Frame
      top={<TopSteps cur={1} />}
      foot={
        <Foot
          prev="문제 정의"
          onPrev={() => set({ screen: 's2', s2Step: 'wrap' })}
          center="아이디어 넓히기 · 질문 2"
          next="비교·평가"
          on={enough}
          sub={enough ? undefined : '후보 3개부터 다음으로 가요'}
          onNext={() => set({ screen: 's4', reached: Math.max(s.reached, 2) })}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-4')}>
        <Say c="BA">하나만 고르지 말고 여러 갈래로 넓혀 봐요.</Say>
        <div className="flex flex-col gap-2.5">
          <span className={lab(true)}>{S3_Q.label}</span>
          <h1 className={q('text-[25px]')}>{S3_Q.text}</h1>
        </div>
        <div className={cx(CARD, 'flex items-center gap-2.5 py-2.5 pr-2.5 pl-[22px]')}>
          <input
            aria-label="내 답변"
            value={ans}
            placeholder="떠오르는 대로 적어 보세요"
            onChange={(e) => setAns(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            className="h-11 flex-1 border-0 bg-transparent text-[17px] outline-none"
          />
          <button className={ghost()} onClick={() => setHint(!hint)}>
            힌트
          </button>
          <button className={btn('h-12 px-7 text-base')} onClick={send}>
            보내기
          </button>
        </div>
        {hint && <div className={HINT}>힌트 · {S3_Q.hint}</div>}
        <b className="mt-0.5 text-[17px]">
          아이디어 후보 <span className="text-mint-ink">{s.ideas.length}</span>
        </b>
        <div className="grid grid-cols-3 gap-3">
          {s.ideas.map((c) => {
            const isNew = c.tag === '방금 추가'
            return (
              <div
                key={c.title}
                className={cx(CARD, 'flex flex-col gap-1.5 border-2 px-[18px] py-4', isNew ? 'animate-fade border-olive' : 'border-transparent')}
              >
                <span className={lab(isNew)}>{c.tag}</span>
                <b className="text-[17px]">{c.title}</b>
                <span className="text-sm leading-normal text-sub">{c.desc}</span>
              </div>
            )
          })}
        </div>
      </section>
      <Side items={['우리의 질문', '완료 기준']} value={tab} onChange={setTab}>
        {tab === 0 ? (
          <>
            <div className="flex flex-col gap-2 border-b border-hair px-1 pt-2 pb-3.5">
              <span className={lab()}>문제 정의에서 정한 우리의 질문</span>
              <b className="text-lg leading-[1.55]">{hmw}</b>
            </div>
            <KV k="누가">{s.scene.who}</KV>
            <KV k="어려움">{s.scene.pain}</KV>
          </>
        ) : (
          <>
            <CK state={enough ? 'ok' : 'now'} t="후보 3개 이상" v={`지금 ${s.ideas.length}개`} />
            <CK state="ok" t="서로 다른 관점 2개 이상" v="합치기 · 빼기" />
            <CK state="ok" t="후보마다 한 줄 설명" />
          </>
        )}
      </Side>
    </Frame>
  )
}

// 10 S4 비교·평가 (+ 이전 단계 복귀로 생긴 재검토 표시)
const SC: Score[] = ['0', '0.5', '1']
const total = (scores: Score[][], j: number) => scores.reduce((a, r) => a + (r[j] ? Number(r[j]) : 0), 0)

export function S4() {
  const { s, set, toast } = useApp()
  const [tab, setTab] = useState(0)
  const [focus, setFocus] = useState(s.review?.criterion ?? '차별성')
  const names = s.ideas.slice(0, 3).map((i) => (i.title === '조건 한 장 비교표' ? '조건 비교표' : i.title))
  const setScore = (r: number, j: number, v: Score) => {
    const next = s.scores.map((row) => [...row])
    next[r][j] = next[r][j] === v ? '' : v
    set({ scores: next })
    setFocus(CRITERIA[r])
  }
  const [guide, setGuide] = useState<string | null>(null)
  const totals = names.map((_, j) => total(s.scores, j))
  let best = 1
  totals.forEach((t, j) => {
    if (t > totals[best]) best = j
  })
  const pick = () => {
    if (!s.pickWhy.trim()) return toast('고른 이유를 한 줄 적어 주세요')
    set({ screen: 's5', reached: Math.max(s.reached, 3) })
    toast(`‘${s.ideas[best].title}’을(를) 골랐어요`)
  }

  return (
    <Frame
      top={<TopSteps cur={2} />}
      foot={
        <Foot
          prev="아이디어 넓히기"
          onPrev={() => set({ screen: 's3' })}
          center={`비교·평가 · 후보 ${names.length}개`}
          next="후보 선정하기"
          onNext={pick}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-3.5')}>
        {s.review && (
          <div className="flex animate-fade items-center justify-between gap-3 rounded-2xl bg-lemon px-4 py-3">
            <span className="text-[15px] leading-normal text-lemon-deep">
              <b>재검토 필요</b> · {s.review.reason}, {s.review.criterion} 점수를 다시 확인해 주세요.
            </span>
            <button className={cx(ghost('h-[38px] px-[18px] text-sm'), 'shrink-0')} onClick={() => set({ review: null })}>
              확인했어요
            </button>
          </div>
        )}
        <div className="flex items-end justify-between">
          <h1 className={q('text-[25px]')}>기준마다 직접 점수를 매겨 보세요</h1>
          <span className="text-sm text-sub">0 · 0.5 · 1점</span>
        </div>
        <div className="-mt-1 flex items-center gap-2.5 rounded-2xl bg-gs px-3.5 py-2">
          <Char c="TO" k={0.1} />
          <span className="text-[15px] font-semibold text-mint-ink">기준이 궁금하다면 클릭해보세요! 토리가 쉽게 알려줄 거예요.</span>
        </div>
        <table className={TABLE}>
          <thead>
            <tr>
              <th scope="col" className="w-[28%]">
                평가 기준
              </th>
              {names.map((n) => (
                <th scope="col" key={n}>
                  {n}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CRITERIA.map((c, r) => {
              const rv = s.review?.criterion === c
              return (
                <tr key={c} className={rv ? 'bg-lemon-s' : undefined}>
                  <th scope="row" className="py-2!">
                    <button
                      className="inline-flex items-center gap-1.5 rounded-lg border-0 bg-transparent px-1.5 py-1 text-[15px] font-bold text-ink hover:bg-gs"
                      onClick={() => {
                        setFocus(c)
                        setTab(0)
                        setGuide(c)
                      }}
                    >
                      {c}
                      <i className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gs text-[11px] font-extrabold text-mint-ink not-italic">
                        ?
                      </i>
                    </button>{' '}
                    {rv && <Tag tone="lemon">재검토</Tag>}
                  </th>
                  {names.map((n, j) => (
                    <td key={n} className="py-2!">
                      <div role="radiogroup" aria-label={`${c} · ${n}`} className="inline-flex gap-0.5 rounded-full bg-mute p-[3px]">
                        {SC.map((v) => {
                          const on = s.scores[r][j] === v
                          return (
                            <button
                              key={v}
                              role="radio"
                              aria-checked={on}
                              onClick={() => setScore(r, j, v)}
                              className={cx(
                                'flex h-8 w-11 items-center justify-center rounded-full border-0 text-sm',
                                on ? 'bg-g font-bold text-white' : 'bg-transparent text-sub hover:bg-[#E9ECE3]',
                              )}
                            >
                              {v}
                            </button>
                          )
                        })}
                      </div>
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">합계</th>
              {names.map((n, j) => (
                <td key={n} className={cx('py-2.5!', j === best && 'text-mint-ink')}>
                  {totals[j].toFixed(1)} / 5 {j === best && <Tag tone="mint">최고점</Tag>}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
        <div className={cx(CARD, 'flex items-center gap-4 px-5 py-3.5')}>
          <div className="flex shrink-0 flex-col gap-0.5">
            <span className={lab(true)}>내가 고른 아이디어</span>
            <b className="text-[17px]">{s.ideas[best].title}</b>
          </div>
          <label className="flex flex-1 flex-col gap-1 border-l border-line pl-4 text-[13px] font-semibold text-sub">
            고른 이유 · 직접 고칠 수 있어요
            <input
              value={s.pickWhy}
              onChange={(e) => set({ pickWhy: e.target.value })}
              className="h-7 border-0 bg-transparent p-0 text-[15px] font-medium text-ink outline-none"
            />
          </label>
        </div>
      </section>
      <Side items={['토리의 질문', '점수 기준']} value={tab} onChange={setTab}>
        {tab === 0 ? (
          <div className="flex flex-col gap-3.5 px-1 py-2">
            <Say c="TO">
              <b className="mb-1 block text-[13px] text-mint-ink">{focus} · 확인 질문</b>
              {TORI_Q[focus]}
            </Say>
            <span className="text-sm leading-[1.55] text-sub">점수도 선택도 내가 해요. 토리는 기준마다 놓친 점만 질문해요.</span>
          </div>
        ) : (
          <>
            {CRITERIA.map((c) => (
              <KV key={c} k={c} onClick={() => setGuide(c)}>
                <span className="text-[15px] font-medium">{CRITERIA_DESC[c]}</span>
              </KV>
            ))}
            <span className="px-1 pt-2.5 text-[13px] leading-normal text-sub">1 = 그렇다 · 0.5 = 조금 · 0 = 아니다</span>
          </>
        )}
      </Side>
      {guide && <GuideModal c={guide} onClose={() => setGuide(null)} />}
    </Frame>
  )
}

/** 평가 기준 안내: 토리가 쉬운 말로 설명하고, 닫으면 같은 평가 화면으로 돌아와요 */
function GuideModal({ c, onClose }: { c: string; onClose: () => void }) {
  const g = CRITERIA_GUIDE[c]
  return (
    <div className={SCRIM} onClick={onClose} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-t"
        onClick={(e) => e.stopPropagation()}
        className={cx(CARD, 'flex w-[560px] animate-fade flex-col gap-4 px-8 py-7')}
      >
        <div className="flex items-end gap-4">
          <Char c="TO" k={MODAL} />
          <div className="flex flex-col gap-1.5 pb-1">
            <Tag tone="mint" className="self-start">
              토리의 기준 설명
            </Tag>
            <h2 id="guide-t" className="m-0 text-[23px] font-extrabold tracking-[-0.4px]">
              ‘{c}’이(가) 뭐예요?
            </h2>
          </div>
        </div>
        <div className="rounded-[18px_18px_18px_6px] bg-gs px-[18px] py-4 text-base leading-[1.65]">
          {g.easy}
          <br />
          스스로 이렇게 물어보세요. <b>{g.ask}</b>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl bg-bg px-4 py-3">
          <span className="text-[13px] font-bold text-sub">예를 들면</span>
          <span className="text-[15px] leading-normal">{g.ex}</span>
        </div>
        <span className="text-[13px] text-sub">1점 = 그렇다 · 0.5점 = 조금 그렇다 · 0점 = 아니다</span>
        <div className="flex justify-end">
          <button autoFocus className={btn()} onClick={onClose}>
            알겠어요, 평가로 돌아가기
          </button>
        </div>
      </div>
    </div>
  )
}

// 11 S5 구체화
export function S5() {
  const { s, set, toast } = useApp()
  const [tab, setTab] = useState(1)
  const [hint, setHint] = useState(false)
  const idx = s.s5Idx
  const item = S5_ITEMS[idx]
  const [ans, setAns] = useState(item?.answer ?? '')
  const [f3, setF3] = useState(FEATURE_3)
  const finished = idx >= S5_ITEMS.length
  const doneCount = Math.min(idx, S5_ITEMS.length)

  const advance = (value: string) => {
    const nextIdx = idx + 1
    set({ s5Answers: { ...s.s5Answers, [item.key]: value }, s5Idx: nextIdx })
    setAns(S5_ITEMS[nextIdx]?.answer ?? '')
    setHint(false)
  }
  const send = () => {
    if (item.key === 'features') {
      if (!f3.trim()) return toast('세 번째 기능을 적어 주세요')
      set({ features: [...FEATURES_START, f3.trim()] })
      return advance([...FEATURES_START, f3.trim()].join(' · '))
    }
    if (!ans.trim()) return toast('답변을 적어 주세요')
    advance(ans.trim())
  }
  const unknown = () => {
    advance('')
    toast(`‘${item.label}’은(는) 미확인으로 남겨 뒀어요`)
  }
  const goS6 = () => set({ screen: 's6', reached: 4, card: { ...s.card, next: s.s5Answers.next ?? '' } })

  return (
    <Frame
      top={<TopSteps cur={3} />}
      foot={
        <Foot
          prev="비교·평가"
          onPrev={() => set({ screen: 's4' })}
          center={finished ? '구체화 · 모두 채움' : `구체화 · 질문 ${idx + 1} / 6`}
          next="기획 카드"
          on={finished}
          onNext={goS6}
          sub={`6개 중 ${doneCount}개 완료`}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-4')} key={idx}>
        {finished ? (
          <>
            <Say c="KO">다 채웠어요! 이제 기획 카드 한 장으로 정리해 볼게요.</Say>
            <h1 className={q()}>내가 고른 아이디어를 이렇게 다듬었어요</h1>
            <div className={cx(CARD, 'animate-fade px-[22px] py-1.5')}>
              {S5_ITEMS.map((it) => {
                const v = it.done ?? s.s5Answers[it.key]
                return (
                  <KV key={it.key} k={it.label}>
                    {v ? (
                      v
                    ) : (
                      <>
                        <Tag tone="lemon">미확인</Tag> <span className="font-medium text-pend">비워 뒀어요</span>
                      </>
                    )}
                  </KV>
                )
              })}
            </div>
          </>
        ) : (
          <>
            <Say c="KO">고른 아이디어를 실제로 만들 수 있게 다듬어요.</Say>
            <div className="flex flex-col gap-2.5">
              <span className={lab(true)}>
                질문 {idx + 1} / 6 · {item.label.replace(' 3개', '')}
              </span>
              <h1 className={q()}>{item.q}</h1>
            </div>
            <div className={cx(ANS, 'gap-2.5 py-[18px]')}>
              {item.key === 'features' ? (
                <>
                  <span className="text-sm font-semibold text-sub">내 답변 · 중요한 순서대로</span>
                  {FEATURES_START.map((f, i) => (
                    <div className={cx(FX, 'bg-bg')} key={f}>
                      <i className={FX_NUM}>{i + 1}</i>
                      {f}
                    </div>
                  ))}
                  <div className={cx(FX, 'border-[1.5px] border-dashed border-[#B7BEB3] bg-white')}>
                    <i className={FX_NUM}>3</i>
                    <input
                      aria-label="세 번째 기능"
                      value={f3}
                      onChange={(e) => setF3(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && send()}
                      placeholder="세 번째 기능을 적어 주세요"
                      className="flex-1 border-0 bg-transparent text-[17px] outline-none"
                    />
                  </div>
                </>
              ) : (
                <label className={ANS_LABEL}>
                  내 답변
                  <textarea
                    value={ans}
                    onChange={(e) => setAns(e.target.value)}
                    placeholder="떠오르는 대로 적어 보세요"
                    className={cx(ANS_TEXT, 'h-24')}
                  />
                </label>
              )}
              {hint && (
                <div className={HINT}>
                  힌트 · {item.key === 'features' ? '예: 후보를 한 표로 비교하기' : '정답은 없어요. 지금 떠오르는 가장 작은 것부터 적어 보세요.'}
                </div>
              )}
              <AnsBar
                onHint={() => setHint(!hint)}
                onUnknown={unknown}
                right={
                  <button className={btn()} onClick={send}>
                    답변 보내기
                  </button>
                }
              />
            </div>
          </>
        )}
      </section>
      <Side items={['고른 아이디어', `채울 항목 ${S5_ITEMS.length}`]} value={tab} onChange={setTab}>
        {tab === 0 ? (
          <>
            <div className="flex flex-col gap-1.5 border-b border-hair px-1 pt-2 pb-3.5">
              <span className={lab()}>비교·평가에서 내가 고른 아이디어</span>
              <b className="text-lg">동선 기반 추천</b>
              <span className="text-[15px] text-sub">동선에 맞는 장소만 남기기</span>
            </div>
            <KV k="평가 합계">{total(s.scores, 1).toFixed(1)} / 5</KV>
            <KV k="고른 이유">{s.pickWhy || '—'}</KV>
            <KV k="우리의 질문">{s.s2Sum.hmw}</KV>
          </>
        ) : (
          S5_ITEMS.map((it, i) => {
            const v = it.done ?? s.s5Answers[it.key]
            const st = i < idx ? 'ok' : i === idx ? 'now' : ''
            return <CK key={it.key} state={st} t={it.label} v={i < idx ? v || '미확인' : i === idx ? '지금 답하는 중' : undefined} />
          })
        )}
      </Side>
    </Frame>
  )
}
