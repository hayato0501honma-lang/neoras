import { useEffect, useState } from 'react'

export default function Home() {

  const [homeData, setHomeData] = useState(null)

  useEffect(() => {

    fetch('https://hty.main.jp/audiar/api/home.php', {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {

        if (data.success) {
          setHomeData(data)
        }

      })
      .catch(console.error)

  }, [])

  if (!homeData) {
    return (
      <main className="main home_main">
        <div className="home_loading">
          Loading...
        </div>
      </main>
    )
  }

  return (

    <main
      className="main home_main"
      data-page="home"
    >

      {/* ======================================
          人気アーティスト
      ====================================== */}

      <h2 className="home_section_title">
        人気アーティスト
      </h2>

      <section className="home_section">

        <div className="follow-list">

          {homeData.popular_artists.map((artist) => (

            <a
              key={artist.id}
              href={`/artist/${artist.id}`}
              className="follow_item"
            >

              <img
                src={
                  artist.profile_image
                    ? `https://hty.main.jp/audiar/${artist.profile_image}`
                    : '/images/default_user.png'
                }
                alt=""
              />

              <p>

                <span className="follow-name">
                  {artist.name}
                </span>

                <span className="follow-meta">
                  フォロワー {artist.followers_count}
                </span>

              </p>

            </a>

          ))}

        </div>

      </section>

      {/* ======================================
          人気アルバム
      ====================================== */}

      <h2 className="home_section_title">
        人気アルバム
      </h2>

      <section className="home_section">

        <div className="album_grid">

          {homeData.popular_albums.map((album) => (

            <div
              key={album.id}
              className="album_card"
            >

              <img
                className="album_cover"
                src={
                  album.cover_image
                    ? `https://hty.main.jp/audiar/${album.cover_image}`
                    : '/images/default_album.png'
                }
                alt=""
              />

              <div className="album_meta">

                <h3 className="album_title">
                  {album.title}
                </h3>

                <p className="album_artist">
                  {album.artist_name}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ======================================
          おすすめアルバム
      ====================================== */}

      <h2 className="home_section_title">
        あなたにおすすめ
      </h2>

      <section className="home_section">

        <div className="album_grid">

          {homeData.recommended_albums.map((album) => (

            <div
              key={album.id}
              className="album_card"
            >

              <img
                className="album_cover"
                src={
                  album.cover_image
                    ? `https://hty.main.jp/audiar/${album.cover_image}`
                    : '/images/default_album.png'
                }
                alt=""
              />

              <div className="album_meta">

                <h3 className="album_title">
                  {album.title}
                </h3>

                <p className="album_artist">
                  {album.artist_name}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ======================================
          今日の厳選トラック
      ====================================== */}

      {homeData.featured_track && (

        <>

          <h2 className="home_section_title">
            今日の厳選トラック
          </h2>

          <section className="home_section">

            <div className="hero_pick">

              <div className="hero_pick_inner">

                <div className="hero_pick_cover">

                  <img
                    src={
                      homeData.featured_track.thumbnail
                        ? `https://hty.main.jp/audiar/${homeData.featured_track.thumbnail}`
                        : '/images/default_music.png'
                    }
                    alt=""
                  />

                </div>

                <div className="hero_pick_meta">

                  <div className="hero_badge">
                    TOP PICK • TRACK
                  </div>

                  <h3 className="hero_title">
                    {homeData.featured_track.title}
                  </h3>

                  <p className="hero_sub">

                    {homeData.featured_track.uploader_name}

                  </p>

                  <button className="hero_cta">
                    今すぐ再生
                  </button>

                </div>

              </div>

            </div>

          </section>

        </>

      )}

      {/* ======================================
          今日の厳選アルバム
      ====================================== */}

      {homeData.featured_album && (

        <>

          <h2 className="home_section_title">
            今日の厳選アルバム
          </h2>

          <section className="home_section">

            <div className="hero_pick">

              <div className="hero_pick_inner">

                <div className="hero_pick_cover">

                  <img
                    src={
                      homeData.featured_album.cover_image
                        ? `https://hty.main.jp/audiar/${homeData.featured_album.cover_image}`
                        : '/images/default_album.png'
                    }
                    alt=""
                  />

                </div>

                <div className="hero_pick_meta">

                  <div className="hero_badge">
                    TOP PICK • ALBUM
                  </div>

                  <h3 className="hero_title">
                    {homeData.featured_album.title}
                  </h3>

                  <p className="hero_sub">

                    {homeData.featured_album.artist_name}

                  </p>

                  <button className="hero_cta">
                    アルバムを見る
                  </button>

                </div>

              </div>

            </div>

          </section>

        </>

      )}

      {/* ======================================
          人気トラック
      ====================================== */}

      <h2 className="home_section_title">
        人気トラック
      </h2>

      <section className="home_section">

        <div className="tracks_list">

          {homeData.popular_tracks.map((track) => (

            <div
              key={track.id}
              className="track_item"
            >

              <div className="track_left">

                <img
                  className="track_thumb"
                  src={
                    track.thumbnail
                      ? `https://hty.main.jp/audiar/${track.thumbnail}`
                      : '/images/default_music.png'
                  }
                  alt=""
                />

                <div className="track_meta">

                  <h3 className="track_title">
                    {track.title}
                  </h3>

                  <p className="track_artist">
                    {track.uploader_name}
                  </p>

                </div>

              </div>

              <div className="track_actions">

                <button className="track_icon_btn">

                  <img
                    src="https://hty.main.jp/audiar/icon_img/favorite_icon.png"
                    alt=""
                  />

                </button>
                  
                <button className="track_icon_btn">

                  <img
                    src="https://hty.main.jp/audiar/icon_img/ellipses_icon.png"
                    alt=""
                  />

                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>

  )

}