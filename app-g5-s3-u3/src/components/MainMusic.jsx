import { Button, Col, Container, Row } from "react-bootstrap"
import a1 from "../assets/images/1a.png"
import b1 from "../assets/images/1b.png"
import a2 from "../assets/images/2a.png"
import b2 from "../assets/images/2b.png"
import c2 from "../assets/images/2c.png"
import d2 from "../assets/images/2d.png"
import e2 from "../assets/images/2e.png"
import { IoIosArrowForward } from "react-icons/io"
import MyMusic from "./MyMusic"

const MainMusic = () => {
  return (
    <Container fluid className="bg-black px-3 px-md-5 py-5">
      <Row>
        <Col>
          <h1 className=" text-light fs">Novità</h1>
          <hr className=" text-secondary" />
          <section className=" d-flex text-secondary justify-content-between">
            <div>
              <p className=" fw-semibold mb-1">NUOVA STAZIONE RADIO</p>
              <p className=" fs-5">
                Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill
              </p>
            </div>
            <div>
              <p className=" fw-semibold mb-1">NUOVA STAZIONE RADIO</p>
              <p className=" fs-5">
                Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill
              </p>
            </div>
          </section>
          <div className="d-flex gap-3 mt-4">
            <img
              src={a1}
              alt="a1"
              className="rounded-4"
              style={{ width: "50%", maxWidth: "700px", height: "auto" }}
            />
            <img
              src={b1}
              alt="a1"
              className="rounded-4"
              style={{ width: "50%", maxWidth: "700px", height: "auto" }}
            />
          </div>
          <h4 className=" text-light mt-5 pt-2 mb-4">
            Nuovi episodi radio{" "}
            <IoIosArrowForward className=" text-secondary" />
          </h4>
          <div className=" d-flex gap-4 text-light">
            <div>
              <img
                src={a2}
                alt="a2"
                className=" rounded-3"
                style={{ width: "100%", maxWidth: "264px", height: "auto" }}
              />
              <p className=" mt-1 fw-semibold">Prólogo con abuelo</p>
            </div>
            <div>
              <img
                src={b2}
                alt="b2"
                className=" rounded-3"
                style={{ width: "100%", maxWidth: "264px", height: "auto" }}
              />
              <p className=" mt-1 fw-semibold">The Wanderer</p>
            </div>
            <div>
              <img
                src={c2}
                alt="c2"
                className=" rounded-3"
                style={{ width: "100%", maxWidth: "264px", height: "auto" }}
              />
              <p className=" mt-1 fw-semibold">Michael Bublè & Carly Pearce</p>
            </div>
            <div>
              <img
                src={d2}
                alt="d2"
                className=" rounded-3"
                style={{ width: "100%", maxWidth: "264px", height: "auto" }}
              />
              <p className=" mt-1 fw-semibold">
                Stephan Moccio: The Zane lowe <br /> Interview
              </p>
            </div>
            <div>
              <img
                src={e2}
                alt="e2"
                className=" rounded-3"
                style={{ width: "100%", maxWidth: "264px", height: "auto" }}
              />
              <p className=" mt-1 fw-semibold">
                Chart Spotlight: Julia Michaels
              </p>
            </div>
          </div>
          <MyMusic />
          <h4 className=" text-light mt-5 pt-2 mb-4">Altro da esplorare</h4>
          <div className="row g-3">
            {" "}
            {/* 'row' crea la griglia, 'g-3' gestisce il gap tra i bottoni */}
            {/* Ogni colonna è 'col-12' (100% su mobile) e 'col-md-4' (1/3 su desktop) */}
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                Esplora per genere
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                WorldWide
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                Video musicali
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                Decenni
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                Classifiche
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                Nuovi artisti
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                Attività e stati d'animo
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                Audio spaziale
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            <div className="col-12 col-md-4">
              <Button className="w-100 h-100 bg-dark text-danger border-0 rounded-3 px-3 py-3 d-flex align-items-center justify-content-between fw-semibold">
                Hit del passato
                <IoIosArrowForward className="text-danger" />
              </Button>
            </div>
            {/* ... Continua con gli altri bottoni seguendo lo stesso schema col-12 col-md-4 ... */}
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default MainMusic
