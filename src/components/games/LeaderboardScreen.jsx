import LeaderCard from '../card/LeaderCard'
import OtherCard from '../card/OtherCards'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { useEffect, useState } from 'react'
import StyledButtonAlt from '../button/StyledButtonAlt'
import NextRoundModal from '../modal/NextRoundModal'
import { update } from 'firebase/database'

const LeaderboardScreen = () => {
  const [team, team_ref] = useOutletContext()

  const initialPlayers = team?.players || []

  const navigate = useNavigate()
  const [leaderboardData, setLeaderboardData] = useState([...initialPlayers])
  const [openNextRoundModal, setOpenNextRoundModal] = useState(false)
  const [isFinisihed, setIsFinished] = useState(false)
  const [endCondition, setEndCondition] = useState('')

  useEffect(() => {
    setLeaderboardData([...initialPlayers]?.sort((a, b) => b.score - a.score))
    // const sortedData = [...leaderboardData].sort((a, b) => b.score - a.score);
    // setLeaderboardData(sortedData);

    initialPlayers?.map((player, index) => {
      if (player.score >= 500) {
        setIsFinished(true)
        setEndCondition('win')
        return
      }

      if (player.score <= -500) {
        setIsFinished(true)
        setEndCondition('lose')
        return
      }
    })
  }, [team])

  const handleNextRound = () => {
    if (isFinisihed) {
      update(team_ref, {
        isFinisihed: true,
        endCondition,
        endedAt: Date.now()
      })

      navigate(`/${team.teamId}/end`)
      return
    }
    setOpenNextRoundModal(true)
  }

  return (
    <div className="flex h-full flex-col gap-3 p-3">
      <h1 className="text-header">Leaderboard</h1>
      <p>Current Round: {team?.round || 1}</p>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto">
        {leaderboardData?.map((player, index) => {
          return index === 0 ? (
            <LeaderCard key={index} player={player} />
          ) : (
            <OtherCard key={index} player={player} rank={index + 1} />
          )
        })}
      </div>

      <StyledButtonAlt handleEvent={handleNextRound}>
        {isFinisihed ? 'Finish' : 'Next Round'}
      </StyledButtonAlt>
      <NextRoundModal
        open={openNextRoundModal}
        handleClose={() => setOpenNextRoundModal(false)}
      />
    </div>
  )
}

export default LeaderboardScreen
