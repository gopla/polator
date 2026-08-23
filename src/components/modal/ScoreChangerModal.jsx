import StyledButton from '../button/StyledButton'
import Modal from '../common/Modal'
import Input from '../common/Input'
import { useState } from 'react'
import Swal from 'sweetalert2'
import { useOutletContext } from 'react-router-dom'
import { update } from 'firebase/database'

const ScoreChangerModal = ({ open, handleClose, player, type }) => {
  const [team, team_ref] = useOutletContext()
  const [score, setScore] = useState('')

  const handleChangeScore = () => {
    if (score === '' || score === null) {
      return Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Score cannot be empty!'
      })
    }

    update(team_ref, {
      players: team.players.map((_player) => {
        if (player.id === _player.id) {
          return {
            ..._player,
            score:
              type === 'add'
                ? _player.score + parseInt(score)
                : _player.score - parseInt(score)
          }
        }
        return _player
      })
    })

    setScore('')
    handleClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={`${type === 'add' ? 'Add' : 'Substract'} ${player?.playerName}'s Score`}
    >
      <div className="flex flex-col gap-3">
        <Input
          type="number"
          label="Score"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />

        <StyledButton handleEvent={handleChangeScore}>Save</StyledButton>
      </div>
    </Modal>
  )
}

export default ScoreChangerModal
