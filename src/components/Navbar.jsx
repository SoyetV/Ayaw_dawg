import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Compass, MessageCircle, User, Menu, X, Bell } from 'lucide-react';
import { ME } from '../data/seed';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { to: '/',         icon: <Home size={18}/>,          label: 'Feed' },
    { to: '/discover', icon: <Compass size={18}/>,       label: 'Discover' },
    { to: '/messages', icon: <MessageCircle size={18}/>, label: 'Messages', badge: 3 },
  ];

  return (
    <nav className={styles.nav}>
      <button className={styles.logo} onClick={() => navigate('/')}>
        <span className={styles.logoPaw}>🐾</span>
        <span className={styles.logoText}>PawMatch</span>
      </button>

      <div className={`${styles.links} ${open ? styles.open : ''}`}>
        {links.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            onClick={() => setOpen(false)}
          >
            {l.icon}
            <span>{l.label}</span>
            {l.badge && <span className={styles.badge}>{l.badge}</span>}
          </NavLink>
        ))}

        <div className={styles.divider} />

        <button className={styles.notif}>
          <Bell size={18} />
        </button>

        <NavLink
          to="/profile/me"
          className={({ isActive }) => `${styles.avatarLink} ${isActive ? styles.active : ''}`}
          onClick={() => setOpen(false)}
        >
          <img src={ME.avatar} alt={ME.name} className={styles.avatar} />
          <span>{ME.name}</span>
        </NavLink>
      </div>

      <button className={styles.hamburger} onClick={() => setOpen(o => !o)}>
        {open ? <X size={22}/> : <Menu size={22}/>}
      </button>
    </nav>
  );
}
