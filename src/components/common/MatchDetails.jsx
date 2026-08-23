import { format } from 'date-fns'
import { formatDuration } from '../../utils/formatDuration'

const Row = ({ label, value }) => (
  <div className="flex items-center justify-between text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium text-black">{value}</span>
  </div>
)

const MatchDetails = ({ game }) => {
  const duration =
    game?.createdAt && game?.endedAt
      ? formatDuration(game.endedAt - game.createdAt)
      : '—'

  const startedAt = game?.createdAt
    ? format(game.createdAt, 'dd MMM yyyy, HH:mm')
    : '—'
  const endedAt = game?.endedAt
    ? format(game.endedAt, 'dd MMM yyyy, HH:mm')
    : '—'

  return (
    <div className="flex w-full flex-col gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
        Match Details
      </p>
      <Row label="Started" value={startedAt} />
      <Row label="Ended" value={endedAt} />
      <Row label="Play time" value={duration} />
      <Row label="Rounds" value={game?.round ?? '—'} />
      <Row label="Players" value={game?.players?.length ?? '—'} />
      {game?.jokerType && (
        <Row
          label="Joker type"
          value={game.jokerType[0].toUpperCase() + game.jokerType.slice(1)}
        />
      )}
    </div>
  )
}

export default MatchDetails
