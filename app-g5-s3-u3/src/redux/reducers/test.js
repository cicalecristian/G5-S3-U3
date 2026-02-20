import {
  GET_ARTIST,
  GET_ARTIST_ERROR,
  GET_ARTIST_LOADING,
} from "../actions/test.js"

const initialState = {
  songs: [],
  loading: false,
  error: false,
}

const artistReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ARTIST_LOADING:
      return {
        ...state,
        loading: true,
        error: false,
      }

    case GET_ARTIST:
      return {
        ...state,
        loading: false,
        songs: action.payload,
      }

    case GET_ARTIST_ERROR:
      return {
        ...state,
        loading: false,
        error: true,
      }

    default:
      return state
  }
}

export default artistReducer
