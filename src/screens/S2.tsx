import { useState } from 'react'
import { BIG, MODAL, S2_FOLLOW, S2_Q, S2_Q4, STEPS } from '../data'
import { useApp } from '../store'
import {
  ANS,
  ANS_LABEL,
  ANS_TEXT,
  AnsBar,
  BigChar,
  Bubble,
  CARD,
  CK,
  CP,
  Char,
  Foot,
  Frame,
  HINT,
  KV,
  MAIN_COL,
  Pend,
  SCRIM,
  Say,
  Side,
  Status,
  Tag,
  TopSteps,
  btn,
  chip,
  cx,
  ghost,
  lab,
  q,
} from '../ui'

// 05~08 S2 문제 정의: 질문 → 추가 질문(건너뛰기) → S1 복귀 제안 → 마무리
export function S2() {
  const { s } = useApp()
  if (s.s2Step === 'wrap') return <S2Wrap />
  return <S2Ask key={s.s2Step} />
}

function S2Side({ tab, setTab }: { tab: number; setTab: (i: number) => void }) {
  const { s, set } = useApp()
  const answered = s.s2Step !== 'q'
  return (
    <Side items={['지금까지 정리', '완료 기준']} value={tab} onChange={setTab}>
      {tab === 0 ? (
        <>
          <div className="flex items-center justify-between px-1 pt-1 pb-0.5">
            <b className="text-[15px]">정리된 한 장면</b>
            <button className={ghost('h-8 px-3 text-[13px]')} onClick={() => set({ s2Step: 'wrap' })} disabled={!answered}>
              수정
            </button>
          </div>
          <KV k="누가">{s.scene.who}</KV>
          <KV k="상황">{s.scene.situation}</KV>
          <KV k="하려던 일">{s.scene.task}</KV>
          <KV k="어려움">{answered ? s.scene.pain : <Pend>지금 답하는 중</Pend>}</KV>
        </>
      ) : (
        <>
          <CK state={answered ? 'ok' : 'now'} t="한 장면 4요소" v="누가 · 상황 · 하려던 일 · 어려움" />
          <CK
            state={s.cause ? 'ok' : s.s2Step === 'follow' ? 'now' : ''}
            t="원인 가설"
            v={s.cause ? s.cause : s.s2Step === 'follow' ? '지금 추가 질문으로 확인 중' : undefined}
          />
          <CK state="" t="우리의 질문 (HMW)" />
          <span className="px-1 pt-3 text-[13px] leading-normal text-sub">
            추가 질문은 단계마다 최대 2개예요. 건너뛰어도 다음으로 갈 수 있어요.
          </span>
        </>
      )}
    </Side>
  )
}

function S2Ask() {
  const { s, set, go, toast } = useApp()
  const step = s.s2Step
  const [tab, setTab] = useState(step === 'follow' ? 1 : 0)
  const [hint, setHint] = useState(false)
  const [ans, setAns] = useState(step === 'q' ? S2_Q.answer : step === 'follow' ? S2_FOLLOW.answer : S2_Q4.answer)
  const [modal, setModal] = useState(false)
  const done = (step !== 'q' ? 1 : 0) + (s.cause ? 1 : 0)

  const send = () => {
    if (!ans.trim()) return toast('답변을 적어 주세요')
    if (step === 'q') set({ s2Answer: ans, s2Step: 'follow' })
    else if (step === 'follow') {
      set({ cause: ans.trim(), s2Step: 'q4' })
      toast('원인 가설이 정리됐어요')
    } else set({ s2Step: 'wrap' })
  }
  const skip = () => set({ s2Step: 'q4' })

  const qq =
    step === 'q'
      ? { label: S2_Q.label, text: S2_Q.text, hint: S2_Q.hint }
      : step === 'follow'
        ? { label: '', text: S2_FOLLOW.text, hint: S2_FOLLOW.hint }
        : { label: S2_Q4.label, text: S2_Q4.text, hint: '여행 말고 모임 장소, 맛집 고르기도 좋아요.' }

  return (
    <>
      <Frame
        top={<TopSteps cur={0} />}
        foot={
          <Foot
            prev="유형 다시 고르기"
            onPrev={() => go('type')}
            center={step === 'follow' ? '문제 정의 · 추가 질문 1 / 2' : `문제 정의 · ${qq.label.split(' · ')[0]}`}
            next="다음 단계"
            on={false}
            sub={`완료 기준 ${done} / 3`}
          />
        }
      >
        <section className={cx(MAIN_COL, step === 'follow' ? 'gap-[18px]' : 'gap-5')}>
          <Say c="SA">
            {step === 'follow' ? '조금만 더 들어가 볼게요. 건너뛰어도 괜찮아요.' : '최근에 겪은 한 장면으로 떠올려 볼까요?'}
          </Say>
          <div className="flex flex-col gap-2.5">
            {step === 'follow' ? (
              <>
                <Tag tone="lemon" size="h-7 text-[13px]" className="self-start">
                  추가 질문 1 / 2 · 원인 찾기
                </Tag>
                <div className="border-l-[3px] border-bd py-0.5 pl-3.5 text-[15px] leading-normal text-sub">
                  방금 내 답변 · {S2_FOLLOW.quote}
                </div>
              </>
            ) : (
              <span className={lab(true)}>{qq.label}</span>
            )}
            <h1 className={q()}>{qq.text}</h1>
          </div>
          <div className={ANS}>
            <label className={ANS_LABEL}>
              내 답변
              <textarea
                value={ans}
                onChange={(e) => setAns(e.target.value)}
                placeholder="떠오르는 대로 적어 보세요"
                className={cx(ANS_TEXT, step === 'q' ? 'h-24' : 'h-20')}
              />
            </label>
            {hint && <div className={HINT}>힌트 · {qq.hint}</div>}
            <AnsBar
              onHint={() => setHint(!hint)}
              onUnknown={() => (step === 'follow' ? skip() : setModal(true))}
              right={
                step === 'follow' ? (
                  <div className="flex gap-2">
                    <button className={ghost('h-[52px] px-[22px] text-[15px]')} onClick={skip}>
                      건너뛰기
                    </button>
                    <button className={btn()} onClick={send}>
                      답변 보내기
                    </button>
                  </div>
                ) : (
                  <button className={btn()} onClick={send}>
                    답변 보내기
                  </button>
                )
              }
            />
          </div>
        </section>
        <S2Side tab={tab} setTab={setTab} />
      </Frame>
      {modal && <ReturnModal onStay={() => setModal(false)} />}
    </>
  )
}

