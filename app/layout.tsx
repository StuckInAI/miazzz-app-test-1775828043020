import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Maiz - Discover Great Food',
  description: 'Find the best restaurants, order food, and make reservations with Maiz.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <footer style={{
          background: '#1a1a2e',
          color: '#ccc',
          padding: '60px 0 30px',
          marginTop: '80px'
        }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
              <div>
                <div style={{ fontSize: '28px', fontWeight: '800', color: 'white', marginBottom: '16px' }}>
                  🍽️ Maiz
                </div>
                <p style={{ fontSize: '14px', lineHeight: '1.8', color: '#999' }}>
                  Discover the best food &amp; drinks in your city. Order online or reserve a table.
                </p>
              </div>
              <div>
                <h4 style={{ color: 'white', marginBottom: '16px', fontSize: '16px' }}>Company</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['About Us', 'Careers', 'Blog', 'Press'].map(item => (
                    <li key={item}><a href="#" style={{ color: '#999', fontSize: '14px', transition: 'color 0.2s' }}>{item}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ color: 'white', marginBottom: '16px', fontSize: '16px' }}>Support</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Contact Us', 'Help Center', 'Privacy Policy', 'Terms of Service'].map(item => (
                    <li key={item}><a href="#" style={{ color: '#999', fontSize: '14px' }}>{item}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ color: 'white', marginBottom: '16px', fontSize: '16px' }}>For Business</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Add Your Restaurant', 'Partner Portal', 'Advertise', 'Catering'].map(item => (
                    <li key={item}><a href="#" style={{ color: '#999', fontSize: '14px' }}>{item}</a></li>
                  ))}
                </ul>
              </div>
            </div>
            <div style={{ borderTop: '1px solid #333', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <p style={{ fontSize: '14px', color: '#666' }}>© 2024 Maiz. All rights reserved.</p>
              <div style={{ display: 'flex', gap: '16px' }}>
                {['Facebook', 'Instagram', 'Twitter'].map(social => (
                  <a key={social} href="#" style={{ color: '#666', fontSize: '14px' }}>{social}</a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
