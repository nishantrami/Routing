import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import Logo from '../../public/logo.png.webp'
import '../App.css'
export default function Header() {
  return (
    <>
      <Navbar expand="lg" className="nav">
        <Container fluid>
          <Navbar.Brand><Link to="/"><img src={Logo} /></Link></Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="mx-auto my-2 my-lg-0 justify-content-center flex-grow-1 pe-3"
              style={{ maxHeight: '250px', fontSize: '18px' }}
              navbarScroll
            >
              <Nav.Link ><Link to="/" className='link Active'>Home</Link></Nav.Link>
              <Nav.Link ><Link to="/shop" className='link'>Shop</Link></Nav.Link>
              <Nav.Link ><Link to="/about" className='link'>About Us</Link></Nav.Link>
              <Nav.Link ><Link to="/blog" className='link'>Blog</Link></Nav.Link>
              <Nav.Link ><Link to="/contact" className='link'>Contact</Link></Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  )
}
