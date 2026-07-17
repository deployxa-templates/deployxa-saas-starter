export default function Home() {
  return (
    <main style={{ padding: '4rem 2rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '3rem', color: '#3b82f6', marginBottom: '1rem' }}>Deployxa SaaS Starter</h1>
      <p style={{ fontSize: '1.25rem', color: '#94a3b8', marginBottom: '2.5rem' }}>
        An AI-optimized starter kit equipped with user authentication layouts, dynamic dashboard routes, and high-performance backend wiring.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '4rem' }}>
        <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '8px' }}>
          <h3>Basic</h3>
          <p>$9/mo</p>
        </div>
        <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '8px', border: '2px solid #3b82f6' }}>
          <h3>Pro</h3>
          <p>$29/mo</p>
        </div>
        <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '8px' }}>
          <h3>Enterprise</h3>
          <p>Custom</p>
        </div>
      </div>
    </main>
  );
}
