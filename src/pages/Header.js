import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
function Header() {
  return (
     <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">BIT</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to='/'>Home</Nav.Link>
            <Nav.Link as={Link} to='/products'>Products</Nav.Link>
            <Nav.Link as={Link} to='/service'>Service</Nav.Link>
             <Nav.Link as={Link} to='/clients'>Clients</Nav.Link>
              <Nav.Link as={Link} to='/portfolio'>Portfolio</Nav.Link>
              <Nav.Link as={Link} to='/counter'>Counter</Nav.Link>
               <Nav.Link as={Link} to='/themeToggle'>ThemeToggle</Nav.Link>
          </Nav>
        </Container>
      </Navbar> 
      </>
  )
}

export default Header
