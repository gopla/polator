import { Trophy, ClipboardList, Dices } from 'lucide-react'
import { useState } from 'react'
import LeaderboardScreen from '../components/games/LeaderboardScreen'
import ScoreScreen from '../components/games/ScoreScreen'
import JokerSelector from '../components/games/JokerSelector'
import SegmentedTabs from '../components/common/SegmentedTabs'

const TABS = [
  { key: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { key: 'score', label: 'Score', icon: ClipboardList },
  { key: 'joker', label: 'Joker', icon: Dices }
]

const Games = () => {
  const [pageType, setPageType] = useState('leaderboard') // leaderboard, score, joker

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex-1 overflow-hidden">
        {pageType === 'leaderboard' && <LeaderboardScreen />}
        {pageType === 'score' && <ScoreScreen />}
        {pageType === 'joker' && <JokerSelector />}
      </div>

      <SegmentedTabs tabs={TABS} value={pageType} onChange={setPageType} />
    </div>
  )
}

export default Games
