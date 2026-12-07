import './App.css'

const links = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1DKczyyrVN/?mibextid=wwXIfr',
    ariaLabel: 'Abrir Facebook de Finzora en una nueva pestaña',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/finzora.app?utm_source=qr',
    ariaLabel: 'Abrir Instagram de Finzora en una nueva pestaña',
  },
  {
    label: 'Contacto',
    href: 'mailto:hola@finzora.app',
    ariaLabel: 'Enviar correo a Finzora',
  },
]

function App() {
  return (
    <main className="landing" aria-label="Finzora">
      <section className="hero" aria-label="Presentación de Finzora">
        <img
          src="/finzora-logo.png"
          className="brand-logo"
          alt="Logotipo de Finzora"
        />

        <div className="hero-copy">
          <p className="eyebrow">Próximamente</p>
          <p className="description">
            Estamos construyendo un ecosistema de aplicaciones para impulsar el
            crecimiento de negocios y profesionales.
          </p>
        </div>

        <nav className="social-links" aria-label="Enlaces de Finzora">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-label={link.ariaLabel}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </section>

      <footer className="footer">
        <nav className="footer-links" aria-label="Privacidad y cuenta">
          <a href="/privacidad/">Política de privacidad</a>
          <a href="/eliminar-cuenta/">Solicitar eliminación de cuenta</a>
        </nav>
        <p>© 2026 Finzora</p>
      </footer>
    </main>
  )
}

export default App
