import { Link, Outlet } from 'react-router-dom';
import { ShieldCheck, ShoppingCart, Menu } from 'lucide-react';

export function Layout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'var(--white)',
        borderBottom: '1px solid var(--gray-100)'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '72px'
          }}>
            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'var(--primary)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <ShieldCheck size={22} color="white" />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gray-900)' }}>
                Lice B Gone
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex" style={{ alignItems: 'center', gap: '32px' }}>
              <Link to="/products" className="nav-link">Products</Link>
              <a href="/#how-it-works" className="nav-link">How It Works</a>
              <a href="/#reviews" className="nav-link">Reviews</a>
              <a href="/#faq" className="nav-link">FAQ</a>
              <Link to="/products/institutional" className="nav-link">Institutions</Link>
              <Link to="/products" className="btn-primary" style={{ padding: '10px 20px' }}>
                <ShoppingCart size={16} />
                Shop Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              style={{
                padding: '8px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                borderRadius: '8px'
              }}
            >
              <Menu size={24} color="var(--gray-700)" />
            </button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{ background: 'var(--gray-900)', color: 'var(--white)', padding: '80px 0 40px' }}>
        <div className="container">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div style={{ gridColumn: 'span 2' }}>
              <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', marginBottom: '24px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'var(--primary)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <ShieldCheck size={22} color="white" />
                </div>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--white)' }}>
                  Lice B Gone
                </span>
              </Link>
              <p style={{ color: 'var(--gray-400)', maxWidth: '340px', lineHeight: '1.7', marginBottom: '24px', fontSize: '0.9375rem' }}>
                Safe Effective Alternatives, Inc. has been the leader in pesticide-free lice treatment for over 25 years. Trusted by families nationwide.
              </p>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(42, 157, 143, 0.15)',
                color: '#6ee7b7',
                padding: '10px 18px',
                borderRadius: '100px',
                fontSize: '0.875rem',
                fontWeight: 600
              }}>
                Free Shipping on All Orders
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 style={{ color: 'var(--gray-300)', fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '24px' }}>
                Products
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <li><Link to="/products" style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.9375rem', transition: 'color 0.2s' }}>All Products</Link></li>
                <li><Link to="/products/personal" style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.9375rem' }}>Personal Size</Link></li>
                <li><Link to="/products/family" style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.9375rem' }}>Family Size</Link></li>
                <li><Link to="/products/institutional" style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.9375rem' }}>Institutional</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 style={{ color: 'var(--gray-300)', fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '24px' }}>
                Support
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <li><a href="#" style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.9375rem' }}>Directions</a></li>
                <li><a href="#" style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.9375rem' }}>Safety Data</a></li>
                <li><a href="#" style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.9375rem' }}>Refund Policy</a></li>
                <li><a href="#" style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.9375rem' }}>Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div style={{
            paddingTop: '32px',
            borderTop: '1px solid var(--gray-800)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px'
          }}>
            <p style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>
              © 2026 Safe Effective Alternatives, Inc. All rights reserved.
            </p>
            <div style={{ display: 'flex', gap: '24px' }}>
              <a href="#" style={{ color: 'var(--gray-500)', textDecoration: 'none', fontSize: '0.875rem' }}>Privacy</a>
              <a href="#" style={{ color: 'var(--gray-500)', textDecoration: 'none', fontSize: '0.875rem' }}>Terms</a>
              <a href="#" style={{ color: 'var(--gray-500)', textDecoration: 'none', fontSize: '0.875rem' }}>Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
