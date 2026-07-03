import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Seite nicht gefunden – Lea Savelsberg',
  robots: { index: false },
};

const C = { bg: '#fbf9f4', ink: '#24302a', inkSoft: '#5c655d', accent: '#c0764a' };
const serif = "'Newsreader', Georgia, serif";
const sans = "'Hanken Grotesk', system-ui, sans-serif";

export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', background: C.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 24px', textAlign: 'center' }}>
      <span style={{ fontFamily: sans, fontSize: 13, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.accent, marginBottom: 20 }}>
        404
      </span>
      <h1 style={{ fontFamily: serif, fontSize: 44, fontWeight: 400, color: C.ink, margin: '0 0 16px', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
        Diese Seite gibt es nicht.
      </h1>
      <p style={{ fontFamily: sans, fontSize: 17, lineHeight: 1.6, color: C.inkSoft, maxWidth: 420, margin: '0 0 32px' }}>
        Die angeforderte Seite wurde nicht gefunden. Vielleicht hilft Ihnen die Startseite weiter.
      </p>
      <a
        href="/"
        style={{ fontFamily: sans, fontSize: 15, fontWeight: 600, color: C.bg, background: C.accent, borderRadius: 999, padding: '13px 28px', textDecoration: 'none', display: 'inline-block' }}
      >
        Zur Startseite
      </a>
    </main>
  );
}
