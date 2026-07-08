import { NavLink } from 'react-router-dom';
import logo from "../assets/logo.jpeg"

const navigationItems = [
  { label: 'Home', path: '/' },
  { label: 'Success Stories', path: '/success-stories' },
  { label: 'Live Projects', path: '/live-projects' },
  { label: 'Video Testimonials', path: '/video-testimonials' },
  { label: 'Event', path: '/event' },
  { label: 'Technologies', path: '/technologies' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Login', path: '/login' },
  ];

function Navbar() {
  return (
    <header className="navbar-header">
      <nav className="navbar-container" aria-label="Main navigation">
        <NavLink className="navbar-brand" to="/">
          <img className="logo"src={logo} alt=""/>
          <span>SmartLogix AI</span>
        </NavLink>
        <div className="navbar-links">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              className={({ isActive }) =>
                isActive ? 'navbar-link navbar-link-active' : 'navbar-link'
              }
              to={item.path}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
