import React, { useState } from 'react';
import './LoginPage.css';
import { adminAPI, clientesAPI } from '../services/api';

export default function LoginPage({ navigate }) {
  const [isPanelActive, setIsPanelActive] = useState(false);

  // Estado Registro
  const [regName,      setRegName]      = useState('');
  const [regApellido,  setRegApellido]  = useState('');
  const [regEmail,     setRegEmail]     = useState('');
  const [regPassword,  setRegPassword]  = useState('');
  const [regTelefono,  setRegTelefono]  = useState('');
  const [registerMsg,  setRegisterMsg]  = useState({ text: '', color: '' });
  const [registrando,  setRegistrando]  = useState(false);

  // Estado Login
  const [loginEmail,    setLoginEmail]    = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginMsg,      setLoginMsg]      = useState({ text: '', color: '' });
  const [logeando,      setLogeando]      = useState(false);

  // ── Registro → guarda en BD como Cliente ──
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      setRegisterMsg({ text: 'Por favor, completa los campos obligatorios.', color: 'red' });
      return;
    }
    if (regPassword.length < 6) {
      setRegisterMsg({ text: 'La contraseña debe tener al menos 6 caracteres.', color: 'red' });
      return;
    }
    setRegistrando(true);
    try {
      await clientesAPI.crear({
        nombre:          regName.trim(),
        apellido:        regApellido.trim() || '-',
        correo:          regEmail.trim().toLowerCase(),
        telefono:        regTelefono.trim() || '',
        direccion:       '',
        usuario:         regEmail.trim().toLowerCase(),
        contrasena:      regPassword,
        rol:             'Cliente',
        activo:          true,
        clienteFrecuente: false,
        estadoSolicitud: 'Pendiente',
      });
      setRegisterMsg({ text: '✅ Registro exitoso. ¡Ahora inicia sesión!', color: 'green' });
      setTimeout(() => {
        setIsPanelActive(false);
        setRegisterMsg({ text: '', color: '' });
        setRegName(''); setRegApellido('');
        setRegEmail(''); setRegPassword(''); setRegTelefono('');
      }, 1800);
    } catch (error) {
      // El backend devuelve 409 si el correo ya existe
      setRegisterMsg({ text: error.message || 'Error al registrar. Intenta de nuevo.', color: 'red' });
    } finally {
      setRegistrando(false);
    }
  };

  // ── Login → verifica admin primero, luego cliente ──
  const handleLogin = async (e) => {
    e.preventDefault();
    setLogeando(true);
    setLoginMsg({ text: '', color: '' });

    try {
      // 1. Intentar como administrador
      const resAdmin = await adminAPI.login(
        loginEmail.trim().toLowerCase(),
        loginPassword
      );
      if (resAdmin) {
        setLoginMsg({ text: 'Bienvenido Administrador...', color: 'green' });
        localStorage.setItem('adminLogged', 'true');
        localStorage.removeItem('userLogged');
        localStorage.removeItem('clienteData');
        setTimeout(() => navigate('admin'), 1200);
        return;
      }
    } catch (errorAdmin) {
      // No es admin → intentar como cliente
      try {
        const resCliente = await clientesAPI.login(
          loginEmail.trim().toLowerCase(),
          loginPassword
        );
        if (resCliente) {
          setLoginMsg({ text: 'Inicio de sesión exitoso.', color: 'green' });
          localStorage.setItem('userLogged', 'true');
          localStorage.setItem('clienteData', JSON.stringify(resCliente));
          localStorage.removeItem('adminLogged');
          setTimeout(() => navigate('userweb'), 1200);
        }
      } catch (errorCliente) {
        setLoginMsg({ text: 'Correo o contraseña incorrectos.', color: 'red' });
      }
    } finally {
      setLogeando(false);
    }
  };

  return (
    <div className="login-body">
      <div className={`lc-container${isPanelActive ? ' right-panel-active' : ''}`}>

        {/* ── Formulario Registro ── */}
        <div className="lc-form-container lc-sign-up-container">
          <form onSubmit={handleRegister}>
            <h1>Crea tu Cuenta</h1>
            <div className="lc-social-container">
              <a href="#" className="lc-social"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="lc-social"><i className="fab fa-google"></i></a>
              <a href="#" className="lc-social"><i className="fab fa-linkedin-in"></i></a>
            </div>
            <span>o usa tu email como registro</span>
            <input
              type="text" placeholder="Nombre *"
              value={regName} onChange={e => setRegName(e.target.value)} required />
            <input
              type="text" placeholder="Apellido"
              value={regApellido} onChange={e => setRegApellido(e.target.value)} />
            <input
              type="tel" placeholder="Teléfono"
              value={regTelefono} onChange={e => setRegTelefono(e.target.value)} />
            <input
              type="email" placeholder="Correo electrónico *"
              value={regEmail} onChange={e => setRegEmail(e.target.value)} required />
            <input
              type="password" placeholder="Contraseña * (mín. 6 caracteres)"
              value={regPassword} onChange={e => setRegPassword(e.target.value)} required />
            <button type="submit" disabled={registrando}>
              {registrando ? 'Registrando...' : 'Registrar'}
            </button>
            {registerMsg.text && (
              <p className="lc-msg" style={{ color: registerMsg.color }}>
                {registerMsg.text}
              </p>
            )}
          </form>
        </div>

        {/* ── Formulario Login ── */}
        <div className="lc-form-container lc-sign-in-container">
          <form onSubmit={handleLogin}>
            <h1>Ballers Construction</h1>
            <div className="lc-social-container">
              <a href="#" className="lc-social"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="lc-social"><i className="fab fa-google"></i></a>
              <a href="#" className="lc-social"><i className="fab fa-linkedin-in"></i></a>
            </div>
            <span>o usa tu email</span>
            <input
              type="email" placeholder="Correo electrónico"
              value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required />
            <input
              type="password" placeholder="Contraseña"
              value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required />
            <a href="#">¿Olvidaste tu contraseña?</a>
            <button type="submit" disabled={logeando}>
              {logeando ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
            {loginMsg.text && (
              <p className="lc-msg" style={{ color: loginMsg.color }}>
                {loginMsg.text}
              </p>
            )}
          </form>
        </div>

        {/* ── Overlay ── */}
        <div className="lc-overlay-container">
          <div className="lc-overlay">
            <div className="lc-overlay-panel lc-overlay-left">
              <h1>¡Bienvenido!</h1>
              <p>Inicia sesión con tu cuenta para continuar</p>
              <button className="lc-ghost" onClick={() => setIsPanelActive(false)}>
                Inicia sesión
              </button>
            </div>
            <div className="lc-overlay-panel lc-overlay-right">
              <h1>¡Hola!</h1>
              <p>Regístrate para formar parte de Ballers Construction</p>
              <button className="lc-ghost" onClick={() => setIsPanelActive(true)}>
                Registrar
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}