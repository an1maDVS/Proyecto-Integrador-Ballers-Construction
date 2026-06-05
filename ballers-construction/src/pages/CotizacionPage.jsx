import React, { useState } from 'react';
import './CotizacionPage.css';
import { cotizacionesAPI, clientesAPI } from '../services/api';

export default function CotizacionPage({ navigate }) {
  const [form, setForm] = useState({
    nombre: '', apellido: '', email: '', telefono: '', direccion: '', tipo: '',
    descripcion: '', presupuesto: '', formaPago: '',
    tipoDocumento: '', numeroDocumento: ''
  });
  const [enviando, setEnviando] = useState(false);
  const [exito, setExito]       = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    try {
      // 1. Guardar en tabla cotizaciones
      await cotizacionesAPI.crear({
        nombre:      form.nombre,
        email:       form.email,
        telefono:    form.telefono,
        tipo:        form.tipo,
        descripcion: form.descripcion,
      });

      // 2. Guardar/actualizar en tabla clientes
      await clientesAPI.actualizarCotizacionPorCorreo({
        nombre:              form.nombre,
        apellido:            form.apellido     || '-',
        email:               form.email,
        telefono:            form.telefono,
        direccion:           form.direccion      || null,
        tipoCliente:         form.tipo,
        proyectoInteresado:  form.tipo,
        presupuestoEstimado: form.presupuesto    || null,
        formaPagoPreferida:  form.formaPago      || null,
        comentarios:         form.descripcion,
        tipoDocumento:       form.tipoDocumento  || null,
        numeroDocumento:     form.numeroDocumento || null,
      });

      setExito(true);
      setForm({
        nombre: '', apellido: '', email: '', telefono: '', direccion: '', tipo: '',
        descripcion: '', presupuesto: '', formaPago: '',
        tipoDocumento: '', numeroDocumento: ''
      });
      setTimeout(() => setExito(false), 6000);

    } catch (error) {
      alert('Error al enviar la cotización: ' + error.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="cot-root">
      <header className="cot-navbar">
        <div className="cot-logo">
          <img src="/img/logo.png" alt="logo"
            onError={e => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/3069/3069176.png'; }} />
          <span>Ballers Construction</span>
        </div>
        <nav>
          <a href="#" onClick={e => { e.preventDefault(); navigate('userweb'); }}>Inicio</a>
          <a href="#" onClick={e => { e.preventDefault(); navigate('userweb'); }}>Servicios</a>
          <a href="#" onClick={e => { e.preventDefault(); navigate('proyectos'); }}>Proyectos</a>
          <a href="#" onClick={e => { e.preventDefault(); navigate('userweb'); }}>Contacto</a>
        </nav>
      </header>

      <div className="cot-hero-banner">
        <h1>Solicita tu <span>Cotización</span></h1>
        <p>Completa el formulario y te contactamos en menos de 24 horas</p>
      </div>

      <section className="cot-section">
        <div className="cot-form-box">
          <h2>Cuéntanos sobre tu proyecto</h2>
          <p>Completa el siguiente formulario y nos pondremos en contacto contigo lo antes posible.</p>

          {exito && (
            <div style={{ background: '#d1fae5', border: '1px solid #6ee7b7', borderRadius: '10px', padding: '14px 18px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '24px' }}>✅</span>
              <div>
                <strong style={{ color: '#065f46', display: 'block', fontSize: '15px' }}>¡Cotización enviada exitosamente!</strong>
                <span style={{ color: '#047857', fontSize: '13px' }}>Hemos registrado tu solicitud. Te contactaremos pronto.</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* ── Datos de contacto ── */}
            <p style={{ fontSize: '11px', color: '#718096', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700', marginBottom: '14px' }}>
              Datos de Contacto
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
              <div className="cot-form-group">
                <label>Nombre</label>
                <input type="text" name="nombre" placeholder="Ej. Juan"
                  value={form.nombre} onChange={handleChange} required />
              </div>
              <div className="cot-form-group">
                <label>Apellido</label>
                <input type="text" name="apellido" placeholder="Ej. Pérez"
                  value={form.apellido} onChange={handleChange} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
              <div className="cot-form-group">
                <label>Correo electrónico</label>
                <input type="email" name="email" placeholder="Ej. juan@gmail.com"
                  value={form.email} onChange={handleChange} required />
              </div>
              <div className="cot-form-group">
                <label>Teléfono</label>
                <input type="tel" name="telefono" placeholder="Ej. +57 300 123 4567"
                  value={form.telefono} onChange={handleChange} required />
              </div>
            </div>

            <div className="cot-form-group">
              <label>Dirección</label>
              <input type="text" name="direccion" placeholder="Ej. Calle 10 #45-20, Bogotá"
                value={form.direccion} onChange={handleChange} />
            </div>

            {/* ── Documento ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
              <div className="cot-form-group">
                <label>Tipo de documento</label>
                <select name="tipoDocumento" value={form.tipoDocumento} onChange={handleChange} required>
                  <option value="">Selecciona...</option>
                  <option value="CC">Cédula de Ciudadanía (CC)</option>
                  <option value="CE">Cédula de Extranjería (CE)</option>
                  <option value="NIT">NIT</option>
                  <option value="Pasaporte">Pasaporte</option>
                  <option value="TI">Tarjeta de Identidad (TI)</option>
                </select>
              </div>
              <div className="cot-form-group">
                <label>Número de documento</label>
                <input type="text" name="numeroDocumento" placeholder="Ej. 1234567890"
                  value={form.numeroDocumento} onChange={handleChange} required />
              </div>
            </div>

            {/* ── Datos del proyecto ── */}
            <p style={{ fontSize: '11px', color: '#718096', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700', margin: '8px 0 14px' }}>
              Información del Proyecto
            </p>

            <div className="cot-form-group">
              <label>Tipo de proyecto</label>
              <select name="tipo" value={form.tipo} onChange={handleChange} required>
                <option value="">Selecciona una opción</option>
                <option value="residencial">🏠 Residencial</option>
                <option value="comercial">🏢 Comercial</option>
                <option value="remodelacion">🔨 Remodelación</option>
                <option value="otro">📋 Otro</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
              <div className="cot-form-group">
                <label>Presupuesto estimado (COP)</label>
                <input type="number" name="presupuesto" placeholder="Ej. 50000000"
                  value={form.presupuesto} onChange={handleChange} />
              </div>
              <div className="cot-form-group">
                <label>Forma de pago preferida</label>
                <select name="formaPago" value={form.formaPago} onChange={handleChange}>
                  <option value="">Selecciona...</option>
                  <option value="Contado">Contado</option>
                  <option value="Crédito">Crédito</option>
                  <option value="Cuotas">Cuotas</option>
                  <option value="Financiación">Financiación bancaria</option>
                </select>
              </div>
            </div>

            <div className="cot-form-group">
              <label>Descripción del proyecto</label>
              <textarea name="descripcion" rows="5"
                placeholder="Cuéntanos tu idea: tamaño, materiales, plazo esperado, detalles importantes..."
                value={form.descripcion} onChange={handleChange} required />
            </div>

            <button type="submit" className="cot-btn-primario" disabled={enviando}>
              {enviando ? '⏳ Enviando...' : '🚀 Enviar Cotización'}
            </button>

            <p style={{ fontSize: '12px', color: '#718096', textAlign: 'center', marginTop: '12px' }}>
              🔒 Tu información es confidencial y solo será usada para contactarte.
            </p>
          </form>
        </div>

        {/* Info lateral */}
        <div className="cot-info-lateral">
          <h3>¿Por qué elegirnos?</h3>
          {[
            { icon: '⚡', titulo: 'Respuesta rápida',      desc: 'Te contactamos en menos de 24 horas.' },
            { icon: '🏆', titulo: '+150 proyectos',         desc: 'Experiencia probada en construcción.' },
            { icon: '💎', titulo: 'Calidad garantizada',    desc: 'Materiales y mano de obra de primera.' },
            { icon: '📅', titulo: 'Cumplimiento de plazos', desc: 'Entregamos en los tiempos acordados.' },
            { icon: '💰', titulo: 'Precios competitivos',   desc: 'Cotizaciones ajustadas a tu presupuesto.' },
          ].map((item, i) => (
            <div className="cot-info-item" key={i}>
              <div className="cot-info-icon">{item.icon}</div>
              <div>
                <strong>{item.titulo}</strong>
                <span>{item.desc}</span>
              </div>
            </div>
          ))}
          <div style={{ marginTop: '24px', background: '#1a3c5e', borderRadius: '12px', padding: '18px', color: '#fff' }}>
            <p style={{ fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>📞 ¿Prefieres llamarnos?</p>
            <p style={{ fontSize: '16px', color: '#e8c97a', fontWeight: '700' }}>+57 (601) 234-5678</p>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>Lun - Vie: 8:00am - 6:00pm</p>
          </div>
        </div>
      </section>

      <footer className="cot-footer">
        <p>© 2025 Ballers Construction | Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}