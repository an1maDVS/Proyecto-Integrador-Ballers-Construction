// =============================================
// src/services/api.js
// =============================================

const BASE_URL = 'http://localhost:8080/api';

const fetchJSON = async (url, options = {}) => {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Error del servidor' }));
    throw new Error(error.error || `Error ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
};

// ─── COTIZACIONES ───────────────────────────
export const cotizacionesAPI = {
  obtenerTodas: () =>
    fetchJSON(`${BASE_URL}/cotizaciones`),

  obtenerResumen: () =>
    fetchJSON(`${BASE_URL}/cotizaciones/resumen`),

  crear: (datos) =>
    fetchJSON(`${BASE_URL}/cotizaciones`, {
      method: 'POST',
      body: JSON.stringify(datos),
    }),

  cambiarEstado: (id, estado) =>
    fetchJSON(`${BASE_URL}/cotizaciones/${id}/estado`, {
      method: 'PATCH',
      body: JSON.stringify({ estado }),
    }),

  eliminar: (id) =>
    fetchJSON(`${BASE_URL}/cotizaciones/${id}`, { method: 'DELETE' }),
};

// ─── CLIENTES ───────────────────────────────
export const clientesAPI = {

  // Obtener todos (para el admin)
  obtenerTodos: () =>
    fetchJSON(`${BASE_URL}/clientes`),

  // Registro desde LoginPage → crea cliente en BD
  crear: (datos) =>
    fetchJSON(`${BASE_URL}/clientes`, {
      method: 'POST',
      body: JSON.stringify(datos),
    }),

  // Actualizar cliente completo por ID (desde admin)
  actualizar: (id, datos) =>
    fetchJSON(`${BASE_URL}/clientes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    }),

  // Actualizar/crear datos de cotización por correo (desde CotizacionPage)
  // Si el cliente existe → actualiza. Si no → crea registro anónimo.
  actualizarCotizacionPorCorreo: (datos) =>
    fetchJSON(`${BASE_URL}/clientes/cotizacion-por-correo`, {
      method: 'PATCH',
      body: JSON.stringify(datos),
    }),

  // Cambiar estado de solicitud (desde admin)
  cambiarEstado: (id, estado) =>
    fetchJSON(`${BASE_URL}/clientes/${id}/estado`, {
      method: 'PATCH',
      body: JSON.stringify({ estado }),
    }),

  // Marcar/desmarcar como frecuente (desde admin)
  marcarFrecuente: (id, frecuente) =>
    fetchJSON(`${BASE_URL}/clientes/${id}/frecuente`, {
      method: 'PATCH',
      body: JSON.stringify({ frecuente }),
    }),

  // Eliminar cliente (desde admin)
  eliminar: (id) =>
    fetchJSON(`${BASE_URL}/clientes/${id}`, { method: 'DELETE' }),

  // Login cliente
  login: (correo, contrasena) =>
    fetchJSON(`${BASE_URL}/clientes/login`, {
      method: 'POST',
      body: JSON.stringify({ correo, contrasena }),
    }),
};

// ─── EMPLEADOS ──────────────────────────────
export const empleadosAPI = {
  obtenerTodos: () =>
    fetchJSON(`${BASE_URL}/empleados`),

  crear: (datos) =>
    fetchJSON(`${BASE_URL}/empleados`, {
      method: 'POST',
      body: JSON.stringify(datos),
    }),

  actualizar: (id, datos) =>
    fetchJSON(`${BASE_URL}/empleados/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    }),

  eliminar: (id) =>
    fetchJSON(`${BASE_URL}/empleados/${id}`, { method: 'DELETE' }),
};

// ─── PROYECTOS ──────────────────────────────
export const proyectosAPI = {
  obtenerTodos: () =>
    fetchJSON(`${BASE_URL}/proyectos`),

  obtenerResumen: () =>
    fetchJSON(`${BASE_URL}/proyectos/resumen`),

  crear: (datos) =>
    fetchJSON(`${BASE_URL}/proyectos`, {
      method: 'POST',
      body: JSON.stringify(datos),
    }),

  actualizar: (id, datos) =>
    fetchJSON(`${BASE_URL}/proyectos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    }),

  eliminar: (id) =>
    fetchJSON(`${BASE_URL}/proyectos/${id}`, { method: 'DELETE' }),
};

// ─── ADMINISTRADOR ──────────────────────────
export const adminAPI = {
  login: (correo, contrasena) =>
    fetchJSON(`${BASE_URL}/administradores/login`, {
      method: 'POST',
      body: JSON.stringify({ correo, contrasena }),
    }),
};