import { configureStore } from "@reduxjs/toolkit"
import artistReducer from "../reducers/test.js"

const store = configureStore({
  reducer: {
    artist: artistReducer,
  },
})

export default store
