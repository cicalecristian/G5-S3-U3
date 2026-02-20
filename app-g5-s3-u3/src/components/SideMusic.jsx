import { Col, Container, Row } from "react-bootstrap"
import musicLogo from "../assets/logos/music.svg"
import { IoIosSearch } from "react-icons/io"
import { GoHome } from "react-icons/go"
import { IoGridOutline } from "react-icons/io5"
import { IoRadio } from "react-icons/io5"

const SideMusic = () => {
  return (
    <Container fluid>
      <Row>
        <Col
          className=" bg-dark d-none d-lg-block px-4 border-end border-secondary ps-5 min-vh-100"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            height: "100vh",
            width: "16.2%",
          }}
        >
          <img
            src={musicLogo}
            alt="musiclogo"
            className="mt-4"
            style={{ filter: "invert(1)", width: "100px" }}
          />
          <label className="d-flex align-items-center bg-dark border border-secondary rounded px-2 py-1 mt-5 w-100">
            <IoIosSearch className="text-danger fs-5 me-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Cerca"
              className="border-0 bg-dark text-secondary flex-grow-1 flex-shrink-1"
              style={{ minWidth: 0 }}
            />
          </label>
          <div className=" d-flex flex-column text-light py-3 my-4 gap-2">
            <span className=" fs-5 rounded-2">
              <GoHome className=" text-danger fs-3 me-2" />
              Home
            </span>
            <span className=" fs-5 rounded-2">
              <IoGridOutline className=" text-danger fs-3 me-2" />
              Novita
            </span>
            <span className=" fs-5 rounded-2">
              <IoRadio className=" text-danger fs-3 me-2" />
              Radio
            </span>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default SideMusic
