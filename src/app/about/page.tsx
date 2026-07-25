export default function AboutPage() {
  return (
    <main style={{ paddingTop: '140px', minHeight: '100vh', paddingBottom: '80px' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '24px' }}>About MGR Real Estate</h1>
        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: '32px' }}>
          MGR Real Estate is a premier property consultancy based in Rajahmundry. We specialize in identifying high-potential real estate opportunities across the Godavari region, offering a curated selection of residential, commercial, and agricultural properties.
        </p>
        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--color-text-light)' }}>
          Our mission is to bring transparency, deep local knowledge, and premium service to every property transaction, ensuring our clients find exactly what they&apos;re looking for without the noise.
        </p>
      </div>
    </main>
  );
}
