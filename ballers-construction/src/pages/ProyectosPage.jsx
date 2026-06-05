import React, { useState } from 'react';
import './ProyectosPage.css';

const proyectosIniciales = [
  { img: '/img/lospinos.jpg',          fallback: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400', titulo: 'Residencial Los Pinos',    desc: 'Complejo moderno de 120 apartamentos con zonas verdes y piscina.',      rating: 5 },
  { img: '/img/oficinas.jpeg',         fallback: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400', titulo: 'Oficinas Tech Hub',        desc: 'Centro corporativo con tecnología inteligente y espacios colaborativos.', rating: 4 },
  { img: '/img/viva-envigado.jpg',     fallback: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400', titulo: 'Plaza Comercial Centro',   desc: 'Centro comercial con más de 40 locales y un diseño contemporáneo.',     rating: 5 },
  { img: '/img/ultimasdosfotos2.jpeg', fallback: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400', titulo: 'Vivienda Familiar Norte',  desc: 'Casa de lujo de dos niveles con acabados premium y patio interior.',    rating: 4 },
  { img: '/img/edificio-moderno.webp', fallback: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400', titulo: 'Residencias Monteverde',   desc: 'Conjunto residencial sostenible con diseño ecológico y moderno.',       rating: 5 },
  { img: '/img/sanmiguel.jpeg',        fallback: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400', titulo: 'Hospital San Ángel',       desc: 'Centro médico con infraestructura avanzada y eficiencia energética.',   rating: 5 },
];

function StarRating({ rating, onChange }) {
  const [hovered, setHovered] = useState(null);
  const active = hovered !== null ? hovered : rating;
  return (
    <div className="proy-stars">
      {[1, 2, 3, 4, 5].map(i => (
        <i
          key={i}
          className={`fas fa-star${i <= active ? ' active' : ''}`}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onChange(i)}
        />
      ))}
    </div>
  );
}

export default function ProyectosPage({ navigate }) {
  const [ratings, setRatings] = useState(proyectosIniciales.map(p => p.rating));

  const updateRating = (index, val) => {
    const updated = [...ratings];
    updated[index] = val;
    setRatings(updated);
  };

  return (
    <div className="proy-root">
      <header className="proy-navbar">
        <div className="proy-logo">
          <img src="/img/logo.png" alt="logo"
            onError={e => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/3069/3069176.png'; }} />
          <span>Ballers Construction</span>
        </div>
        <nav>
          <a href="#" onClick={e => { e.preventDefault(); navigate('userweb'); }}>Inicio</a>
          <a href="#proyectos">Proyectos</a>
        </nav>
      </header>

      <section className="proy-intro">
        <h1>Nuestros Proyectos Destacados</h1>
        <p>Explora algunos de los proyectos más representativos de Ballers Construction. Cada obra refleja nuestra calidad, innovación y compromiso con la excelencia.</p>
      </section>

      <section id="proyectos" className="proy-galeria">
        {proyectosIniciales.map((p, i) => (
          <div className="proy-card" key={i}>
            <img src={p.img} alt={p.titulo}
              onError={e => { e.target.src = p.fallback; }} />
            <h3>{p.titulo}</h3>
            <p>{p.desc}</p>
            <StarRating rating={ratings[i]} onChange={(val) => updateRating(i, val)} />
          </div>
        ))}
      </section>

      <div className="proy-volver">
        <button onClick={() => navigate('userweb')}>Volver al Inicio</button>
      </div>

      <footer className="proy-footer">
        <p>© 2025 Ballers Construction | Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}