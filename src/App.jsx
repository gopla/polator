import SuspenseFallback from './components/common/SuspenseFallback'
import { Suspense, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import GameLayout from './components/layout/GameLayout'
import SetPlayer from './pages/SetPlayer'
import Games from './pages/Games'
import EndGame from './pages/EndGame'
import History from './pages/History'
import { Maximize, Minimize } from 'lucide-react'

const App = () => {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const handleFullscreen = () => {
    document.body.requestFullscreen()
    setIsFullscreen(true)
  }
  const handleExitFullscreen = () => {
    document.exitFullscreen()
    setIsFullscreen(false)
  }

  return (
    <div className="flex h-dvh w-screen flex-col bg-white md:mx-auto md:h-[90vh] md:shadow-xl lg:mt-[5vh] lg:h-[90vh] lg:w-[400px] lg:overflow-auto lg:rounded-3xl">
      <Suspense fallback={<SuspenseFallback />}>
        <div className="relative flex h-full flex-col">
          <button
            className="absolute right-2 top-2 z-50 text-brand-red"
            onClick={isFullscreen ? handleExitFullscreen : handleFullscreen}
          >
            {isFullscreen ? (
              <Minimize size={28} />
            ) : (
              <Maximize size={28} />
            )}
          </button>
          <Routes>
            <Route path="/" element={<GameLayout />}>
              <Route index element={<Home />} />
              <Route path=":teamId">
                <Route path="setPlayer" element={<SetPlayer />} />
                <Route path="play" element={<Games />} />
                <Route path="end" element={<EndGame />} />
              </Route>
              <Route path="history" element={<History />} />
            </Route>
          </Routes>
        </div>
      </Suspense>
    </div>
  )
}

export default App
