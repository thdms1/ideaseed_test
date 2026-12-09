import { useEffect } from 'react'
import { CHARS, STEPS, type CharKey } from '../data'
import { useApp } from '../store'
import { CARD, CP, Char, GS, LOGO, Status, TOP, btn, chip, cx, dot, ghost, lab, pill, q } from '../ui'

// 01 스플래시
export function Splash() {
  const { go } = useApp()
  useEffect(() => {
    const t = setTimeout(() => go('onboarding'), 2400)
    return () => clearTimeout(t)
  }, [])
  const row: [CharKey, number][] = [
    ['SS', 0],
    ['SA', -14],
    ['BA', -26],
    ['TO', -34],
    ['KO', -40],
    ['HO', -44],
  ]
  return (
    <div onClick={() => go('onboarding')} className="relative flex flex-1 cursor-pointer flex-col items-center bg-[#EAF6EF]">
      <div className="relative z-[1] mt-[130px] flex flex-col items-center gap-3.5">
        <span className="font-outfit text-[56px] font-bold tracking-[8px]">IDEA SEED</span>
        <span className="text-xl font-medium text-[#2F3A36]">씨앗 하나에서 기획 카드까지, 질문으로 함께 키워요</span>
        <span aria-hidden className="mt-5 h-1 w-[140px] overflow-hidden rounded-[9px] bg-g-line">
          <span className="block h-1 w-0 animate-splash rounded-[9px] bg-g" />
        </span>
      </div>
      <div aria-hidden className="absolute -right-40 -bottom-[330px] -left-40 h-[520px] rounded-[50%] bg-white" />
      <div className="absolute right-0 bottom-28 left-0 flex items-end justify-center gap-[22px]">
        {row.map(([c, dy]) => (
          <Char key={c} c={c} k={0.56} className={c === 'HO' ? '-ml-[30px]' : ''} style={{ transform: `translateY(${dy}px)` }} />
        ))}
      </div>
    </div>
  )
}

