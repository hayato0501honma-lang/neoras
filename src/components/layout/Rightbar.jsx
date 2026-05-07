import { useState } from 'react'

export default function Rightbar({ track }) {
  const [isFav, setIsFav] = useState(false)

  if (!track) {
    return (
      <aside className="rightbar">
        <p style={{ color: '#666' }}>トラックを選択してください</p>
      </aside>
    )
  }

  return (
    <aside className="rightbar">

      {/* ジャケット */}
      <div className="track_detail">
        <img src={track.image || '/icons/default_track.png'} alt="" />

        <h3>{track.title}</h3>
        <p>{track.artist}</p>
      </div>

      {/* アクション */}
      <div className="track_actions">

        {/* ★ お気に入りボタン（favoriteに統一） */}
        <button
          onClick={() => setIsFav(!isFav)}
          className="icon_btn"
        >
          <img
            src={
              isFav
                ? '/icons/favorite_active.png'
                : '/icons/favorite.png'
            }
            alt="favorite"
          />
        </button>

        {/* ★ 三点リーダー（＋ボタン削除） */}
        <button className="icon_btn">
          <img src="/icons/ellipses.png" alt="menu" />
        </button>

      </div>

    </aside>
  )
}