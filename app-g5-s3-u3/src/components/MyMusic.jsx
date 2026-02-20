import { Alert, Col, Container, Row, Spinner } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { getArtistAction } from "../redux/actions/test.js"
import { IoIosArrowForward } from "react-icons/io"

const MyMusic = () => {
  const dispatch = useDispatch()

  const songs = useSelector((state) => state.artist.songs)
  const loading = useSelector((state) => state.artist.loading)
  const error = useSelector((state) => state.artist.error)

  useEffect(() => {
    dispatch(getArtistAction("Geolier"))
  }, [dispatch])

  return (
    <Container className="bg-black px-3 px-md-5 py-5">
      <Row>
        <Col>
          <h4 className=" text-light mt-5 pt-2 mb-4">
            Nuove uscite <IoIosArrowForward className=" text-secondary" />
          </h4>
          <div className=" d-flex gap-4 text-light flex-wrap row-cols-6 justify-content-between">
            {loading && (
              <Spinner
                variant="danger"
                animation="border"
                className=" text-center"
              ></Spinner>
            )}
            {error && <Alert>Errore nel caricamento</Alert>}

            {songs.slice(0, 10).map((song) => (
              <div key={song.id} className=" flex-grow-1">
                <img
                  src={song.album.cover_medium}
                  alt="cover"
                  className="rounded-3"
                  style={{ width: "100%", maxWidth: "300px", height: "auto" }}
                />
                <p className="mt-2 text-light fw-semibold mb-0">{song.title}</p>
                <p className="text-secondary">{song.artist.name}</p>
              </div>
            ))}
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default MyMusic
