import { useEffect } from 'react'
import { CHARS, D_PURPOSES, TYPES, TYPE_PATH, type CharKey } from '../data'
import { useApp } from '../store'
import { CARD, CP, Char, GS, LOGO, Status, TOP, VALUES, btn, chip, cx, dot, ghost, lab, pill, q } from '../ui'

// 01 스플래시
export function Splash() {
  const { go } = useApp()
  useEffect(() => {
    const t = setTimeout(() => go('onboarding'), 3600)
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
    <div onClick={() => go('onboarding')} className="relative flex flex-1 cursor-pointer flex-col items-center bg-[#F2F3EE]">
      <div className="relative z-[1] mt-[130px] flex flex-col items-center gap-3.5">
        <span className="font-outfit text-[56px] font-bold tracking-[8px]">IDEA SEED</span>
        <span className="text-xl font-medium text-[#33403A]">씨앗 하나에서 기획 카드까지, 질문으로 함께 키워요</span>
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

// 02 온보딩 · 도우미 소개 (핵심 가치 3갈래로 묶어 보여 줌)
const OB: [CharKey, string, string, string][] = [
  ['SS', '시작 진단', '지금 상태를 보고 출발점을 정해요', 'bg-[#F6ECDF]'],
  ['SA', '문제 정의', '흐릿한 불편함을 또렷한 문제로', 'bg-[#EAF2DC]'],
  ['BA', '아이디어 넓히기', '아이디어를 여러 갈래로 넓혀요', 'bg-[#DFF0EE]'],
  ['TO', '비교·평가', '기준을 세워 비교해요. 고르는 건 나', 'bg-[#F8E6D4]'],
  ['KO', '구체화', '기능과 검증 계획으로 다듬어요', 'bg-[#E6F2D6]'],
  ['HO', '기획 카드 · 버전', '기획 카드로 남기고 버전으로 키워요', 'bg-[#ECEEF4]'],
]
const OB_GROUP: [string, string][] = [
  ['', 'col-span-1'],
  ['① 생각 정리', 'col-span-2'],
  ['② 직접 판단', 'col-span-1'],
  ['③ 결과물 구체화', 'col-span-2'],
]
export function Onboarding() {
  const { go } = useApp()
  return (
    <div className="flex flex-1 flex-col gap-6 px-14 pt-7 pb-10">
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
          도우미는 답을 대신 주지 않아요. 질문과 힌트로 내 생각을 정리하고, 내가 직접 고르고, 결과물로 완성하게 도와요.
        </p>
      </div>
      <div className="grid grid-cols-6 gap-x-4 gap-y-2.5">
        {OB_GROUP.map(([g, span], i) => (
          <div key={i} className={cx(span, 'flex items-center gap-2')}>
            {g && (
              <>
                <b className="shrink-0 text-sm text-mint-ink">{g}</b>
                <i className="h-px flex-1 bg-g-line" />
              </>
            )}
          </div>
        ))}
        {OB.map(([c, st, d, bg]) => (
          <div key={c} className={cx(CARD, 'flex flex-col overflow-hidden')}>
            <div className={cx('relative flex h-[200px] items-end justify-center overflow-hidden pb-3.5', bg)}>
              <span aria-hidden className="absolute top-6 left-1/2 h-[150px] w-[150px] -translate-x-1/2 rounded-full bg-white/55" />
              <span aria-hidden className="absolute bottom-2.5 left-1/2 h-3.5 w-[110px] -translate-x-1/2 rounded-[50%] bg-[rgba(17,24,22,.08)]" />
              <Char c={c} k={0.46} className="relative" />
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
          <span className={dot('bg-[#C9CFC4]')} />
          <span className="h-2 w-7 rounded-[9px] bg-g" />
          <span className={dot('bg-[#C9CFC4]')} />
        </div>
        <button className={btn()} onClick={() => go('home')}>
          다음
        </button>
      </div>
    </div>
  )
}

// 03 시작 화면: 핵심 가치 3단계와 실제 결과물 미리보기
function ValuePreview({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="rounded-xl bg-bg px-3 py-2.5 text-[13px] leading-normal">
        <span className="text-sub line-through decoration-dim">맛집 고르기가 너무 귀찮아</span>
        <b className="mt-1 block text-ink">→ 어떻게 하면 여러 조건을 종합해 쉽게 고를 수 있을까?</b>
      </div>
    )
  if (i === 1)
    return (
      <div className="flex flex-col gap-1.5 rounded-xl bg-bg px-3 py-2.5 text-[13px]">
        {[
          ['동선 기반 추천', 90, '4.5', true],
          ['조건 비교표', 70, '3.5', false],
          ['저장 장소 정리', 60, '3.0', false],
        ].map(([n, w, sc, on]) => (
          <div key={n as string} className="flex items-center gap-2">
            <span className={cx('w-[92px] shrink-0 truncate', on ? 'font-bold' : 'text-sub')}>{n}</span>
            <i className="h-1.5 flex-1 rounded-full bg-line">
              <i className={cx('block h-1.5 rounded-full', on ? 'bg-g' : 'bg-[#B7BEB3]')} style={{ width: `${w}%` }} />
            </i>
            <b className={cx('w-7 text-right font-outfit', on ? 'text-mint-ink' : 'text-sub')}>{sc}</b>
          </div>
        ))}
      </div>
    )
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-bg px-3 py-2.5 text-[13px]">
      <span className="flex items-center justify-between">
        <b>동선 맞춤 여행 장소 추천</b>
        <span className={pill('bg-gs text-mint-ink', 'h-5')}>v1.0</span>
      </span>
      <span className="text-sub">핵심 기능 3 · 차별점 · 검증 계획까지 16개 항목</span>
    </div>
  )
}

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
      <main className="flex flex-1 animate-fade flex-col gap-5 px-9 pt-1 pb-8">
        <div className="flex min-h-0 flex-1 gap-6">
          <section className="flex flex-1 flex-col justify-center gap-5 px-6">
            <span className={cx(pill('bg-gs text-mint-ink'), 'self-start')}>AI 질문 코칭 · 아이디어 도출</span>
            <h1 className="m-0 text-[38px] leading-[1.32] font-extrabold tracking-[-1px]">
              답을 받지 말고,
              <br />
              질문으로 <span className="text-mint-ink">내 아이디어</span>를 키워 보세요
            </h1>
            <p className="m-0 max-w-[520px] text-base leading-[1.7] text-sub">
              내 생각을 정리하고, 기준에 따라 직접 고르고, 기획 카드 한 장으로 완성해요. AI는 답 대신 질문으로 옆에서 도와요.
            </p>
            <div className="flex gap-2.5">
              <button className={btn()} onClick={() => go('type')}>
                새로 시작하기
              </button>
              <button
                className={ghost('h-[52px] px-6 text-[15px]')}
                onClick={() => (s.reached > 0 || s.s2Step !== 'q' ? go('s2') : toast('진행 중인 아이디어가 없어요'))}
              >
                진행 중인 아이디어 이어하기
              </button>
            </div>
          </section>
          <div className="relative flex w-[400px] shrink-0 items-end justify-center rounded-[32px] bg-gs pb-8">
            <div className={cx(CARD, 'absolute top-8 left-7 rounded-[20px_20px_20px_6px] px-[18px] py-3.5 text-base leading-normal font-bold')}>
              오늘은 어떤 생각을
              <br />
              키워 볼까요?
            </div>
            <span className={cx(GS, 'bottom-[26px] h-[22px] w-[180px]')} />
            <Char c="SA" k={0.66} className="relative" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {VALUES.map((v, i) => (
            <div key={v.n} className={cx(CARD, 'relative flex flex-col gap-2.5 px-5 py-[18px]')}>
              <div className="flex items-center gap-2.5">
                <i className="flex h-7 w-7 items-center justify-center rounded-full bg-g font-outfit text-sm font-bold text-white not-italic">{v.n}</i>
                <div className="flex flex-col">
                  <b className="text-base">{v.t}</b>
                  <span className="text-[13px] text-sub">{v.d}</span>
                </div>
              </div>
              <ValuePreview i={i} />
              {i < 2 && (
                <span aria-hidden className="absolute top-1/2 -right-[13px] z-[1] -translate-y-1/2 font-bold text-mint-ink">
                  ›
                </span>
              )}
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

// 04 유형 선택: 고른 유형(D형은 목적)에 맞춰 진행 방식이 바뀜
export function TypeSelect() {
  const { s, set, toast } = useApp()
  const isD = s.type === 'D'
  const info = s.type === 'D' ? { path: D_PURPOSES[s.purpose].path, mode: '문답형 질문' } : TYPE_PATH[s.type]
  const start = () => {
    if (s.type !== 'C') return toast('이번 시연은 C형 경로만 끝까지 진행돼요')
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
        <section className="flex min-w-0 flex-1 flex-col gap-[18px] pt-2">
          <div className="flex flex-col gap-2">
            <h1 className={q('text-[30px]')}>지금 어떤 상태에서 시작하나요?</h1>
            <p className="m-0 text-base text-sub">유형은 능력이 아니라 시작 시점의 상태예요. 진행 중에도 바꿀 수 있어요.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {TYPES.map((tp) => {
              const sel = s.type === tp.id
              return (
                <button
                  key={tp.id}
                  onClick={() => set({ type: tp.id })}
                  aria-pressed={sel}
                  className={cx(
                    'flex flex-col gap-1.5 rounded-[22px] border-2 bg-white px-6 py-[18px] text-left text-ink',
                    sel ? 'border-olive' : 'border-transparent shadow-card',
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
          <div key={s.type + s.purpose} className={cx(CARD, 'flex animate-fade flex-col gap-3 px-6 py-5')}>
            <div className="flex justify-between">
              <b className="text-base">{s.type}형은 이렇게 진행돼요</b>
              <span className="text-sm text-sub">{info.mode}</span>
            </div>
            {isD && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-bold text-sub">목적 1개 고르기</span>
                {D_PURPOSES.map((p, i) => (
                  <button
                    key={p.t}
                    aria-pressed={s.purpose === i}
                    onClick={() => set({ purpose: i })}
                    className={chip(
                      cx('h-[34px] border text-sm font-bold', s.purpose === i ? 'border-olive bg-gs text-mint-ink' : 'border-bd bg-white text-sub hover:bg-mute'),
                    )}
                  >
                    {p.t}
                  </button>
                ))}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {info.path.map((st, i) => (
                <span key={st} className="contents">
                  <span className={cx(chip(), 'font-bold')}>{st}</span>
                  {i < info.path.length - 1 && (
                    <span aria-hidden className="text-dim">
                      ›
                    </span>
                  )}
                </span>
              ))}
            </div>
            {s.type !== 'C' && <span className="text-[13px] text-sub">이번 시연에서는 C형 경로만 끝까지 진행할 수 있어요.</span>}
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
