import './globals.css';
import Navigation from '../components/Navigation';

export const metadata = {
  title: 'FIELD',
  description: 'Creative State Log',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="app">
          <Navigation />
          <section className="panel">
            <p className="eyebrow">FIELD v1.0</p>
            <h1>Creative State Log</h1>
            <p className="subtitle">This is not a productivity system. It is a way of paying attention.</p>
          </section>
          {children}
        </main>
      </body>
    </html>
  );
}
