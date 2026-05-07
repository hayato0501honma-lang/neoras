import { usePlayerStore } from '../../store/playerStore'

export default function TrackItem({ track }) {
  const { setTrack, currentTrack } = usePlayerStore()

  const isPlaying = currentTrack?.id === track.id

  return (
    <div
      className={`musicbox ${isPlaying ? 'playing' : ''}`}
      onClick={() => setTrack(track)}
    >
      <div className="music_wrapper">

        <img className="music_img" src={track.thumbnail} />

        <div className="music_text">
          <div>{track.title}</div>
          <div className="music_p">{track.artist}</div>
        </div>

      </div>
    </div>
  )
}