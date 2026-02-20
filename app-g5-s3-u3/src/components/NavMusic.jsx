import { Navbar, Container, Button, Nav } from "react-bootstrap"
import appleLogo from "../assets/logos/apple.svg"
import {
  TbPlayerPlayFilled,
  TbPlayerTrackPrevFilled,
  TbPlayerTrackNextFilled,
} from "react-icons/tb"
import { FaShuffle, FaUser } from "react-icons/fa6"
import { RxLoop } from "react-icons/rx"
import { IoVolumeMediumSharp } from "react-icons/io5"

const NavMusic = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="w-100 px-3">
      <Container
        fluid
        className="d-flex align-items-center justify-content-between p-0"
      >
        <div className="d-flex align-items-center gap-3 text-secondary fs-5">
          <FaShuffle style={{ width: "12px" }} />
          <TbPlayerTrackPrevFilled style={{ width: "18px" }} />
          <TbPlayerPlayFilled className="fs-4 text-light" />
          <TbPlayerTrackNextFilled style={{ width: "18px" }} />
          <RxLoop style={{ width: "12px" }} />
        </div>
        <div className="position-absolute start-50">
          <img
            src={appleLogo}
            alt="appleLogo"
            style={{ filter: "invert(1)", width: "20px" }}
          />
        </div>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="d-lg-none py-3 border-top border-secondary mt-2">
            <Nav.Link href="#home" className="text-light">
              Home
            </Nav.Link>
            <Nav.Link href="#audio" className="text-light">
              Novità
            </Nav.Link>
            <Nav.Link href="#radio" className="text-light">
              Radio
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <div className="d-flex align-items-center gap-2">
          <div className="d-none d-lg-flex align-items-center me-3">
            <IoVolumeMediumSharp className="text-secondary me-2" />
            <input type="range" min="0" max="100" defaultValue="50" disabled />
          </div>

          <Button className=" d-none d-md-block bg-danger border-0 fw-semibold d-flex align-items-center gap-2 px-3 py-1">
            <FaUser /> <span className="d-none d-sm-inline">Accedi</span>
          </Button>
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className="border-0 shadow-none"
          />
        </div>
      </Container>
    </Navbar>
  )
}

export default NavMusic
