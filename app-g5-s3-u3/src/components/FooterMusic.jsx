import { Col, Container, Row } from "react-bootstrap"

const FooterMusic = () => {
  return (
    <Container fluid className=" bg-dark">
      <Row>
        <Col className=" p-0 my-4 mx-5">
          <h6 className=" text-light">
            Italia<span className=" text-secondary mx-3">|</span>
            <span className=" text-secondary">English(UK)</span>
          </h6>
          <div className=" mt-5">
            <p className=" text-secondary">
              Copyright © 2024 <span className=" text-light">Apple Inc.</span>{" "}
              Tutti i diritti riservati
            </p>
            <ul className=" list-unstyled d-flex gap-3 flex-wrap">
              <li className=" border-end border-secondary pe-3">
                <a href="#" className=" text-decoration-none text-light">
                  Condizioni dei servizi internet
                </a>
              </li>
              <li className=" border-end border-secondary pe-3">
                <a href="#" className=" text-decoration-none text-light">
                  Apple Music e privacy
                </a>
              </li>
              <li className=" border-end border-secondary pe-3">
                <a href="#" className=" text-decoration-none text-light">
                  Avviso sui Cookie
                </a>
              </li>
              <li className=" border-end border-secondary pe-3">
                <a href="#" className=" text-decoration-none text-light">
                  Supporto
                </a>
              </li>
              <li className=" pe-3">
                <a href="#" className=" text-decoration-none text-light">
                  Feedback
                </a>
              </li>
            </ul>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default FooterMusic
