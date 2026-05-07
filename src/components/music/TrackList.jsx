import TrackItem from './TrackItem'

export default function TrackList({ tracks }) {
  return (
    <div>
      {tracks.map((t) => (
        <TrackItem key={t.id} track={t} />
      ))}
    </div>
  )
}