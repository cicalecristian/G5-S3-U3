import { Col, Container, Row } from "react-bootstrap"
import NavMusic from "./components/NavMusic"
import MainMusic from "./components/MainMusic"
import SideMusic from "./components/SideMusic"
import FooterMusic from "./components/FooterMusic"
import store from "./redux/store/test.js"
import { Provider } from "react-redux"

function App() {
  return (
    <Provider store={store}>
      <Container fluid className="p-0">
        <Row>
          <Col lg={2} className=" p-0">
            <SideMusic />
          </Col>
          <Col lg={10} className="p-0">
            <NavMusic />
            <MainMusic />
            <FooterMusic />
          </Col>
        </Row>
      </Container>
    </Provider>
  )
}

export default App
