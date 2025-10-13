import React, { useState, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, FormControl, NavDropdown, Container, Card, Button, Row, Col } from "react-bootstrap";
import { FaUser, FaSearch, FaShoppingCart, FaBars, FaBolt, FaTag, FaTruck } from "react-icons/fa"; // Added icons for banners
import "../styles/LandingPage.css"; // CSS file will also need small updates
import tv from '../assets/images/download.jpg';
import shirt from '../assets/images/shirt.jpg';
import ac from '../assets/images/ac.jpg';
import cyc from '../assets/images/cyc.jpg';
import cup from '../assets/images/cup.jpg';
import toy from '../assets/images/toy.jpg';
import AuthContext from "../context/AuthProvider";

const LandingPage = () => {
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const productsRef = useRef();

  const handleLoginDropdownToggle = () => setIsLoginDropdownOpen(!isLoginDropdownOpen);

  const products = {
    electronics:   { key: 'electronics',   displayName: "Electronics",     name: "Smart LED Television", image: tv,    price: "₹29,999", path: "/products" },
    fashion:       { key: 'fashion',       displayName: "Fashion",         name: "Men's Casual Shirt",   image: shirt, price: "₹1,299",  path: "/products" },
    homeFurniture: { key: 'homeFurniture', displayName: "Home & Furniture",  name: "Wooden Cupboard",      image: cup,   price: "₹14,999", path: "/products" },
    appliances:    { key: 'appliances',    displayName: "Appliances",      name: "Split Air Conditioner", image: ac,    price: "₹34,999", path: "/products" },
    beautyToys:    { key: 'beautyToys',    displayName: "Beauty & Toys",   name: "Plush Toy",            image: toy,   price: "₹799",    path: "/products" },
    cycles:        { key: 'cycles',        displayName: "Cycles",          name: "Ladybird Cycle",       image: cyc,   price: "₹4,999",  path: "/products" },
  };

  const handleCategoryClick = categoryKey => {
    setSelectedCategory(categoryKey);
    setSearchQuery("");
    productsRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchChange = e => {
    setSearchQuery(e.target.value);
    setSelectedCategory(null);
    if (e.target.value) productsRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleGetStartdBtnClick =()=>{
    if(auth?.accessToken){
      navigate('/products');
    }else{
      navigate('/login');
    }
  }

  const filteredProducts = () => {
    const productList = Object.values(products);

    if (searchQuery) {
      return productList.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (selectedCategory) {
      return productList.filter(p => p.key === selectedCategory);
    }
    return productList;
  };

  const PromoBanners = () => (
    <Container className="promo-banners my-4">
      <Row className="text-center g-3">
        <Col md={4}>
          <div className="promo-card bg-info text-white p-3 rounded shadow-sm">
            <FaBolt size={24} className="mb-2" />
            <h5 className="fw-bold">Flash Sales Today</h5>
            <p className="mb-0">Up to 70% Off on Electronics!</p>
          </div>
        </Col>
        <Col md={4}>
          <div className="promo-card bg-success text-white p-3 rounded shadow-sm">
            <FaTag size={24} className="mb-2" />
            <h5 className="fw-bold">New User Special</h5>
            <p className="mb-0">Get ₹500 off your first purchase.</p>
          </div>
        </Col>
        <Col md={4}>
          <div className="promo-card bg-primary text-white p-3 rounded shadow-sm">
            <FaTruck size={24} className="mb-2" />
            <h5 className="fw-bold">Fast & Free Delivery</h5>
            <p className="mb-0">Applicable on orders above ₹1,999.</p>
          </div>
        </Col>
      </Row>
    </Container>
  );

  return (
    <div className="landing-page-container">
      {/* 1. Navbar: Dark and professional */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-lg">
        <Container fluid className="px-4">
          <Navbar.Brand as={Link} to="/" className="logo fs-3 fw-bold text-warning">QUITQ</Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav"><FaBars /></Navbar.Toggle>
          
          <Navbar.Collapse id="responsive-navbar-nav">
            <div className="d-flex align-items-center mx-auto my-2 my-lg-0 w-50">
                <FormControl
                  type="search"
                  placeholder="Search products by name..."
                  className="search-input-modern rounded-pill"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <Button variant="outline-warning" className="ms-2 rounded-pill d-none d-lg-inline-block">
                    <FaSearch />
                </Button>
            </div>

            <Nav className="ms-auto nav-links-modern">
              <Nav.Link as={Link} to="/cart" className="me-3">
                <FaShoppingCart className="me-1" size={20} /> Cart
              </Nav.Link>

              <NavDropdown
                title={<><FaUser className="me-1" size={20} />Account</>}
                id="login-dropdown"
                show={isLoginDropdownOpen}
                onToggle={handleLoginDropdownToggle}
                align="end"
              >
                <NavDropdown.Item as={Link} to="/register" onClick={() => setIsLoginDropdownOpen(false)}>Sign Up</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/login" onClick={() => setIsLoginDropdownOpen(false)}>Login</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item>My Orders</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 2. Categories Bar: Sticky and clear */}
      <div className="categories-bar shadow-sm py-2">
        <Container fluid>
          <div className="d-flex flex-row overflow-auto justify-content-lg-between justify-content-start category-scroll-container">
            {Object.values(products).map(prod => (
              <Button
                key={prod.key}
                variant={selectedCategory === prod.key ? "warning" : "light"}
                onClick={() => handleCategoryClick(prod.key)}
                className="category-button text-nowrap mx-2 my-1 border-0 fw-bold"
              >
                {prod.displayName}
              </Button>
            ))}
          </div>
        </Container>
      </div>

      {/* 3. Hero Section: Simple, welcoming text banner */}
      <section className="hero-simple text-center pt-5 pb-4 border-bottom border-warning">
        <Container>
          <h1 className="display-5 fw-bolder text-dark">Welcome to QUITQ! Your Daily Dose of Deals.</h1>
          <p className="lead text-muted">
            Explore millions of products across all categories. **Sign up today** for exclusive offers!
          </p>
          <Button 
            variant="primary" 
            className="cta-button-modern mt-2" 
            onClick={handleGetStartdBtnClick}
          >
            Get Started Now
          </Button>
        </Container>
      </section>

      {/* 4. Promotional Banners: New content section */}
      <PromoBanners />

      {/* 5. Products Section: Main content grid */}
      <section className="products py-5 bg-light" ref={productsRef}>
        <Container>
          <h2 className="text-center mb-5 fw-bold text-dark">
            {selectedCategory ? `${products[selectedCategory]?.displayName} Picks` : "Top Featured Products"}
          </h2>
          <Row xs={1} md={2} lg={3} xl={4} className="g-4">
            {filteredProducts().length > 0 ? (
              filteredProducts().map((product, i) => (
                <Col key={i}>
                  <Card className="product-card-modern h-100 shadow-sm border-0 transition-300">
                    <div className="card-img-container">
                      <Card.Img 
                        variant="top" 
                        src={product.image} 
                        alt={product.name} 
                        className="card-img-top-modern"
                      />
                    </div>
                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="fw-bold text-truncate">{product.name}</Card.Title>
                      <Card.Text className="fs-5 fw-bolder text-danger mt-auto">{product.price}</Card.Text>
                      <Button 
                        variant="primary" 
                        className="mt-2" 
                        onClick={() => navigate(product.path)}
                      >
                        View Details
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            ) : (
              <Col xs={12} className="text-center">
                <p className="fs-4 text-muted">No products found matching your criteria. Try another search!</p>
              </Col>
            )}
          </Row>
        </Container>
      </section>

      {/* 6. Footer: Dark and structured */}
      <footer className="footer-modern bg-dark text-light py-5">
        <Container>
          <Row>
            <Col md={4} className="mb-4 mb-md-0">
              <h5 className="text-warning fw-bold">About QUITQ</h5>
              <p className="text-light-50">The ultimate e-commerce experience. Built with passion and a lot of caffeine. We aim to deliver quality products globally.</p>
            </Col>
            <Col md={3} className="mb-4 mb-md-0">
              <h5 className="fw-bold">Quick Links</h5>
              <ul className="list-unstyled">
                <li><Link to="/products" className="text-light text-decoration-none">Products</Link></li>
                <li><Link to="/about" className="text-light text-decoration-none">About Us</Link></li>
                <li><Link to="/contact" className="text-light text-decoration-none">Contact</Link></li>
              </ul>
            </Col>
            <Col md={5}>
              <h5 className="fw-bold">Contact Us</h5>
              <p>Email: <a href="mailto:support@quitq.com" className="text-light text-decoration-none">support@quitq.com</a></p>
              <p>Phone: +91 123 456 7890</p>
              <p>Address: 123 Ecom Tower, Mumbai, India</p>
            </Col>
          </Row>
        </Container>
        <div className="footer-bottom-modern text-center pt-3 mt-4 border-top border-secondary">
          <p className="mb-0 text-muted small">©️ {new Date().getFullYear()} QUITQ. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;