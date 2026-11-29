import React, { useEffect } from "react";
import { useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Offcanvas from "react-bootstrap/Offcanvas";
// import logo from "../../assets/images/logo.png";
import { IoCallOutline } from "react-icons/io5";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { LuLogOut } from "react-icons/lu";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IoMdHome } from "react-icons/io";
import { FaInfoCircle } from "react-icons/fa";
import { RiChatSearchFill } from "react-icons/ri";
import { RiContactsBook3Fill } from "react-icons/ri";
import { IoMdContact } from "react-icons/io";
import { IoLogOut } from "react-icons/io5";

import "./Header.css";

export const Header = () => {
  const location = useLocation();
  const pathName = location.pathname;
  const navigate= useNavigate();


  // Add state to control offcanvas visibility
  const [show, setShow] = useState(false);
  const [activeMenu, setActiveMenu] = useState(pathName || "/");
  useEffect(() => {
    setActiveMenu(pathName);
  }, [pathName]);
  // Handlers for closing and toggling the sidebar
  const handleClose = () => setShow(false);
  const handleToggle = () => setShow(!show);
  // logout modal
  const [logoutshow, setLogoutShow] = useState(false);

  const handleLogoutClose = () => setLogoutShow(false);
  const handleLogoutShow = () => setLogoutShow(true);

  const handleLogout=()=>{
    localStorage.clear();
    navigate("/");

  }
  return (
    <div>
      <Navbar expand="lg" className="headerContainer" sticky="top">
        <Container>
          {/* Update the toggle to use your custom handler */}
          <Navbar.Toggle
            aria-controls={`offcanvasNavbar-expand-lg`}
            onClick={handleToggle}
          />
          <Navbar.Brand href="/" className="navLogo">
            Tours and Travel
          </Navbar.Brand>
          <Navbar.Offcanvas
            id={`offcanvasNavbar-expand-lg`}
            aria-labelledby={`offcanvasNavbarLabel-expand-lg`}
            placement="start"
            show={show}
            onHide={handleClose}
            className="customOffcanvasBelowHeader"
          >
            <Offcanvas.Header closeButton>
              <Offcanvas.Title id={`offcanvasNavbarLabel-expand-lg`}>
                {/* <img src={logo}/> */}
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="justify-content-center flex-grow-1 pe-3">
                {/* Add onClick to close sidebar when links are clicked */}
                <Nav.Link
                  href="/"
                  className={activeMenu === "/" ? "activeMenu" : "nav-link"}
                >
                  <span className="me-1 d-lg-none">
                    <IoMdHome />
                  </span>
                  Home
                </Nav.Link>
                <Nav.Link
                  href="/about"
                  className={
                    activeMenu === "/about" ? "activeMenu" : "nav-link"
                  }
                >
                  <span className="me-1 d-lg-none">
                    <FaInfoCircle />
                  </span>
                  About Us
                </Nav.Link>
                <Nav.Link
                  href="/explore-view-more"
                  className={
                    activeMenu === "/explore-view-more"
                      ? "activeMenu"
                      : "nav-link"
                  }
                >
                  <span className="me-1 d-lg-none">
                    <RiChatSearchFill />
                  </span>
                  Explore
                </Nav.Link>

                <Nav.Link
                  href="/contact-us"
                  className={
                    activeMenu === "/contact-us" ? "activeMenu" : "nav-link"
                  }
                >
                  <span className="me-1 d-lg-none">
                    <RiContactsBook3Fill />
                  </span>
                  Contact Us
                </Nav.Link>
                <Nav.Link
                  href="/profile"
                  className={`nav-link d-lg-none ${activeMenu === "/profile" ? "profile" : ""}`}
                >
                  <span className="me-1 d-lg-none">
                    <IoMdContact />
                  </span>
                  Profile
                </Nav.Link>
                <Nav.Link
                  onClick={() => {
                    handleClose();
                    handleLogoutShow();
                  }}
                  className="d-lg-none"
                >
                  <span className="me-1 d-lg-none">
                    <IoLogOut />
                  </span>
                  Logout
                </Nav.Link>
              </Nav>
              <Nav className="d-flex align-items-center gap-3">
                <Link to="/profile">
                  <div className="profileIcon">
                    <CgProfile />
                  </div>
                </Link>
                <div className="logoutIcon" onClick={handleLogoutShow}>
                  <LuLogOut />
                </div>
                {/* <div>
                <button  className="btnLogout">Logout</button>
              </div> */}
              </Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>
      {/* logout modal  */}
      <Modal
        show={logoutshow}
        onHide={handleLogoutClose}
        centered
        className="logoutModal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Logout Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you about to log out of your account?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleLogoutClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleLogout}>
            Logout
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
