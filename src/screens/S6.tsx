import { useState } from 'react'
import { BIG, FIELD_LABEL, TAB_FIELDS, TECH_LOG, type Card, type FieldKey } from '../data'
import { dateOf, useApp } from '../store'
import { BigChar, Bubble, CAPTION, CARD, CP, Foot, Frame, MAIN_COL, RW, Status, TABLE, Tabs, Tag, TopSteps, chip, cx, ghost, lab, q } from '../ui'

function Row({ k, card }: { k: FieldKey; card: Card }) {
  const v = card[k]
  return (
    <div className={RW}>
      <span className="text-[15px] font-bold text-sub">{FIELD_LABEL[k]}</span>
      <b className="text-[17px] leading-[1.55] font-medium">
        {v ? (
          v
        ) : (
          <>
            <Tag tone="lemon">미확인</Tag> <span className="text-pend">비어 있어요</span>
          </>
        )}
        {k === 'hypo' && v && (
          <>
            {' '}
            <Tag tone="lemon">검증 필요</Tag>
          </>
        )}
      </b>
    </div>
  )
}

// 12·13 S6 기획 카드 (문제 · 해결 · 검증 · 사고 기법 기록 탭)
export function S6() {
  const { s, set, toast } = useApp()
  const [tab, setTab] = useState(0)
  const saved = s.versions.length > 0
  const card = saved ? s.versions[s.head].card : s.card
  const unknown = (s.cause ? 0 : 1) + (card.next ? 0 : 1)

  const save = () => {
    set({
      versions: [{ v: 'v1.0', name: '첫 기획 카드', why: '기획 카드에서 처음 저장', date: dateOf(0), card: s.card }],
      head: 0,
      screen: 'develop',
      work: null,
      developAnswered: false,
    })
    toast('v1.0으로 저장했어요 · 이제 아이디어를 발전시켜 봐요')
  }
  const fill = () => {
    setTab(2)
    const items = [!s.cause && '원인 가설 (문제 정의)', !card.next && '다음 할 일'].filter(Boolean).join(' · ')
    toast(items ? `미확인 항목: ${items}` : '비어 있는 항목이 없어요')
  }

  const tabItems = [
    ...TAB_FIELDS.map((t) => (
      <>
        {t.name}
        <em>{t.keys.length}</em>
      </>
    )),
    <>
      사고 기법 기록<em>2</em>
    </>,
  ]

  return (
    <Frame
      top={<TopSteps cur={4} />}
      foot={
        <Foot
          prev="구체화"
          onPrev={() => set({ screen: 's5' })}
          center={`기획 카드 · ${saved ? `현재 ${s.versions[s.head].v}` : tab === 3 ? '사고 기법 기록' : '초안'}`}
          next={saved ? '버전 기록 보기' : 'v1.0으로 저장'}
          onNext={saved ? () => set({ screen: 'history' }) : save}
        />
      }
    >
      <section className={cx(MAIN_COL, 'gap-4')}>
        <div className="flex flex-col gap-1.5">
          <span className={lab()}>기획 카드 · {saved ? s.versions[s.head].v : '초안'}</span>
          <h1 className={q('text-[30px]')}>{card.title}</h1>
          <span className="text-base text-sub">{card.oneLine}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
          {[`생각 정리 · ${s.s2Sum.hmw.length > 22 ? s.s2Sum.hmw.slice(0, 22) + '…' : s.s2Sum.hmw}`, '직접 판단 · 5가지 기준으로 내가 고름', '결과물 · 기획 카드 16개 항목'].map((x, i) => (
            <span key={x} className="contents">
              <span className={chip('h-7 bg-gs text-mint-ink font-bold')}>✓ {x}</span>
              {i < 2 && <span className="text-dim">›</span>}
            </span>
          ))}
        </div>
        <Tabs items={tabItems} value={tab} onChange={setTab} />
        <div key={tab} className="flex min-h-0 flex-1 animate-fade flex-col">
          {tab < 3 ? (
            <div className={cx(CARD, 'px-[26px] py-2')}>
              {TAB_FIELDS[tab].keys.map((k) => (
                <Row key={k} k={k} card={card} />
              ))}
            </div>
          ) : (
            <TechTab />
          )}
        </div>
      </section>
      <aside className={cx(CP, 'w-[300px]')}>
        <div className="flex items-center justify-between">
          <span className={lab()}>기획 카드 · 결과물 완성</span>
          <Status>모든 단계 완료</Status>
        </div>
        <Bubble>
          <b>여기까지 잘 왔어요!</b>
          <br />
          {saved ? '버전 기록에서 바뀐 점을 비교할 수 있어요.' : '저장하면 첫 버전 v1.0이 돼요.'}
        </Bubble>
        <BigChar c="HO" k={BIG} />
        <div className="flex flex-col gap-2 text-[15px]">
          <span className="flex justify-between">
            미확인 <b>{unknown}</b>
          </span>
          <span className="flex justify-between">
            검증 필요 <b>1</b>
          </span>
          <button className={cx(ghost(), 'mt-1')} onClick={fill}>
            비어 있는 항목 채우기
          </button>
        </div>
      </aside>
    </Frame>
  )
}

function TechTab() {
  const techs = [...new Set(TECH_LOG.map((t) => t.tech))]
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3.5">
      <div className={cx(CARD, 'flex items-center gap-4 px-[22px] py-4')}>
        <span className={cx(lab(), 'w-[120px] shrink-0')}>적용 사고 기법</span>
        <div className="flex flex-wrap gap-2">
          {techs.map((t) => (
            <span key={t} className={chip('h-[38px] text-[15px] font-bold bg-gs text-mint-ink')}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <table className={TABLE}>
        <caption className={CAPTION}>기법 활용 내역</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[12%]">
              단계
            </th>
            <th scope="col" className="w-[16%]">
              기법
            </th>
            <th scope="col">이렇게 질문했어요</th>
            <th scope="col" className="w-[28%]">
              나온 결과
            </th>
          </tr>
        </thead>
        <tbody>
          {TECH_LOG.map((t) => (
            <tr key={t.tech}>
              <td>
                <span className={chip('h-7 text-[13px] font-bold bg-mute text-ink')}>{t.stage}</span>
              </td>
              <th scope="row">{t.tech}</th>
              <td>{t.how}</td>
              <td>{t.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <span className="px-1 text-sm text-sub">질문할 때는 기법 이름을 숨기고, 실제로 쓴 기법만 여기 자동으로 기록돼요.</span>
    </div>
  )
}
