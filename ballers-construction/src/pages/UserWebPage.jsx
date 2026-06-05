import React, { useState } from 'react';
import './UserWebPage.css';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function UserWebPage({ navigate }) {
  const [contactForm, setContactForm] = useState({ nombre: '', email: '', mensaje: '' });
  const [contactMsg, setContactMsg] = useState('');

  const handleLogout = () => {
    if (window.confirm('¿Seguro que quieres cerrar sesión?')) {
      localStorage.clear();
      sessionStorage.clear();
      navigate('login');
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactMsg('¡Gracias! Tu mensaje fue enviado. Te contactaremos pronto.');
    setContactForm({ nombre: '', email: '', mensaje: '' });
    setTimeout(() => setContactMsg(''), 4000);
  };

  return (
    <div className="uw-root">
      {/* ── Navbar ── */}
      <header className="uw-navbar">
        <div className="uw-logo">
          <img src="/img/logo.png" alt="logo"
            onError={e => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/3069/3069176.png'; }} />
          <span>Ballers Construction</span>
        </div>
        <nav>
          <a href="#inicio"   onClick={e => { e.preventDefault(); scrollTo('inicio'); }}>Inicio</a>
          <a href="#servicios" onClick={e => { e.preventDefault(); scrollTo('servicios'); }}>Servicios</a>
          <a href="#proyectos" onClick={e => { e.preventDefault(); scrollTo('proyectos'); }}>Proyectos</a>
          <a href="#nosotros"  onClick={e => { e.preventDefault(); scrollTo('nosotros'); }}>Nosotros</a>
          <a href="#contacto"  onClick={e => { e.preventDefault(); scrollTo('contacto'); }}>Contacto</a>
        </nav>
        <button className="uw-logout-btn" onClick={handleLogout}>Cerrar Sesión</button>
      </header>

      {/* ── Hero ── */}
      <section id="inicio" className="uw-hero">
        <div className="uw-hero-texto">
          <span className="uw-experiencia">+15 años de experiencia</span>
          <h1>Construimos tus <span>sueños</span> con calidad excepcional</h1>
          <p>Somos especialistas en construcción residencial y comercial, ofreciendo soluciones integrales desde el diseño hasta la entrega final.</p>
          <div className="uw-botones">
            <button className="uw-btn-primario" onClick={() => navigate('cotizacion')}>
              Solicitar Cotización
            </button>
            <button className="uw-btn-secundario" onClick={() => navigate('proyectos')}>
              Ver Proyectos
            </button>
          </div>
          <div className="uw-datos">
            <div><strong>150+</strong><p>Proyectos</p></div>
            <div><strong>15+</strong><p>Años</p></div>
            <div><strong>98%</strong><p>Satisfacción</p></div>
          </div>
        </div>
        <div className="uw-hero-img">
          <img src="/img/fotoinicio.jpeg" alt="Construcción"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600'; }} />
        </div>
      </section>

      {/* ── Servicios ── */}
      <section id="servicios" className="uw-servicios">
        <h2>Soluciones integrales en construcción</h2>
        <p>Ofrecemos una amplia gama de servicios de construcción, desde proyectos residenciales hasta grandes desarrollos comerciales.</p>
        <div className="uw-cards-servicios">
          {[
            { img: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',   titulo: 'Construcción Residencial', desc: 'Casas familiares, condominios y desarrollos habitacionales con los más altos estándares de calidad.' },
            { img: 'https://cdn-icons-png.flaticon.com/512/1995/1995574.png', titulo: 'Construcción Comercial',   desc: 'Oficinas, centros comerciales y espacios industriales diseñados para el éxito empresarial.' },
            { img: 'https://cdn-icons-png.flaticon.com/512/859/859270.png',   titulo: 'Remodelaciones',           desc: 'Transformamos espacios con diseño innovador y técnicas de construcción modernas.' },
            { img: 'https://cdn-icons-png.flaticon.com/512/929/929417.png',   titulo: 'Gestión de Proyectos',    desc: 'Supervisión integral desde la planificación hasta la entrega final del proyecto.' },
          ].map((s, i) => (
            <div className="uw-card" key={i}>
              <img src={s.img} alt={s.titulo} />
              <h3>{s.titulo}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Proyectos ── */}
      <section id="proyectos" className="uw-proyectos">
        <h2>Proyectos que nos enorgullecen</h2>
        <p>Cada proyecto es una historia de éxito que refleja nuestro compromiso con la calidad y la innovación en construcción.</p>
        <div className="uw-grid-proyectos">
          {[
            { img: '/img/edificio-moderno.webp', fallback: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400', tag: 'Residencial', titulo: 'Edificio Residencial Los Pinos', desc: 'Complejo con 120 unidades y amenidades completas.' },
            { img: '/img/viva-envigado.jpg',     fallback: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400', tag: 'Comercial',   titulo: 'Plaza Comercial Centro',         desc: 'Centro comercial de 3 pisos con 45 locales.' },
            { img: '/img/casa-norte.webp',       fallback: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400', tag: 'Residencial', titulo: 'Casa Familiar Zona Norte',       desc: 'Casa de lujo con diseño contemporáneo.' },
            { img: '/img/oficinas.jpeg',         fallback: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400', tag: 'Corporativo',  titulo: 'Oficinas Tech Hub',             desc: 'Espacios colaborativos y tecnología avanzada.' },
          ].map((p, i) => (
            <div className="uw-proyecto" key={i}>
              <img src={p.img} alt={p.titulo} onError={e => { e.target.src = p.fallback; }} />
              <div className="uw-proyecto-info">
                <span className="uw-proyecto-tag">{p.tag}</span>
                <h4>{p.titulo}</h4>
                <p>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Nosotros ── */}
      <section id="nosotros" className="uw-nosotros">
        <div className="uw-texto">
          <h2>Más de 15 años construyendo confianza</h2>
          <p>Ballers Construction nació con la visión de transformar la industria de la construcción a través de la innovación, calidad y compromiso con nuestros clientes.</p>
          <ul>
            <li>Calidad Garantizada en cada proyecto</li>
            <li>Cumplimiento de Plazos establecidos</li>
            <li>Equipo Experto y certificado</li>
            <li>Materiales de primera calidad</li>
          </ul>
          <button className="uw-btn-primario" onClick={() => navigate('cotizacion')}>
            Solicitar Cotización
          </button>
        </div>
        <div className="uw-imagenes">
          <img src="/img/ultimasdosfotos.jpg"   alt="construccion"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=300'; }} />
          <img src="/img/ultimasdosfotos2.jpeg" alt="construccion2"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=300'; }} />
        </div>
      </section>

      {/* ── Contacto ── */}
      <section id="contacto" className="uw-contacto">
        <div className="uw-contacto-info">
          <h2>Hablemos de tu <span>proyecto</span></h2>
          <p>Estamos listos para escucharte y convertir tu visión en realidad. Contáctanos y te responderemos en menos de 24 horas.</p>
          <div className="uw-contacto-datos">
            <div className="uw-contacto-item">
              <div className="uw-contacto-icon"><i className="fas fa-map-marker-alt"></i></div>
              <div className="uw-contacto-item-text">
                <strong>Dirección</strong>
                <span>Calle 10 #45-20, Bogotá, Colombia</span>
              </div>
            </div>
            <div className="uw-contacto-item">
              <div className="uw-contacto-icon"><i className="fas fa-phone"></i></div>
              <div className="uw-contacto-item-text">
                <strong>Teléfono</strong>
                <span>+57 (601) 234-5678</span>
              </div>
            </div>
            <div className="uw-contacto-item">
              <div className="uw-contacto-icon"><i className="fas fa-envelope"></i></div>
              <div className="uw-contacto-item-text">
                <strong>Correo</strong>
                <span>contacto@ballersconstruction.com</span>
              </div>
            </div>
            <div className="uw-contacto-item">
              <div className="uw-contacto-icon"><i className="fas fa-clock"></i></div>
              <div className="uw-contacto-item-text">
                <strong>Horario</strong>
                <span>Lun - Vie: 8:00am - 6:00pm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="uw-contacto-form">
          <h3>Envíanos un mensaje</h3>
          <form onSubmit={handleContactSubmit}>
            <input type="text" placeholder="Tu nombre completo"
              value={contactForm.nombre}
              onChange={e => setContactForm({ ...contactForm, nombre: e.target.value })} required />
            <input type="email" placeholder="Tu correo electrónico"
              value={contactForm.email}
              onChange={e => setContactForm({ ...contactForm, email: e.target.value })} required />
            <textarea rows="5" placeholder="Cuéntanos sobre tu proyecto..."
              value={contactForm.mensaje}
              onChange={e => setContactForm({ ...contactForm, mensaje: e.target.value })} required />
            <button type="submit">Enviar Mensaje</button>
          </form>
          {contactMsg && (
            <p style={{ color: '#6ee7b7', marginTop: '12px', fontWeight: '600', fontSize: '14px' }}>
              ✓ {contactMsg}
            </p>
          )}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="uw-footer">
        <p>© 2025 <span>Ballers Construction</span> | Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
