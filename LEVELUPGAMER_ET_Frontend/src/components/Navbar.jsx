import { Container, Nav, Navbar, Offcanvas } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../assets/img/LEVEL-UPGAMER-Logo.png';
import IconoCarrito from '../assets/img/carrito.png';
import '../index.css';
import { useEffect, useState } from 'react';

function NavBar() {
    const [usuario, setUsuario] = useState(null);
    const [hoveredItem, setHoveredItem] = useState(null);
    const [showOffcanvas, setShowOffcanvas] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        try {
            const raw = localStorage.getItem('usuario');
            setUsuario(raw ? JSON.parse(raw) : null);
        } catch {
            setUsuario(null);
        }
        setShowOffcanvas(false);
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        setUsuario(null);
        navigate('/login');
    };

    const esAdmin = ['ADMIN', 'ROLE_ADMIN'].includes(
        String(usuario?.rolUsuario ?? '').trim().toUpperCase()
    );

    const esVendedor = ['VENDEDOR', 'ROLE_VENDEDOR'].includes(
        String(usuario?.rolUsuario ?? '').trim().toUpperCase()
    );

    const hoverScaleStyle = (key, extra = {}) => ({
        transition: 'transform 0.2s ease, opacity 0.2s ease, filter 0.2s ease',
        transform: hoveredItem === key ? 'scale(1.06)' : 'scale(1)',
        opacity: hoveredItem === key ? 1 : 0.92,
        cursor: 'pointer',
        ...extra,
    });

    const navItems = [
        { key: 'inicio', to: '/', label: 'Inicio', visible: true },
        { key: 'productos', to: '/productos', label: 'Productos', visible: true },
        { key: 'blogs', to: '/blogs', label: 'Blogs', visible: true },
        { key: 'nosotros', to: '/nosotros', label: 'Nosotros', visible: true },
        { key: 'contacto', to: '/contacto', label: 'Contacto', visible: true },
        { key: 'admin', to: '/admin/home', label: 'Admin Dashboard', visible: esAdmin },
        { key: 'vendedor', to: '/vendedor/home', label: 'Vendedor Dashboard', visible: esVendedor },
    ];

    return (
        <Navbar expand={false} className="navbar custom-navbar-background">
            <Container fluid className='custom-navbar position-relative'>
                <div
                    onMouseEnter={() => {
                        setHoveredItem('toggle');
                        setShowOffcanvas(true);
                    }}
                    onMouseLeave={() => setHoveredItem(null)}
                    style={hoverScaleStyle('toggle', { display: 'inline-block' })}
                >
                    <Navbar.Toggle
                        aria-controls="basic-navbar-nav"
                        onClick={() => setShowOffcanvas((prev) => !prev)}
                    />
                </div>

                <Navbar.Brand
                    as={Link}
                    to="/"
                    className="position-absolute start-50 top-50 translate-middle m-0 p-0"
                    onMouseEnter={() => setHoveredItem('logo')}
                    onMouseLeave={() => setHoveredItem(null)}
                    style={hoverScaleStyle('logo', {
                        transform: hoveredItem === 'logo'
                            ? 'translate(-50%, -50%) scale(1.05)'
                            : 'translate(-50%, -50%) scale(1)',
                    })}
                >
                    <img src={Logo} alt="Logo" className='navbar-logo' />
                </Navbar.Brand>

                <div className="ms-auto d-flex align-items-center">
                    <Link
                        to="/carrito"
                        className="text-decoration-none"
                        onMouseEnter={() => setHoveredItem('carrito')}
                        onMouseLeave={() => setHoveredItem(null)}
                        style={hoverScaleStyle('carrito', { marginRight: '1vw' })}
                    >
                        <img
                            src={IconoCarrito}
                            alt="Carrito"
                            style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                        />
                    </Link>

                    <Link
                        to="/perfil"
                        className="text-decoration-none"
                        aria-label="Perfil"
                        title="Perfil"
                        onMouseEnter={() => setHoveredItem('perfil')}
                        onMouseLeave={() => setHoveredItem(null)}
                        style={hoverScaleStyle('perfil', {
                            marginRight: '3vw',
                            color: hoveredItem === 'perfil' ? '#ffd166' : 'white',
                        })}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="40"
                            height="40"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                        </svg>
                    </Link>
                </div>

                <Navbar.Offcanvas
                    show={showOffcanvas}
                    onHide={() => setShowOffcanvas(false)}
                    onMouseLeave={() => setShowOffcanvas(false)}
                    aria-labelledby="offcanvasNavbarLabel"
                    placement="start"
                    className="custom-navbar-sidebar"
                >
                    <Offcanvas.Header closeButton closeVariant="white">
                        <Offcanvas.Title className="fuzzy-bubbles-bold offcanvas-title text-center w-100 mb-0">
                            <strong>Level-Up Gamer</strong>
                        </Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <hr
                            style={{
                                border: "none",
                                height: 3,
                                backgroundColor: "white",
                                width: "100%",
                                marginTop: 0
                            }}
                        />

                        <Nav className="justify-content-end flex-grow-1 pe-3">
                            <p className='fuzzy-bubbles-bold' style={{ fontSize: 18 }}>
                                Menu
                            </p>
                            {navItems
                                .filter((item) => item.visible)
                                .map((item) => (
                                    <Nav.Link
                                        key={item.key}
                                        as={Link}
                                        to={item.to}
                                        onMouseEnter={() => setHoveredItem(item.key)}
                                        onMouseLeave={() => setHoveredItem(null)}
                                        style={{
                                            transition: 'transform 0.2s ease, padding-left 0.2s ease, opacity 0.2s ease',
                                            transform: hoveredItem === item.key ? 'scale(1.03)' : 'scale(1)',
                                            paddingLeft: hoveredItem === item.key ? '12px' : '0px',
                                            opacity: hoveredItem === item.key ? 1 : 0.9,
                                        }}
                                    >
                                        ⭑ <u> {item.label}</u>
                                    </Nav.Link>
                                ))}
                        </Nav>

                        <div className="mt-auto text-center">
                            <p className="fuzzy-bubbles-regular mb-0" style={{ opacity: 0.5, marginTop: '5rem', fontSize: '12px' }}>
                                &copy; 2026 | Level-Up Gamer
                            </p>
                        </div>

                        {usuario && (
                            <div className='account-logout-container'>
                                <Link
                                    className='account-logout-container__text'
                                    onClick={handleLogout}
                                    to="/"
                                    onMouseEnter={() => setHoveredItem('logout')}
                                    onMouseLeave={() => setHoveredItem(null)}
                                    style={hoverScaleStyle('logout')}
                                >
                                    Cerrar sesión
                                </Link>
                            </div>
                        )}
                    </Offcanvas.Body>
                </Navbar.Offcanvas>
            </Container>
        </Navbar>
    );
}

export default NavBar;