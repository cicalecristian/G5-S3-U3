export const GET_ARTIST = "GET_ARTIST"
export const GET_ARTIST_LOADING = "GET_ARTIST_LOADING"
export const GET_ARTIST_ERROR = "GET_ARTIST_ERROR"

export const getArtistAction = (query) => {
  return async (dispatch) => {
    dispatch({
      type: GET_ARTIST_LOADING,
    })

    fetch(
      "https://striveschool-api.herokuapp.com/api/deezer/search?q=" +
        query +
        "&limit=20",
    )
      .then((res) => {
        if (res.ok) {
          return res.json()
        } else {
          throw new Error("errore nel recupero artista")
        }
      })
      .then((data) => {
        dispatch({
          type: GET_ARTIST,
          payload: data.data,
        })
      })
      .catch((error) => {
        console.log(error)
        dispatch({
          type: GET_ARTIST_ERROR,
        })
      })
  }
}