// 02 온보딩 · 도우미 소개
const OB: [CharKey, string, string][] = [
  ['SS', '시작', '지금 상태를 보고 출발점을 정해요'],
  ['SA', 'S2 문제 정의', '흐릿한 불편함을 또렷한 문제로'],
  ['BA', 'S3 발산', '아이디어를 여러 갈래로 넓혀요'],
  ['TO', 'S4 평가', '기준을 세워 비교해요. 고르는 건 나'],
  ['KO', 'S5 구체화', '기능과 검증 계획으로 다듬어요'],
  ['HO', 'S6 · 버전', '기획 카드로 남기고 버전으로 키워요'],
]
export function Onboarding() {
  const { go } = useApp()
  return (
    <div className="flex flex-1 flex-col gap-[30px] px-14 pt-7 pb-10">
      <div className="flex items-center justify-between">
        <span className={LOGO}>IDEA SEED</span>
        <button className="h-11 rounded-full border-0 bg-transparent px-[18px] text-[15px] font-semibold text-sub hover:bg-mute" onClick={() => go('home')}>
          건너뛰기
        </button>
      </div>
      <div className="flex flex-col items-center gap-3 text-center">
        <span className={pill()}>2 / 3 · 도우미 소개</span>
        <h1 className="m-0 text-4xl font-extrabold tracking-[-0.8px]">단계마다 도우미가 질문을 건네요</h1>
        <p className="m-0 text-[17px] leading-[1.6] text-sub">
          도우미는 답을 대신 주지 않아요. 지금 어느 단계인지 알려 주고, 질문과 힌트로 내가 직접 생각하게 도와요.
        </p>
      </div>
      <div className="grid grid-cols-6 gap-4">
        {OB.map(([c, st, d]) => (
          <div key={c} className={cx(CARD, 'flex flex-col overflow-hidden')}>
            <div className="flex h-[200px] items-end justify-center bg-mute pb-3.5">
              <Char c={c} k={0.46} />
            </div>
            <div className="flex flex-col gap-1.5 px-[18px] pt-4 pb-5">
              <span className={lab(true)}>{st}</span>
              <b className="text-xl font-extrabold">{CHARS[c].name}</b>
              <span className="text-[15px] leading-[1.55] text-sub">{d}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between">
        <button className={ghost('h-[52px] px-[26px] text-[15px]')} onClick={() => go('splash')}>
          이전
        </button>
        <div aria-hidden className="flex gap-2">
          <span className={dot('bg-[#CFD6D2]')} />
          <span className="h-2 w-7 rounded-[9px] bg-g" />
          <span className={dot('bg-[#CFD6D2]')} />
        </div>
        <button className={btn()} onClick={() => go('home')}>
          다음
        </button>
      </div>
    </div>
  )
}

// 03 시작 화면
export function Home() {
  const { s, go, toast } = useApp()
  return (
    <>
      <header className={cx(TOP, 'justify-between border-0 bg-transparent')}>
        <span className={LOGO}>IDEA SEED</span>
        <button className={ghost()} onClick={() => (s.versions.length ? go('history') : toast('아직 저장한 아이디어가 없어요'))}>
          내 아이디어
        </button>
      </header>
      <main className="flex flex-1 animate-fade flex-col gap-[22px] px-9 pt-1 pb-8">
        <div className="flex min-h-0 flex-1 gap-6">
          <section className="flex flex-1 flex-col justify-center gap-6 px-6">
            <span className={cx(pill('bg-gs text-mint-ink'), 'self-start')}>AI 질문 코칭 · 아이디어 도출</span>
            <h1 className="m-0 text-5xl leading-[1.3] font-extrabold tracking-[-1.4px]">
              답을 받지 말고,
              <br />
              질문으로 <span className="text-g">내 아이디어</span>를<br />
              키워 보세요
            </h1>
            <p className="m-0 max-w-[500px] text-[17px] leading-[1.7] text-sub">
              지금 상태만 고르면 단계별 질문에 답하면서 문제를 찾고, 해결 방향을 넓히고 좁혀 하나의 기획 카드로 완성해요.
            </p>
            <div className="flex gap-2.5">
              <button className={btn('h-14 px-8 text-[17px]')} onClick={() => go('type')}>
                새로 시작하기
              </button>
              <button
                className={ghost('h-14 px-6 text-[15px]')}
                onClick={() => (s.reached > 0 || s.s2Step !== 'q' ? go('s2') : toast('진행 중인 아이디어가 없어요'))}
              >
                진행 중인 아이디어 이어하기
              </button>
            </div>
          </section>
          <div className="relative flex w-[520px] shrink-0 items-end justify-center rounded-[32px] bg-gs pb-10">
            <div className={cx(CARD, 'absolute top-10 left-9 rounded-[20px_20px_20px_6px] px-5 py-4 text-[17px] leading-normal font-bold')}>
              오늘은 어떤 생각을
              <br />
              키워 볼까요?
            </div>
            <span className={cx(GS, 'bottom-[34px] h-[26px] w-[230px]')} />
            <Char c="SA" k={0.9} className="relative" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            ['상태에 맞춘 시작', '프롬프트 없이 A~D 유형만 고르면 돼요'],
            ['구조화된 사고', '단계마다 맞는 사고 기법을 자동으로 적용해요'],
            ['발전 이력 관리', '버전별로 저장하고 비교·복원할 수 있어요'],
          ].map(([a, b]) => (
            <div key={a} className={cx(CARD, 'flex flex-col gap-1.5 px-[22px] py-[18px]')}>
              <b className="text-base">{a}</b>
              <span className="text-[15px] text-sub">{b}</span>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

// 04 유형 선택
const TYPES: { id: 'A' | 'B' | 'C' | 'D'; t: string; d: string }[] = [
  { id: 'A', t: 'A. 무(無) 아이디어형', d: '아이디어도 해결할 문제도 아직 없어요' },
  { id: 'B', t: 'B. 관심 분야형', d: '관심 있는 분야만 있어요' },
  { id: 'C', t: 'C. 문제 보유형', d: '해결하고 싶은 문제가 있어요' },
  { id: 'D', t: 'D. 아이디어 보유형', d: '아이디어가 이미 있어요 · 목적 1개 추가 선택' },
]
export function TypeSelect() {
  const { s, set, toast } = useApp()
  const start = () => {
    if (s.type !== 'C') return toast('이번 데모는 C형 경로만 보여 줘요')
    set({ screen: 's2' })
  }
  return (
    <>
      <header className={cx(TOP, 'justify-between')}>
        <span className={LOGO}>IDEA SEED</span>
        <span className="text-sm text-sub">시작 상태 고르기</span>
      </header>
      <main className="flex min-h-0 flex-1 animate-fade gap-7 px-9 pt-6 pb-7">
        <aside className={cx(CP, 'w-[340px]')}>
          <div className="flex items-center justify-between">
            <span className={lab()}>시작 · 유형 진단</span>
            <Status>선택을 기다리는 중</Status>
          </div>
          <div className="relative flex justify-center pb-1.5">
            <span className={GS} />
            <Char c="SS" k={0.62} className="relative" />
          </div>
          <div className="flex flex-col gap-1.5">
            <b className="text-[22px] font-extrabold">씨앗이</b>
            <span className="text-[15px] leading-[1.6] text-sub">
              지금 아이디어가 어떤 상태인지 보고, 알맞은 단계부터 시작하도록 도와요.
            </span>
          </div>
        </aside>
        <section className="flex min-w-0 flex-1 flex-col gap-[22px] pt-2">
          <div className="flex flex-col gap-2">
            <h1 className={q('text-[32px]')}>지금 어떤 상태에서 시작하나요?</h1>
            <p className="m-0 text-base text-sub">유형은 능력이 아니라 시작 시점의 상태예요. 진행 중에도 바꿀 수 있어요.</p>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            {TYPES.map((tp) => {
              const sel = s.type === tp.id
              return (
                <button
                  key={tp.id}
                  onClick={() => set({ type: tp.id })}
                  aria-pressed={sel}
                  className={cx(
                    'flex flex-col gap-2 rounded-[22px] border-2 bg-white px-6 py-[22px] text-left text-ink',
                    sel ? 'border-g' : 'border-transparent shadow-card',
                  )}
                >
                  <span className="flex w-full items-center justify-between">
                    <b className="text-[19px]">{tp.t}</b>
                    {sel && <span className={pill('bg-g text-white', 'h-7')}>선택됨</span>}
                  </span>
                  <span className="text-[15px] text-sub">{tp.d}</span>
                </button>
              )
            })}
          </div>
          <div className={cx(CARD, 'flex flex-col gap-3 px-6 py-5')}>
            <div className="flex justify-between">
              <b className="text-base">C형은 이렇게 진행돼요</b>
              <span className="text-sm text-sub">문답형 · 약 15~20분</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {STEPS.map((st, i) => (
                <span key={st} className="contents">
                  <span className={cx(chip(), 'font-bold')}>{st}</span>
                  {i < STEPS.length - 1 && (
                    <span aria-hidden className="text-dim">
                      ›
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-auto flex justify-end">
            <button className={btn()} onClick={start}>
              이 경로로 시작하기
            </button>
          </div>
        </section>
      </main>
    </>
  )
}
