import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import StyledButtonAlt from '../button/StyledButtonAlt'
import Modal from '../common/Modal'
import Input from '../common/Input'
import { update } from 'firebase/database'

const NextRoundModal = ({ open, handleClose }) => {
  const [team, team_ref] = useOutletContext()

  const initialPlayers = team?.players || []

  const [players, setPlayers] = useState(initialPlayers)

  const handleChange = (index, e) => {
    setPlayers(
      players.map((player, _index) => {
        if (index === _index) {
          return {
            ...player,
            score: parseInt(e.target.value)
          }
        }
        return player
      })
    )
  }

  const handleSave = () => {
    update(team_ref, {
      players: team.players.map((teamPlayer) => {
        const correspondingPlayer = players.find(
          (player) => player.id === teamPlayer.id
        )
        if (correspondingPlayer) {
          return {
            ...teamPlayer,
            score: teamPlayer.score + correspondingPlayer.score
          }
        }
        return teamPlayer
      }),
      scores: team?.scores
        ? [
            ...team.scores,
            {
              round: team.round,
              players: players.map((player) => ({
                playerName: player.playerName,
                score: player.score,
                id: player.id
              }))
            }
          ]
        : [
            {
              round: team.round,
              players: players.map((player) => ({
                playerName: player.playerName,
                score: player.score,
                id: player.id
              }))
            }
          ],
      round: team.round + 1
    })

    handleClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Input Score">
      <div className="flex flex-col gap-3">
        {players?.map((player, index) => (
          <Input
            key={index}
            label={player.playerName}
            type="number"
            onChange={(e) => handleChange(index, e)}
          />
        ))}

        <StyledButtonAlt handleEvent={handleSave}>Save</StyledButtonAlt>
      </div>
    </Modal>
  )
}

export default NextRoundModal
