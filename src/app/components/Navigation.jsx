'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [hoveredLink, setHoveredLink] = useState(null);

  const linkStyle = {
    textDecoration: 'none',
    color: '#333',
    fontWeight: 'bold',
    padding: '8px 12px',
    borderRadius: '4px',
    transition: 'background-color 0.3s'
  };

  const getLinkStyle = (path) => ({
    ...linkStyle,
    backgroundColor: hoveredLink === path ? '#e0e0e0' : 'transparent'
  });

  return (
    <nav style={{ 
      display: 'flex', 
      gap: '15px', 
      padding: '20px', 
      backgroundColor: '#f0f0f0',
      borderBottom: '1px solid #ddd',
      flexWrap: 'wrap'
    }}>
      <Link 
        href="/" 
        style={getLinkStyle('/')}
        onMouseEnter={() => setHoveredLink('/')}
        onMouseLeave={() => setHoveredLink(null)}
      >
        Home
      </Link>
      <Link 
        href="/about" 
        style={getLinkStyle('/about')}
        onMouseEnter={() => setHoveredLink('/about')}
        onMouseLeave={() => setHoveredLink(null)}
      >
        About
      </Link>
      <Link 
        href="/todolist" 
        style={getLinkStyle('/todolist')}
        onMouseEnter={() => setHoveredLink('/todolist')}
        onMouseLeave={() => setHoveredLink(null)}
      >
        Todolist
      </Link>
      <Link 
        href="/user" 
        style={getLinkStyle('/user')}
        onMouseEnter={() => setHoveredLink('/user')}
        onMouseLeave={() => setHoveredLink(null)}
      >
        User
      </Link>
      <Link 
        href="/service" 
        style={getLinkStyle('/service')}
        onMouseEnter={() => setHoveredLink('/service')}
        onMouseLeave={() => setHoveredLink(null)}
      >
        Service
      </Link>
      <Link 
        href="/product" 
        style={getLinkStyle('/product')}
        onMouseEnter={() => setHoveredLink('/product')}
        onMouseLeave={() => setHoveredLink(null)}
      >
        Product
      </Link>
    </nav>
  );
}