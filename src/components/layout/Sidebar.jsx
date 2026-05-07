import { useEffect, useState } from 'react'

const API_URL = 'https://hty.main.jp/audiar/api/library.php'
const SITE_URL = 'https://hty.main.jp/audiar'

export default function Sidebar() {

  const [libraryData, setLibraryData] = useState(null)

  useEffect(() => {

    fetch(API_URL, {
      credentials: 'include'
    })
      .then(async (res) => {

        const text = await res.text()

        console.log(text)

        return JSON.parse(text)

      })
      .then(data => {

        console.log(data)

        setLibraryData(data)

      })
      .catch(err => {

        console.error(err)

      })

  }, [])

  if (!libraryData) {
    return (
      <aside className="sidebar">
        Loading...
      </aside>
    )
  }

  return (
    <aside className="sidebar">

      {/* =====================================
          LOGO
      ===================================== */}

      <div className="sidebar_logo">
        NEORAS
      </div>

      {/* =====================================
          SEARCH
      ===================================== */}

      <input
        className="library_search"
        placeholder="絞り込み"
      />

      {/* =====================================
          FILTER
      ===================================== */}

      <div className="library_tabs">

        <button className="active">
          すべて
        </button>

        <button>
          プレイリスト
        </button>

        <button>
          アーティスト
        </button>

      </div>

      {/* =====================================
          FOLLOW ARTISTS
      ===================================== */}

      <div className="sidebar_section">

        <h3 className="sidebar_section_title">
          フォロー中のアーティスト
        </h3>

        <div className="sidebar_artist_list">

          {libraryData.follows?.map((artist) => (

            <div
              key={artist.id}
              className="sidebar_artist_item"
            >

              <img
                src={`${SITE_URL}/${artist.profile_image}`}
                alt=""
              />

              <div className="sidebar_artist_meta">

                <p className="sidebar_artist_name">
                  {artist.name}
                </p>

                <p className="sidebar_artist_followers">
                  フォロワー {artist.followers_count}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* =====================================
          FAVORITES
      ===================================== */}

      <div className="sidebar_section">

        <h3 className="sidebar_section_title">
          お気に入り
        </h3>

        <div className="library_big_card">

          <div className="library_big_left">

            <div className="library_big_cover">

              {libraryData.lastFavThumb ? (
                <img
                  src={`${SITE_URL}/${libraryData.lastFavThumb}`}
                  alt=""
                />
              ) : (
                <div className="library_empty_cover" />
              )}

            </div>

            <div>

              <p className="library_big_title">
                お気に入りした曲
              </p>

              <p className="library_big_sub">
                {libraryData.favTrackCount} 曲
              </p>

            </div>

          </div>

          <div className="library_chevron">
            ›
          </div>

        </div>

      </div>

      {/* =====================================
          PLAYLISTS
      ===================================== */}

      <div className="sidebar_section">

        <h3 className="sidebar_section_title">
          作成したプレイリスト
        </h3>

        <div className="sidebar_playlist_list">

          {libraryData.myPlaylists?.map((playlist) => (

            <div
              key={playlist.id}
              className="sidebar_playlist_item"
            >

              <div className="playlist_cover_grid">

                {(playlist.thumbnails || []).map((thumb, index) => (

                  <div
                    key={index}
                    className="playlist_cover_cell"
                  >

                    {thumb && (
                      <img
                        src={`${SITE_URL}/${thumb}`}
                        alt=""
                      />
                    )}

                  </div>

                ))}

              </div>

              <div className="sidebar_playlist_meta">

                <p className="sidebar_playlist_title">
                  {playlist.name}
                </p>

                <p className="sidebar_playlist_sub">
                  {playlist.track_count}曲
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* =====================================
          FAVORITE ALBUMS
      ===================================== */}

      <div className="sidebar_section">

        <h3 className="sidebar_section_title">
          お気に入りアルバム
        </h3>

        <div className="sidebar_album_list">

          {libraryData.favAlbums?.map((album) => (

            <div
              key={album.id}
              className="sidebar_album_item"
            >

              <img
                src={`${SITE_URL}/${album.cover_image}`}
                alt=""
                className="sidebar_album_cover"
              />

              <div className="sidebar_album_meta">

                <p className="sidebar_album_title">
                  {album.title}
                </p>

                <p className="sidebar_album_artist">
                  {album.artist_name}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* =====================================
          RECENT
      ===================================== */}

      <div className="sidebar_section">

        <h3 className="sidebar_section_title">
          最近再生
        </h3>

        <div className="library_big_card">

          <div className="library_big_left">

            <div className="library_big_cover">

              {libraryData.lastPlayedThumb ? (
                <img
                  src={`${SITE_URL}/${libraryData.lastPlayedThumb}`}
                  alt=""
                />
              ) : (
                <div className="library_empty_cover" />
              )}

            </div>

            <div>

              <p className="library_big_title">
                最近再生した曲
              </p>

              <p className="library_big_sub">
                {libraryData.recentTrackCount} 曲
              </p>

            </div>

          </div>

          <div className="library_chevron">
            ›
          </div>

        </div>

      </div>

    </aside>
  )
}