// 07 S1 복귀 제안: S1은 C형 경로 밖이라 동의하면 경로에 추가 (SD-06[B])
function ReturnModal({ onStay }: { onStay: () => void }) {
  const { set, toast } = useApp()
  return (
    <div className={SCRIM}>
      <div role="dialog" aria-modal="true" aria-labelledby="m1" className={cx(CARD, 'flex w-[600px] animate-fade flex-col gap-[18px] px-8 py-[30px]')}>
        <div className="flex items-center gap-4">
          <Char c="SA" k={MODAL} />
          <div className="flex flex-col gap-1.5">
            <Tag tone="lemon" className="self-start">
              복귀 제안
            </Tag>
            <h2 id="m1" className="m-0 text-[23px] font-extrabold tracking-[-0.4px]">
              한 장면이 잘 안 떠오르면, 관심 탐색에서 겪은 일부터 모아 볼까요?
            </h2>
          </div>
        </div>
        <p className="m-0 text-base leading-[1.65] text-sub">
          최근 장면 질문을 한 번 더 했지만 아직 막연해요. 관심 있는 분야에서 겪은 일을 먼저 모으면 장면을 떠올리기 쉬워요.
        </p>
        <div className="flex flex-col gap-2.5 rounded-2xl bg-bg px-4 py-3.5">
          <span className="text-sm font-bold">관심 탐색은 지금 진행 순서에 없어서, 이동하면 맨 앞에 추가돼요</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={chip('h-[34px] text-sm border-[1.5px] border-dashed border-olive bg-white font-bold text-mint-ink')}>+ 관심 탐색</span>
            {STEPS.map((st) => (
              <span key={st} className="contents">
                <span aria-hidden className="text-dim">
                  ›
                </span>
                <span className={cx(chip(), 'font-bold')}>{st}</span>
              </span>
            ))}
          </div>
          <span className="text-[13px] text-sub">지금까지 적은 답변은 그대로 남아요.</span>
        </div>
        <div className="flex justify-end gap-2.5">
          <button className={ghost('h-[52px] px-[22px] text-[15px]')} onClick={onStay}>
            여기서 계속하기
          </button>
          <button
            className={btn()}
            onClick={() => {
              set({ s1Added: true, s2Step: 'wrap' })
              toast('관심 탐색을 추가했어요 · 시연에서는 문제 정의 마무리로 이어가요')
            }}
          >
            관심 탐색 추가하고 이동
          </button>
        </div>
      </div>
    </div>
  )
}

