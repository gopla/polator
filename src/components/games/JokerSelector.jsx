import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import StyledButton from '../button/StyledButton'
import { update } from 'firebase/database'
import SegmentedTabs from '../common/SegmentedTabs'

const TABS = [
  { key: 'fixed', label: 'Fixed' },
  { key: 'random', label: 'Random' },
  { key: 'increment', label: 'Increment' }
]

const JokerSelector = () => {
  const [team, team_ref] = useOutletContext()
  const [jokerType, setJokerType] = useState(team?.jokerType || 'fixed') // fixed, random, increment

  const handleJokerType = (type) => {
    setJokerType(type)
    update(team_ref, { jokerType: type })
  }

  return (
    <div className="flex h-full flex-col gap-3 p-3">
      <h1 className="text-header">Joker</h1>
      <p>Current Round: {team?.round || 1}</p>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto">
        <SegmentedTabs tabs={TABS} value={jokerType} onChange={handleJokerType} />

        {jokerType === 'fixed' && <FixedJoker />}

        {jokerType === 'random' && (
          <RandomJoker team={team} team_ref={team_ref} />
        )}

        {jokerType === 'increment' && (
          <IncrementJoker team={team} team_ref={team_ref} />
        )}
      </div>
    </div>
  )
}

const FixedJoker = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <p className="text-center text-7xl font-bold">Joker</p>
    </div>
  )
}

const SPIN_TICK_MS = 80
const SPIN_DURATION_MS = 1200

const RandomJoker = ({ team, team_ref }) => {
  const cards = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
  const round = team?.round || 1
  const [joker, setJoker] = useState(team?.jokers?.[round] || '')
  const [isSpinning, setIsSpinning] = useState(false)

  const getRandomCard = () => {
    if (isSpinning) return
    setIsSpinning(true)

    const spinStartedAt = Date.now()
    const tick = setInterval(() => {
      setJoker(cards[Math.floor(Math.random() * cards.length)])

      if (Date.now() - spinStartedAt >= SPIN_DURATION_MS) {
        clearInterval(tick)
        const finalCard = cards[Math.floor(Math.random() * cards.length)]
        setJoker(finalCard)
        update(team_ref, { [`jokers/${round}`]: finalCard })
        setIsSpinning(false)
      }
    }, SPIN_TICK_MS)
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      <p
        className={`text-center text-7xl font-bold transition-transform duration-75 ${
          isSpinning ? 'scale-110 blur-[1px]' : 'scale-100'
        }`}
      >
        {joker}
      </p>
      <StyledButton handleEvent={getRandomCard} disabled={isSpinning}>
        {isSpinning ? 'Spinning...' : 'Random Joker'}
      </StyledButton>
    </div>
  )
}

const IncrementJoker = ({ team, team_ref }) => {
  const cards = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
  const round = team?.round || 1
  const [joker, setJoker] = useState(
    team?.jokers?.[round] || team?.jokers?.[round - 1] || cards[0]
  )

  useEffect(() => {
    if (team?.jokers?.[round] === undefined) {
      update(team_ref, { [`jokers/${round}`]: joker })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const incrementJoker = () => {
    const currentIndex = cards.indexOf(joker)
    const nextIndex = currentIndex + 1
    const nextJoker = nextIndex >= cards.length ? cards[0] : cards[nextIndex]
    setJoker(nextJoker)
    update(team_ref, { [`jokers/${round}`]: nextJoker })
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      <p className="text-center text-7xl font-bold">{joker}</p>
      <StyledButton handleEvent={incrementJoker}>Increment Joker</StyledButton>
    </div>
  )
}

export default JokerSelector;