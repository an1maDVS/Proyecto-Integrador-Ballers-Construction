// =============================================
// api.js — Coloca este archivo en src/services/api.js
// Conecta el frontend React con el backend Spring Boot
// =============================================

const BASE_URL = 'http://localhost:8080/api';

// Helper para hacer fetch con JSON
const fetchJSON = async (url, options = {}) => {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Error del servidor' }));
    throw new Error(error.error || `Error ${res.status}`);
  }
  // Si es 204 No Content (DELETE), no parsear JSON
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

// ─── EMPLEADOS ──────────────────────────────
export const empleadosAPI = {
  obtenerTodos: () =>
    fetchJSON(`${BASE_URL}/empleados`),

  obtenerActivos: () =>
    fetchJSON(`${BASE_URL}/empleados/activos`),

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

  actualizarProgreso: (id, progreso) =>
    fetchJSON(`${BASE_URL}/proyectos/${id}/progreso`, {
      method: 'PATCH',
      body: JSON.stringify({ progreso }),
    }),

  eliminar: (id) =>
    fetchJSON(`${BASE_URL}/proyectos/${id}`, { method: 'DELETE' }),
};

// ─── CLIENTES ───────────────────────────────
export const clientesAPI = {
  obtenerTodos: () =>
    fetchJSON(`${BASE_URL}/clientes`),

  crear: (datos) =>
    fetchJSON(`${BASE_URL}/clientes`, {
      method: 'POST',
      body: JSON.stringify(datos),
    }),

  login: (correo, contrasena) =>
    fetchJSON(`${BASE_URL}/clientes/login`, {
      method: 'POST',
      body: JSON.stringify({ correo, contrasena }),
    }),

  cambiarEstado: (id, estado) =>
    fetchJSON(`${BASE_URL}/clientes/${id}/estado`, {
      method: 'PATCH',
      body: JSON.stringify({ estado }),
    }),

  eliminar: (id) =>
    fetchJSON(`${BASE_URL}/clientes/${id}`, { method: 'DELETE' }),
};

// ─── ADMINISTRADOR ──────────────────────────
export const adminAPI = {
  login: (correo, contrasena) =>
    fetchJSON(`${BASE_URL}/administradores/login`, {
      method: 'POST',
      body: JSON.stringify({ correo, contrasena }),
    }),
};
