import { useState } from 'react'
import {
  CRITERIA,
  CRITERIA_DESC,
  FEATURES_START,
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
  FX,
  FX_NUM,
  Foot,
  Frame,
  HINT,
  KV,
  MAIN_COL,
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

// 09 S3 아이디어 발산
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
          prev="S2 문제 정의"
          onPrev={() => set({ screen: 's2', s2Step: 'wrap' })}
          center="S3 아이디어 발산 · 질문 2"
          next="S4 비교·평가"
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
          아이디어 후보 <span className="text-g">{s.ideas.length}</span>
        </b>
        <div className="grid grid-cols-3 gap-3">
          {s.ideas.map((c) => {
            const isNew = c.tag === '방금 추가'
            return (
              <div
                key={c.title}
                className={cx(CARD, 'flex flex-col gap-1.5 border-2 px-[18px] py-4', isNew ? 'animate-fade border-g' : 'border-transparent')}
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
              <span className={lab()}>S2에서 정한 질문 (HMW)</span>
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
  const pick = () => {
    const totals = names.map((_, j) => total(s.scores, j))
    let best = 1
    totals.forEach((t, j) => {
      if (t > totals[best]) best = j
    })
    set({ screen: 's5', reached: Math.max(s.reached, 3) })
    toast(`‘${s.ideas[best].title}’을(를) 골랐어요`)
  }

  return (
    <Frame
      top={<TopSteps cur={2} />}
      foot={
        <Foot
          prev="S3 아이디어 발산"
          onPrev={() => set({ screen: 's3' })}
          center={`S4 비교·평가 · 후보 ${names.length}개`}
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
          <h1 className={q()}>기준마다 직접 점수를 매겨 보세요</h1>
          <span className="text-sm text-sub">0 · 0.5 · 1점</span>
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
                  <th
                    scope="row"
                    className="cursor-pointer"
                    onClick={() => {
                      setFocus(c)
                      setTab(0)
                    }}
                  >
                    {c} {rv && <Tag tone="lemon">재검토</Tag>}
                  </th>
                  {names.map((n, j) => (
                    <td key={n}>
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
                                on ? 'bg-g font-bold text-white' : 'bg-transparent text-sub hover:bg-[#E3E8E5]',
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
                <td key={n}>{total(s.scores, j).toFixed(1)} / 5</td>
              ))}
            </tr>
          </tfoot>
        </table>
      </section>
      <Side items={['토리의 질문', '점수 기준']} value={tab} onChange={setTab}>
        {tab === 0 ? (
          <div className="flex flex-col gap-3.5 px-1 py-2">
            <Say c="TO">
              <b className="mb-1 block text-[13px] text-mint-ink">{focus} · 확인 질문</b>
              {TORI_Q[focus]}
            </Say>
            <span className="text-sm leading-[1.55] text-sub">점수는 내가 매겨요. 토리는 기준마다 놓친 점만 질문해요.</span>
          </div>
        ) : (
          <>
            {CRITERIA.map((c) => (
              <KV key={c} k={c}>
                <span className="text-[15px] font-medium">{CRITERIA_DESC[c]}</span>
              </KV>
            ))}
            <span className="px-1 pt-2.5 text-[13px] leading-normal text-sub">1 = 그렇다 · 0.5 = 조금 · 0 = 아니다</span>
          </>
        )}
      </Side>
    </Frame>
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
  const [f3, setF3] = useState('')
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
          prev="S4 비교·평가"
          onPrev={() => set({ screen: 's4' })}
          center={finished ? 'S5 구체화 · 모두 채움' : `S5 구체화 · 질문 ${idx + 1} / 6`}
          next="S6 기획 카드"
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
            <h1 className={q()}>S5에서 다듬은 내용이에요</h1>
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
                  <div className={cx(FX, 'border-[1.5px] border-dashed border-[#AEB7B2] bg-white')}>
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
              <span className={lab()}>S4에서 고른 아이디어</span>
              <b className="text-lg">동선 기반 추천</b>
              <span className="text-[15px] text-sub">동선에 맞는 장소만 남기기</span>
            </div>
            <KV k="평가 합계">{total(s.scores, 1).toFixed(1)} / 5</KV>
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
