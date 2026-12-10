import { useEffect, useState, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppProvider, PATH, useApp } from './store'
import { Home, Onboarding, Splash, TypeSelect } from './screens/Start'
import { S2 } from './screens/S2'
import { S3, S4, S5 } from './screens/Stages'
import { S6 } from './screens/S6'
import { Commit, Develop, Diff, History } from './screens/Version'

/** 1280×800 시안을 창 크기에 맞춰 그대로 확대·축소 */
function useFitScale() {
  const calc = () => Math.min(window.innerWidth / 1280, window.innerHeight / 800)
  const [k, setK] = useState(calc)
  useEffect(() => {
    const on = () => setK(calc())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return k
}

/** 저장한 버전이 있어야 들어갈 수 있는 화면 (새로고침하면 데모 상태가 처음으로 돌아가요) */
function NeedVersion({ children, compare }: { children: ReactNode; compare?: boolean }) {
  const { s } = useApp()
  if (!s.versions.length) return <Navigate to={PATH.s6} replace />
  if (compare && s.compare.length !== 2) return <Navigate to={PATH.history} replace />
  return children
}

function Stage() {
  const { s } = useApp()
  const k = useFitScale()
  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#E3E6DE]">
      <div
        className="relative flex h-[800px] w-[1280px] shrink-0 origin-center flex-col overflow-hidden bg-bg font-sans break-keep text-ink shadow-stage"
        style={{ transform: `scale(${k})` }}
      >
        <Routes>
          <Route path={PATH.splash} element={<Splash />} />
          <Route path={PATH.onboarding} element={<Onboarding />} />
          <Route path={PATH.home} element={<Home />} />
          <Route path={PATH.type} element={<TypeSelect />} />
          <Route path={PATH.s2} element={<S2 />} />
          <Route path={PATH.s3} element={<S3 />} />
          <Route path={PATH.s4} element={<S4 />} />
          <Route path={PATH.s5} element={<S5 />} />
          <Route path={PATH.s6} element={<S6 />} />
          <Route path={PATH.develop} element={<NeedVersion><Develop /></NeedVersion>} />
          <Route path={PATH.commit} element={<NeedVersion><Commit /></NeedVersion>} />
          <Route path={PATH.history} element={<NeedVersion><History /></NeedVersion>} />
          <Route path={PATH.diff} element={<NeedVersion compare><Diff /></NeedVersion>} />
          <Route path="*" element={<Navigate to={PATH.splash} replace />} />
        </Routes>
        {s.toast && (
          <div
            key={s.toast.id}
            role="status"
            className="absolute bottom-24 left-1/2 z-20 -translate-x-1/2 animate-toast rounded-full bg-ink px-5 py-3 text-[15px] font-semibold whitespace-nowrap text-white"
          >
            {s.toast.text}
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Stage />
      </AppProvider>
    </BrowserRouter>
  )
}