// 08 S2 마무리: 요약 직접 수정(SD-20[A]) + 부족 항목 보완 / 그래도 진행(SD-06[C])
type EditKey = 'who' | 'scene' | 'before' | 'hmw'
function S2Wrap() {
  const { s, set, toast } = useApp()
  const [editing, setEditing] = useState<EditKey | null>(null)
  const [draft, setDraft] = useState('')
  const val = (k: EditKey) => (k === 'who' ? s.scene.who : s.s2Sum[k])
  const open = (k: EditKey) => {
    setEditing(k)
    setDraft(val(k))
  }
  const save = () => {
    if (!editing) return
    const v = draft.trim()
    if (!v) return toast('내용을 적어 주세요')
    const changed = v !== val(editing)
    if (editing === 'who') set({ scene: { ...s.scene, who: v } })
    else set({ s2Sum: { ...s.s2Sum, [editing]: v } })
    // 이미 지나간 뒤 단계가 있으면 영향받는 항목에 재검토 표시
    if (changed && s.reached >= 2 && (editing === 'who' || editing === 'hmw')) {
      set({
        review:
          editing === 'who'
            ? { reason: `문제 정의에서 타깃을 ‘${v}’(으)로 고쳐서`, criterion: '사용자 필요성' }
            : { reason: '문제 정의에서 우리의 질문을 고쳐서', criterion: '문제 명확성' },
      })
      toast('비교·평가 1곳에 ‘재검토 필요’를 표시했어요')
    } else if (changed) toast('고친 내용으로 다음 질문을 이어가요')
    setEditing(null)
  }
  const ok = !!s.cause || s.s2Proceeded

  const row = (k: EditKey, label: string) =>
    editing === k ? (
      <div key={k} className="my-1 flex flex-col gap-[3px] rounded-[14px] bg-bg px-3.5 py-3">
        <span className="text-[13px] font-bold text-sub">{label} · 고치는 중</span>
        <div className="flex items-center gap-2">
          <input
            aria-label={label}
            value={draft}
            autoFocus
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && save()}
            className="h-11 flex-1 rounded-xl border-[1.5px] border-olive bg-white px-3.5 text-base outline-none"
          />
          <button className={ghost()} onClick={() => setEditing(null)}>
            취소
          </button>
          <button className={btn('h-11 px-[18px] text-[15px]')} onClick={save}>
            저장
          </button>
        </div>
      </div>
    ) : (
      <KV key={k} k={label} onClick={() => open(k)}>
        {val(k)}
      </KV>
    )

  return (
    <Frame
      top={<TopSteps cur={0} />}
      foot={
        <Foot
          prev="질문으로 돌아가기"
          onPrev={() => set({ s2Step: 'q' })}
          center="문제 정의 · 마무리"
          next="아이디어 넓히기"
          on={ok}
          onNext={() => set({ screen: 's3', reached: Math.max(s.reached, 1) })}
          sub={ok ? undefined : '보완하기 또는 그래도 진행을 골라요'}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-4')}>
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1.5">
            <span className={lab(true)}>문제 정의 마무리 · 생각 정리 완료</span>
            <h1 className={q()}>내 답변이 이렇게 정리됐어요</h1>
          </div>
          <span className="text-sm text-sub">틀린 곳은 눌러서 바로 고쳐요</span>
        </div>
        <div className={cx(CARD, 'px-[22px] py-2.5')}>
          {row('who', '누가')}
          {row('scene', '한 장면')}
          {row('before', '기존 방식')}
          <KV k="원인 가설">
            {s.cause ? (
              s.cause
            ) : (
              <>
                <Tag tone="lemon">{s.s2Proceeded ? '미확인' : '부족'}</Tag> <Pend>아직 확인하지 못했어요</Pend>
              </>
            )}
          </KV>
          {row('hmw', '우리의 질문')}
        </div>
        {!s.cause && !s.s2Proceeded && (
          <div className="flex items-center justify-between gap-4 rounded-[20px] bg-lemon px-5 py-4">
            <div className="flex flex-col gap-1">
              <b className="text-base text-lemon-deep">부족한 항목 1개 · 원인 가설</b>
              <span className="text-sm leading-normal text-lemon-deep">그래도 진행하면 ‘미확인’으로 남고, 기획 카드에서 한 번에 다시 알려 줘요.</span>
            </div>
            <div className="flex shrink-0 gap-2">
              <button className={ghost('h-12 px-[18px] text-[15px]')} onClick={() => set({ s2Step: 'follow' })}>
                보완하기
              </button>
              <button
                className={btn('h-12 px-7 text-base bg-ink!')}
                onClick={() => {
                  set({ s2Proceeded: true })
                  toast('원인 가설은 ‘미확인’으로 남겨 뒀어요')
                }}
              >
                그래도 진행
              </button>
            </div>
          </div>
        )}
      </section>
      <aside className={cx(CP, 'w-80')}>
        <div className="flex items-center justify-between">
          <span className={lab()}>문제 정의 · 마무리</span>
          <Status>{ok ? '다음 단계 준비 완료' : '정리 확인 중'}</Status>
        </div>
        <Bubble>잘 정리됐어요! 고칠 곳이 있으면 지금 고쳐 주세요. 다음 단계 질문은 고친 내용으로 이어가요.</Bubble>
        <BigChar c="SA" k={BIG} />
        <b className="text-xl font-extrabold">새싹이</b>
      </aside>
    </Frame>
  )
}
