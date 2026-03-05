import React from 'react'
import { Navbar, Container, Nav } from "react-bootstrap";
import { propTypes } from 'react-bootstrap/esm/Image';

export default function Header1(props) {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">{props.title}
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">About</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  )
}

Header1.defaultProps = {
  title: "My title"
}


Header1.proptypes = {
  title: propTypes.string
}
