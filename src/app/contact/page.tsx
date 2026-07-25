export default function ContactPage() {
  return (
    <main style={{ paddingTop: '140px', minHeight: '100vh', paddingBottom: '80px' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '24px' }}>Get in Touch</h1>
        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: '40px' }}>
          Interested in buying, selling, or investing in the Godavari region? Reach out to MGR Real Estate today.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', background: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Phone / WhatsApp</h3>
            <a href="tel:+919989772009" style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--color-dark-green)' }}>+91 99897 72009</a>
          </div>
          
          <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.1)' }} />
          
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Location</h3>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light)' }}>Rajahmundry / Rajamahendravaram,<br />Andhra Pradesh, India</p>
          </div>
          
          <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.1)' }} />
          
          <div>
            <a href="https://wa.me/919989772009" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#25D366', color: 'white', padding: '16px 32px', borderRadius: '30px', fontWeight: '600', textDecoration: 'none' }}>
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
