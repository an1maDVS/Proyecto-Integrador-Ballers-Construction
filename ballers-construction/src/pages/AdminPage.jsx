import React, { useState, useEffect } from 'react';
import './AdminPage.css';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, ArcElement,
  PointElement, LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Bar, Pie, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, ArcElement,
  PointElement, LineElement, Title, Tooltip, Legend, Filler
);
import { cotizacionesAPI, empleadosAPI, proyectosAPI, clientesAPI } from '../services/api';

const COLORS = ['#1a3c5e', '#c9a84c', '#38a169', '#e53e3e', '#7c3aed', '#2d6a9f'];

/* ─── Sidebar ─────────────────────────────────────── */
function Sidebar({ active, setActive, navigate }) {
  const handleLogout = () => {
    if (window.confirm('¿Seguro que deseas cerrar sesión?')) {
      localStorage.clear();
      navigate('login');
    }
  };
  const links = [
    { key: 'Inicio',       icon: '🏠', label: 'Inicio' },
    { key: 'Dashboard',    icon: '📡', label: 'Dashboard' },
    { key: 'Clientes',     icon: '👤', label: 'Clientes' },
    { key: 'Cotizaciones', icon: '📋', label: 'Cotizaciones' },
    { key: 'Proyectos',    icon: '🏗️',  label: 'Proyectos' },
    { key: 'Empleados',    icon: '👷',  label: 'Empleados' },
    { key: 'Reportes',     icon: '📊',  label: 'Reportes' },
  ];
  return (
    <aside className="adm-sidebar">
      <div className="adm-logo">
        <img src="/img/logo.png" alt="Logo"
          onError={e => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/3069/3069176.png'; }} />
        <h2>Ballers Admin</h2>
        <span>Panel de Control</span>
      </div>
      <nav>
        <p className="adm-nav-label">Menú Principal</p>
        <ul>
          {links.map(l => (
            <li key={l.key}>
              <a href="#" className={active === l.key ? 'active' : ''}
                onClick={e => { e.preventDefault(); setActive(l.key); }}>
                <span className="adm-nav-icon">{l.icon}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="adm-sidebar-footer">
        <button className="adm-logout-btn" onClick={handleLogout}>
          <span>🚪</span> Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}

/* ─── Topbar ── */
function Topbar({ active }) {
  const fecha = new Date().toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <div className="adm-topbar">
      <div><h1>{active}</h1><p>Administrador · Ballers Construction</p></div>
      <div className="adm-breadcrumb">📅 <span>{fecha}</span></div>
    </div>
  );
}

/* ─── Shared chart options ─────────────────────────── */
const PAL = ['#1a3c5e','#c9a84c','#38a169','#e53e3e','#2d6a9f','#7c3aed','#d69e2e','#0f2540'];

const barOpts = (title) => ({
  responsive: true, maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: { bodyFont: { family: 'Poppins', size: 13 }, titleFont: { family: 'Poppins', size: 13, weight: 'bold' } },
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: { family: 'Poppins', size: 12 }, color: '#718096' }, border: { display: false } },
    y: { grid: { color: '#f0f4f8' }, ticks: { font: { family: 'Poppins', size: 12 }, color: '#718096' }, border: { display: false } },
  },
});

const hBarOpts = {
  indexAxis: 'y', responsive: true, maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { bodyFont: { family: 'Poppins', size: 13 }, titleFont: { family: 'Poppins', size: 13, weight: 'bold' } },
  },
  scales: {
    x: { grid: { color: '#f0f4f8' }, ticks: { font: { family: 'Poppins', size: 12 }, color: '#718096' }, border: { display: false } },
    y: { grid: { display: false }, ticks: { font: { family: 'Poppins', size: 12 }, color: '#1a3c5e' }, border: { display: false } },
  },
};

const pieOpts = {
  responsive: true, maintainAspectRatio: false,
  plugins: {
    legend: { position: 'bottom', labels: { font: { family: 'Poppins', size: 12 }, padding: 16, usePointStyle: true, pointStyleWidth: 10 } },
    tooltip: { bodyFont: { family: 'Poppins', size: 13 }, titleFont: { family: 'Poppins', size: 13, weight: 'bold' } },
  },
};

/* ─── Dashboard Inicio ──────────────────────────────── */
function DashboardSection() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  const cargar = async () => {
    setLoading(true);
    try {
      const [resProy, empData, resCot, cotData, allProy, cliData] = await Promise.all([
        proyectosAPI.obtenerResumen(), empleadosAPI.obtenerTodos(),
        cotizacionesAPI.obtenerResumen(), cotizacionesAPI.obtenerTodas(),
        proyectosAPI.obtenerTodos(), clientesAPI.obtenerTodos(),
      ]);
      setData({ resProy, empData, resCot, cotData, allProy, cliData });
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };
  useEffect(() => { cargar(); }, []);

  if (loading) return (
    <div className="adm-content" style={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:400 }}>
      <div style={{ textAlign:'center', color:'#718096' }}>
        <div style={{ fontSize:48, marginBottom:12 }}>⏳</div>
        <p style={{ fontSize:15 }}>Cargando dashboard...</p>
      </div>
    </div>
  );
  if (!data) return null;
  const { resProy, empData, resCot, cotData, allProy, cliData } = data;

  const cards = [
    { icon:'👤', label:'Clientes',     val:cliData.length,  sub:`${cliData.filter(c=>c.clienteFrecuente).length} frecuentes`,  color:'#c9a84c', cls:'accent'  },
    { icon:'🏗️', label:'Proyectos',    val:allProy.length,  sub:`${resProy.completados||0} completados`,                       color:'#1a3c5e', cls:''        },
    { icon:'👷', label:'Empleados',    val:empData.length,  sub:'Personal activo',                                             color:'#38a169', cls:'success' },
    { icon:'📋', label:'Cotizaciones', val:cotData.length,  sub:`${resCot.pendientes||0} pendientes`,                          color:'#d69e2e', cls:'warning' },
  ];

  const tiposCot = cotData.reduce((a,c)=>{ const t=c.tipo?c.tipo.charAt(0).toUpperCase()+c.tipo.slice(1):'Otro'; a[t]=(a[t]||0)+1; return a; },{});
  const tiposCli = cliData.reduce((a,c)=>{ const t=c.tipoCliente?c.tipoCliente.charAt(0).toUpperCase()+c.tipoCliente.slice(1):'Sin tipo'; a[t]=(a[t]||0)+1; return a; },{});
  const proyProgreso = allProy.slice(0,6).map(p=>({ name:p.nombre.length>18?p.nombre.slice(0,18)+'...':p.nombre, v:p.progreso||0 }));

  const resumenData = { labels:['Clientes','Cotizaciones','Proyectos','Empleados'], datasets:[{ data:[cliData.length,cotData.length,allProy.length,empData.length], backgroundColor:PAL, borderRadius:8, borderSkipped:false }] };
  const cotEstadoData = { labels:['Pendientes','Aprobadas','Rechazadas'], datasets:[{ data:[resCot.pendientes||0,resCot.aprobadas||0,resCot.rechazadas||0], backgroundColor:['#d69e2e','#38a169','#e53e3e'], borderWidth:0, hoverOffset:6 }] };
  const cotTipoData = { labels:Object.keys(tiposCot), datasets:[{ data:Object.values(tiposCot), backgroundColor:PAL, borderRadius:8, borderSkipped:false }] };
  const proyEstadoData = { labels:['En progreso','Completado','Pausado','Planeación'], datasets:[{ data:[allProy.filter(p=>p.estado==='En progreso').length,allProy.filter(p=>p.estado==='Completado').length,allProy.filter(p=>p.estado==='Pausado').length,allProy.filter(p=>p.estado==='Planeación').length], backgroundColor:['#c9a84c','#38a169','#e53e3e','#2d6a9f'], borderWidth:0, hoverOffset:6 }] };
  const progresoData = { labels:proyProgreso.map(p=>p.name), datasets:[{ data:proyProgreso.map(p=>p.v), backgroundColor:proyProgreso.map(p=>p.v===100?'#38a169':p.v>=60?'#c9a84c':'#1a3c5e'), borderRadius:6, borderSkipped:false }] };
  const cliTipoData = { labels:Object.keys(tiposCli), datasets:[{ data:Object.values(tiposCli), backgroundColor:PAL, borderWidth:0, hoverOffset:6 }] };

  const sec = { background:'#fff', borderRadius:14, padding:'22px 24px', border:'1px solid #e2e8f0', boxShadow:'0 2px 8px rgba(0,0,0,0.05)', marginBottom:0 };
  const secTitle = (t) => <h3 style={{ fontSize:15, fontWeight:700, color:'#1a3c5e', margin:'0 0 6px', display:'flex', alignItems:'center', gap:8 }}><span style={{ width:4, height:18, background:'#c9a84c', borderRadius:2, display:'inline-block' }}/>{t}</h3>;
  const secDesc = (t) => <p style={{ fontSize:13, color:'#718096', margin:'0 0 18px' }}>{t}</p>;
  const noData = (msg) => <div style={{ textAlign:'center', padding:'40px 0', color:'#718096' }}><div style={{ fontSize:36 }}>📭</div><p style={{ fontSize:13, marginTop:8 }}>{msg}</p></div>;

  return (
    <div className="adm-content">
      <div className="adm-dashboard" style={{ marginBottom:24 }}>
        {cards.map((c,i)=>(
          <div className="adm-card" key={i}>
            <div className={`adm-card-icon ${c.cls}`}>{c.icon}</div>
            <div className="adm-card-body">
              <h3>{c.label}</h3>
              <p style={{ color:c.color }}>{c.val}</p>
              <span className="adm-card-sub">{c.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:20 }}>
        <div style={sec}>
          {secTitle('📊 Resumen General')}
          {secDesc('Total de registros por categoría en el sistema.')}
          <div style={{ height:260 }}>
            {resumenData.datasets[0].data.every(v=>v===0) ? noData('Sin datos aún') : <Bar data={resumenData} options={barOpts()} />}
          </div>
        </div>
        <div style={sec}>
          {secTitle('📋 Cotizaciones por Estado')}
          {secDesc('Distribución actual de solicitudes de cotización.')}
          <div style={{ height:260 }}>
            {(resCot.pendientes||0)+(resCot.aprobadas||0)+(resCot.rechazadas||0)===0 ? noData('Sin cotizaciones aún') : <Doughnut data={cotEstadoData} options={pieOpts} />}
          </div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:20 }}>
        <div style={sec}>
          {secTitle('🏠 Cotizaciones por Tipo')}
          {secDesc('Tipos de proyecto más solicitados.')}
          <div style={{ height:240 }}>
            {Object.keys(tiposCot).length===0 ? noData('Sin cotizaciones aún') : <Bar data={cotTipoData} options={barOpts()} />}
          </div>
        </div>
        <div style={sec}>
          {secTitle('🏗️ Proyectos por Estado')}
          {secDesc('Estado actual de todos los proyectos.')}
          <div style={{ height:240 }}>
            {allProy.length===0 ? noData('Sin proyectos aún') : <Doughnut data={proyEstadoData} options={pieOpts} />}
          </div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:20 }}>
        <div style={sec}>
          {secTitle('📈 Progreso de Proyectos')}
          {secDesc('Porcentaje de avance de cada proyecto.')}
          <div style={{ height:260 }}>
            {proyProgreso.length===0 ? noData('Sin proyectos aún') : <Bar data={progresoData} options={hBarOpts} />}
          </div>
        </div>
        <div style={sec}>
          {secTitle('👤 Clientes por Tipo de Proyecto')}
          {secDesc('Distribución de clientes según su interés.')}
          <div style={{ height:260 }}>
            {Object.keys(tiposCli).length===0 ? noData('Sin clientes con tipo asignado') : <Doughnut data={cliTipoData} options={pieOpts} />}
          </div>
        </div>
      </div>

      <div style={{ textAlign:'center', marginTop:8 }}>
        <button onClick={cargar} style={{ background:'linear-gradient(135deg,#1a3c5e,#2d6a9f)', color:'#fff', border:'none', padding:'12px 32px', borderRadius:8, cursor:'pointer', fontFamily:'Poppins', fontSize:14, fontWeight:600, boxShadow:'0 4px 12px rgba(26,60,94,0.25)' }}>
          🔄 Actualizar Dashboard
        </button>
      </div>
    </div>
  );
}

/* ─── Dashboard Tiempo Real ────────────────────────── */
function DashboardRealTime() {
  const [d, setD]                   = useState(null);
  const [loading, setLoading]       = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  const cargar = async (isRefresh=false) => {
    if (isRefresh) setRefreshing(true); else setLoading(true);
    try {
      const [resProy, empData, resCot, cotData, allProy, cliData] = await Promise.all([
        proyectosAPI.obtenerResumen(), empleadosAPI.obtenerTodos(),
        cotizacionesAPI.obtenerResumen(), cotizacionesAPI.obtenerTodas(),
        proyectosAPI.obtenerTodos(), clientesAPI.obtenerTodos(),
      ]);
      setD({ resProy, empData, resCot, cotData, allProy, cliData });
      setLastUpdate(new Date());
    } catch (e) { console.error(e); }
    finally { setLoading(false); setRefreshing(false); }
  };

  useEffect(() => {
    cargar();
    const t = setInterval(()=>cargar(true), 30000);
    return ()=>clearInterval(t);
  }, []);

  if (loading) return (
    <div className="adm-content" style={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:400 }}>
      <div style={{ textAlign:'center', color:'#718096' }}>
        <div style={{ fontSize:48, marginBottom:12 }}>⏳</div>
        <p style={{ fontSize:15 }}>Cargando dashboard en tiempo real…</p>
      </div>
    </div>
  );
  if (!d) return null;
  const { resProy, empData, resCot, cotData, allProy, cliData } = d;

  const fmt = v => v>=1e9?`$${(v/1e9).toFixed(1)}B`:v>=1e6?`$${(v/1e6).toFixed(1)}M`:v>=1e3?`$${(v/1e3).toFixed(0)}K`:`$${v}`;
  const presupuestoTotal = allProy.reduce((s,p)=>s+(Number(p.presupuestoTotal)||0),0);
  const promedioProgreso = allProy.length?(allProy.reduce((s,p)=>s+(Number(p.progreso)||0),0)/allProy.length).toFixed(1):0;

  /* ── Datos Chart.js ── */
  const tiposCot = cotData.reduce((a,c)=>{ const t=c.tipo?c.tipo.charAt(0).toUpperCase()+c.tipo.slice(1):'Otro'; a[t]=(a[t]||0)+1; return a; },{});
  const tiposCli = cliData.reduce((a,c)=>{ const t=(c.tipoCliente||c.proyectoInteresado||'Sin tipo'); const k=t.charAt(0).toUpperCase()+t.slice(1); a[k]=(a[k]||0)+1; return a; },{});
  const topProy   = [...allProy].sort((a,b)=>b.progreso-a.progreso).slice(0,7);
  const topPresp  = [...allProy].filter(p=>Number(p.presupuestoTotal)>0).sort((a,b)=>b.presupuestoTotal-a.presupuestoTotal).slice(0,5);

  const resumenData   = { labels:['Clientes','Cotizaciones','Proyectos','Empleados'], datasets:[{ data:[cliData.length,cotData.length,allProy.length,empData.length], backgroundColor:PAL, borderRadius:8, borderSkipped:false }] };
  const cotEstadoData = { labels:['Pendientes','Aprobadas','Rechazadas'], datasets:[{ data:[resCot.pendientes||0,resCot.aprobadas||0,resCot.rechazadas||0], backgroundColor:['#d69e2e','#38a169','#e53e3e'], borderWidth:0, hoverOffset:8 }] };
  const proyEstadoData= { labels:['En progreso','Completado','Pausado','Planeación'], datasets:[{ data:[allProy.filter(p=>p.estado==='En progreso').length,allProy.filter(p=>p.estado==='Completado').length,allProy.filter(p=>p.estado==='Pausado').length,allProy.filter(p=>p.estado==='Planeación').length], backgroundColor:['#c9a84c','#38a169','#e53e3e','#2d6a9f'], borderWidth:0, hoverOffset:8 }] };
  const cotTipoData   = { labels:Object.keys(tiposCot), datasets:[{ data:Object.values(tiposCot), backgroundColor:PAL, borderRadius:8, borderSkipped:false }] };
  const cliTipoData   = { labels:Object.keys(tiposCli), datasets:[{ data:Object.values(tiposCli), backgroundColor:PAL, borderWidth:0, hoverOffset:8 }] };
  const progresoData  = { labels:topProy.map(p=>p.nombre?.length>15?p.nombre.slice(0,13)+'…':p.nombre), datasets:[{ data:topProy.map(p=>Number(p.progreso)||0), backgroundColor:topProy.map(p=>Number(p.progreso)===100?'#38a169':Number(p.progreso)>=60?'#c9a84c':'#1a3c5e'), borderRadius:6, borderSkipped:false }] };
  const presupData    = { labels:topPresp.map(p=>p.nombre?.length>12?p.nombre.slice(0,10)+'…':p.nombre), datasets:[{ data:topPresp.map(p=>Number(p.presupuestoTotal)), backgroundColor:PAL, borderRadius:8, borderSkipped:false }] };
  const cliEstadoData = { labels:['Pendiente','Aprobada','Rechazada','Frecuentes'], datasets:[{ data:[cliData.filter(c=>c.estadoSolicitud==='Pendiente').length,cliData.filter(c=>c.estadoSolicitud==='Aprobada').length,cliData.filter(c=>c.estadoSolicitud==='Rechazada').length,cliData.filter(c=>c.clienteFrecuente).length], backgroundColor:['#d69e2e','#38a169','#e53e3e','#c9a84c'], borderRadius:6, borderSkipped:false }] };

  const presupOpts = { ...barOpts(), scales: { ...barOpts().scales, y: { ...barOpts().scales.y, ticks: { ...barOpts().scales.y.ticks, callback: v=>fmt(v) } } } };

  const sec = { background:'#fff', borderRadius:14, padding:'22px 24px', border:'1px solid #e2e8f0', boxShadow:'0 2px 8px rgba(0,0,0,0.05)' };
  const secTitle = (t) => <h3 style={{ fontSize:15, fontWeight:700, color:'#1a3c5e', margin:'0 0 6px', display:'flex', alignItems:'center', gap:8 }}><span style={{ width:4, height:18, background:'#c9a84c', borderRadius:2, display:'inline-block' }}/>{t}</h3>;
  const secDesc  = (t) => <p style={{ fontSize:13, color:'#718096', margin:'0 0 16px' }}>{t}</p>;
  const noData   = (msg) => <div style={{ textAlign:'center', padding:'40px 0', color:'#718096' }}><div style={{ fontSize:36 }}>📭</div><p style={{ fontSize:13, marginTop:8 }}>{msg}</p></div>;

  return (
    <div className="adm-content">
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:22 }}>
        <div>
          <h2 style={{ fontSize:18, fontWeight:800, color:'#1a3c5e', margin:0 }}>📡 Dashboard en Tiempo Real</h2>
          <p style={{ fontSize:12, color:'#718096', margin:'4px 0 0' }}>
            {lastUpdate?`🕐 Actualizado: ${lastUpdate.toLocaleTimeString('es-CO')} · Auto-refresh 30s`:'Cargando…'}
          </p>
        </div>
        <button onClick={()=>cargar(true)} disabled={refreshing}
          style={{ display:'flex', alignItems:'center', gap:7, padding:'10px 20px', borderRadius:8, border:'none', fontFamily:'Poppins', fontSize:13, fontWeight:600, cursor:refreshing?'not-allowed':'pointer', background:refreshing?'#f5f7fa':'linear-gradient(135deg,#1a3c5e,#0f2540)', color:refreshing?'#718096':'#fff' }}>
          <span style={{ display:'inline-block', animation:refreshing?'spin 1s linear infinite':'none' }}>🔄</span>
          {refreshing?'Actualizando…':'Actualizar'}
        </button>
      </div>

      {/* KPI Cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(175px,1fr))', gap:16, marginBottom:24 }}>
        {[
          { icon:'👤', label:'Clientes',         value:cliData.length,         sub:`${cliData.filter(c=>c.clienteFrecuente).length} frecuentes`,  color:'#c9a84c' },
          { icon:'🏗️', label:'Proyectos',         value:allProy.length,         sub:`${resProy.completados||0} completados`,                       color:'#1a3c5e' },
          { icon:'👷', label:'Empleados',         value:empData.length,         sub:'Personal registrado',                                         color:'#38a169' },
          { icon:'📋', label:'Cotizaciones',       value:cotData.length,         sub:`${resCot.pendientes||0} pendientes`,                          color:'#d69e2e' },
          { icon:'💰', label:'Presupuesto Total',  value:fmt(presupuestoTotal),  sub:'En todos los proyectos',                                      color:'#7c3aed' },
          { icon:'📈', label:'Progreso Promedio',  value:`${promedioProgreso}%`, sub:'Avance general obras',                                        color:'#2d6a9f' },
        ].map((k,i)=>(
          <div key={i} style={{ background:'#fff', borderRadius:14, padding:'18px 16px', border:'1px solid #e2e8f0', boxShadow:'0 2px 8px rgba(0,0,0,0.05)', borderTop:`4px solid ${k.color}` }}>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <div style={{ width:46, height:46, borderRadius:12, background:`${k.color}18`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>{k.icon}</div>
              <div>
                <p style={{ fontSize:11, color:'#718096', margin:0, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.5px' }}>{k.label}</p>
                <p style={{ fontSize:26, fontWeight:800, color:k.color, margin:'2px 0 0', lineHeight:1 }}>{k.value}</p>
                <span style={{ fontSize:11, color:'#718096' }}>{k.sub}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fila 1: Resumen General + Cotizaciones Estado */}
      <div style={{ display:'grid', gridTemplateColumns:'3fr 2fr', gap:20, marginBottom:20 }}>
        <div style={sec}>
          {secTitle('📊 Resumen General del Sistema')}
          {secDesc('Total de registros por categoría.')}
          <div style={{ height:300 }}>
            {resumenData.datasets[0].data.every(v=>v===0)?noData('Sin datos'):<Bar data={resumenData} options={barOpts()} />}
          </div>
        </div>
        <div style={sec}>
          {secTitle('📋 Estado de Cotizaciones')}
          {secDesc('Distribución actual de solicitudes.')}
          <div style={{ height:300 }}>
            {(resCot.pendientes||0)+(resCot.aprobadas||0)+(resCot.rechazadas||0)===0?noData('Sin cotizaciones'):<Doughnut data={cotEstadoData} options={pieOpts} />}
          </div>
        </div>
      </div>

      {/* Fila 2: Progreso + Estado Proyectos */}
      <div style={{ display:'grid', gridTemplateColumns:'3fr 2fr', gap:20, marginBottom:20 }}>
        <div style={sec}>
          {secTitle('📈 Progreso de Proyectos')}
          {secDesc('Porcentaje de avance por proyecto.')}
          <div style={{ height:300 }}>
            {topProy.length===0?noData('Sin proyectos'):<Bar data={progresoData} options={hBarOpts} />}
          </div>
        </div>
        <div style={sec}>
          {secTitle('🏗️ Estado de Proyectos')}
          {secDesc('Distribución por estado actual.')}
          <div style={{ height:300 }}>
            {allProy.length===0?noData('Sin proyectos'):<Doughnut data={proyEstadoData} options={pieOpts} />}
          </div>
        </div>
      </div>

      {/* Fila 3: Cotizaciones Tipo + Clientes Tipo */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:20 }}>
        <div style={sec}>
          {secTitle('🎯 Cotizaciones por Tipo')}
          {secDesc('Tipos de obra más solicitados.')}
          <div style={{ height:280 }}>
            {Object.keys(tiposCot).length===0?noData('Sin cotizaciones'):<Bar data={cotTipoData} options={barOpts()} />}
          </div>
        </div>
        <div style={sec}>
          {secTitle('👤 Clientes por Tipo de Proyecto')}
          {secDesc('Interés de los clientes registrados.')}
          <div style={{ height:280 }}>
            {Object.keys(tiposCli).length===0?noData('Sin datos de tipo'):<Doughnut data={cliTipoData} options={pieOpts} />}
          </div>
        </div>
      </div>

      {/* Fila 4: Presupuesto + Clientes Estado */}
      <div style={{ display:'grid', gridTemplateColumns:'3fr 2fr', gap:20, marginBottom:20 }}>
        <div style={sec}>
          {secTitle('💰 Presupuesto por Proyecto (Top 5)')}
          {secDesc('Proyectos con mayor inversión.')}
          <div style={{ height:280 }}>
            {topPresp.length===0?noData('Sin datos de presupuesto'):<Bar data={presupData} options={presupOpts} />}
          </div>
        </div>
        <div style={sec}>
          {secTitle('📌 Estado de Clientes')}
          {secDesc('Solicitudes y clientes frecuentes.')}
          <div style={{ height:280 }}>
            <Bar data={cliEstadoData} options={hBarOpts} />
          </div>
        </div>
      </div>

      {/* Fila 5: Tablas */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
        <div style={sec}>
          {secTitle('📋 Últimas Cotizaciones')}
          {cotData.length===0?noData('Sin cotizaciones'):
            cotData.slice(0,6).map(c=>{
              const b=c.estado==='Aprobada'?{bg:'#d1fae5',col:'#065f46'}:c.estado==='Rechazada'?{bg:'#fee2e2',col:'#991b1b'}:{bg:'#fef3c7',col:'#92400e'};
              return (
                <div key={c.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'11px 0', borderBottom:'1px solid #f0f4f8' }}>
                  <div>
                    <p style={{ margin:0, fontWeight:600, fontSize:14, color:'#1a3c5e' }}>{c.nombre}</p>
                    <span style={{ fontSize:12, color:'#718096' }}>{c.email} · {c.tipo||'Sin tipo'}</span>
                  </div>
                  <span style={{ fontSize:12, fontWeight:700, padding:'4px 12px', borderRadius:20, background:b.bg, color:b.col, whiteSpace:'nowrap' }}>{c.estado}</span>
                </div>
              );
            })
          }
        </div>
        <div style={sec}>
          {secTitle('🏗️ Proyectos Recientes')}
          {allProy.length===0?noData('Sin proyectos'):
            allProy.slice(0,6).map(p=>(
              <div key={p.id} style={{ padding:'11px 0', borderBottom:'1px solid #f0f4f8' }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontSize:14, fontWeight:600, color:'#1a3c5e' }}>{p.nombre}</span>
                  <span style={{ fontSize:14, fontWeight:700, color:'#1a3c5e' }}>{p.progreso}%</span>
                </div>
                <div style={{ background:'#e2e8f0', height:7, borderRadius:7, overflow:'hidden' }}>
                  <div style={{ height:'100%', borderRadius:7, width:`${p.progreso}%`, transition:'width 0.5s', background:Number(p.progreso)===100?'#38a169':'linear-gradient(90deg,#1a3c5e,#c9a84c)' }} />
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}

/* ─── Clientes ─────────────────────────────────────── */
function ClientesSection() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filtro, setFiltro]     = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [editId, setEditId]     = useState(null);
  const [editData, setEditData] = useState({});

  const cargar = async () => {
    try { const d = await clientesAPI.obtenerTodos(); setClientes(d); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };
  useEffect(() => { cargar(); }, []);

  const cambiarEstado    = async (id, estado)    => { try { await clientesAPI.cambiarEstado(id, estado); cargar(); } catch (e) { alert('Error: ' + e.message); } };
  const marcarFrecuente  = async (id, frecuente) => { try { await clientesAPI.marcarFrecuente(id, frecuente); cargar(); } catch (e) { alert('Error: ' + e.message); } };
  const guardarEdicion   = async (id)            => { try { await clientesAPI.actualizar(id, editData); setEditId(null); cargar(); } catch (e) { alert('Error: ' + e.message); } };
  const eliminar         = async (id)            => { if (!window.confirm('¿Eliminar este cliente?')) return; try { await clientesAPI.eliminar(id); cargar(); } catch (e) { alert('Error: ' + e.message); } };

  const iniciarEdicion = (c) => {
    setEditData({ nombre: c.nombre || '', apellido: c.apellido || '', correo: c.correo || '', telefono: c.telefono || '', direccion: c.direccion || '', tipoCliente: c.tipoCliente || '', proyectoInteresado: c.proyectoInteresado || '', presupuestoEstimado: c.presupuestoEstimado || '', formaPagoPreferida: c.formaPagoPreferida || '', estadoSolicitud: c.estadoSolicitud || 'Pendiente', comentarios: c.comentarios || '', usuario: c.usuario, contrasena: c.contrasena, rol: c.rol, activo: c.activo, clienteFrecuente: c.clienteFrecuente });
    setEditId(c.id);
  };

  let filtrados = filtro === 'Todos' ? clientes : clientes.filter(c => c.estadoSolicitud === filtro);
  if (busqueda) filtrados = filtrados.filter(c => c.nombre?.toLowerCase().includes(busqueda.toLowerCase()) || c.correo?.toLowerCase().includes(busqueda.toLowerCase()) || c.telefono?.includes(busqueda));

  const pendientes = clientes.filter(c => c.estadoSolicitud === 'Pendiente').length;
  const aprobados  = clientes.filter(c => c.estadoSolicitud === 'Aprobada').length;
  const frecuentes = clientes.filter(c => c.clienteFrecuente).length;

  const getBadge = (estado) => {
    if (estado === 'Aprobada')  return { bg: '#d1fae5', color: '#065f46' };
    if (estado === 'Rechazada') return { bg: '#fee2e2', color: '#991b1b' };
    return { bg: '#fef3c7', color: '#92400e' };
  };

  return (
    <div className="adm-content">
      <div className="adm-stats-grid" style={{ marginBottom: '20px' }}>
        {[{ label: 'Total', val: clientes.length, color: '#1a3c5e' }, { label: 'Pendientes', val: pendientes, color: '#d69e2e' }, { label: 'Aprobados', val: aprobados, color: '#38a169' }, { label: 'Frecuentes', val: frecuentes, color: '#c9a84c' }].map((s, i) => (
          <div className="adm-stat-card" key={i}><h3>{s.label}</h3><p style={{ color: s.color }}>{s.val}</p></div>
        ))}
      </div>
      <div className="adm-section">
        <div className="adm-section-header" style={{ flexWrap: 'wrap', gap: '12px' }}>
          <h2>👤 Clientes Registrados</h2>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input type="text" placeholder="🔍 Buscar..." value={busqueda} onChange={e => setBusqueda(e.target.value)}
              style={{ padding: '7px 14px', borderRadius: '20px', border: '1px solid #e2e8f0', fontFamily: 'Poppins', fontSize: '13px', width: '240px' }} />
            <div style={{ display: 'flex', gap: '6px' }}>
              {['Todos', 'Pendiente', 'Aprobada', 'Rechazada'].map(f => (
                <button key={f} onClick={() => setFiltro(f)}
                  style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid #e2e8f0', cursor: 'pointer', fontFamily: 'Poppins', fontSize: '12px', fontWeight: '600', background: filtro === f ? '#1a3c5e' : '#f5f7fa', color: filtro === f ? '#fff' : '#718096' }}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading && <p className="adm-muted">Cargando clientes...</p>}
        {!loading && filtrados.length === 0 && <div className="adm-empty-state"><span>👤</span><p>No hay clientes {filtro !== 'Todos' ? `con estado "${filtro}"` : 'registrados aún'}.</p></div>}

        {filtrados.map(c => {
          const badge = getBadge(c.estadoSolicitud);
          const isEditing = editId === c.id;
          return (
            <div className="adm-proyecto-item" key={c.id} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg,#1a3c5e,#2d6a9f)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '700', fontSize: '17px', flexShrink: 0 }}>
                    {c.nombre?.charAt(0)?.toUpperCase()}
                  </div>
                  <div>
                    <strong style={{ fontSize: '15px', color: '#1a3c5e', display: 'block' }}>
                      {c.nombre} {c.apellido && c.apellido !== '-' ? c.apellido : ''}
                      {c.clienteFrecuente && <span style={{ marginLeft: '8px', background: '#fef3c7', color: '#92400e', fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '10px' }}>⭐ FRECUENTE</span>}
                    </strong>
                    <span style={{ fontSize: '12px', color: '#718096' }}>{c.correo} · {c.telefono || 'Sin teléfono'}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ background: badge.bg, color: badge.color, fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px' }}>{c.estadoSolicitud}</span>
                  <button onClick={() => isEditing ? setEditId(null) : iniciarEdicion(c)}
                    style={{ padding: '6px 12px', borderRadius: '7px', border: '1px solid #e2e8f0', background: isEditing ? '#1a3c5e' : '#f5f7fa', color: isEditing ? '#fff' : '#1a3c5e', cursor: 'pointer', fontFamily: 'Poppins', fontSize: '12px', fontWeight: '600' }}>
                    {isEditing ? '✕ Cancelar' : '✏️ Editar'}
                  </button>
                  <button className="adm-btn-eliminar" onClick={() => eliminar(c.id)}>🗑</button>
                </div>
              </div>

              {!isEditing ? (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(185px,1fr))', gap: '10px', marginBottom: '12px' }}>
                    {[
                      { label: '🪪 Tipo Doc.',         val: c.tipoDocumento     || 'No registrado' },
                      { label: '🔢 Núm. Documento',    val: c.numeroDocumento   || 'No registrado' },
                      { label: '🏠 Tipo Proyecto',     val: c.tipoCliente       || 'No especificado' },
                      { label: '💰 Presupuesto',       val: c.presupuestoEstimado ? `$${Number(c.presupuestoEstimado).toLocaleString('es-CO')}` : 'No definido' },
                      { label: '💳 Forma de Pago',     val: c.formaPagoPreferida || 'No especificada' },
                      { label: '📅 Fecha Registro',    val: c.fechaRegistro      || 'No disponible' },
                    ].map((f, i) => (
                      <div key={i} style={{ fontSize: '13px' }}>
                        <strong style={{ color: '#718096', display: 'block', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{f.label}</strong>
                        <span style={{ color: '#2d3748' }}>{f.val}</span>
                      </div>
                    ))}
                  </div>
                  {c.comentarios && (
                    <div style={{ background: '#f5f7fa', borderLeft: '3px solid #c9a84c', borderRadius: '6px', padding: '10px 14px', marginBottom: '12px', fontSize: '13px', color: '#718096' }}>
                      <strong style={{ color: '#2d3748' }}>💬 Descripción: </strong>{c.comentarios}
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button onClick={() => cambiarEstado(c.id, 'Aprobada')}   style={{ background: '#d1fae5', color: '#065f46', border: '1px solid #a7f3d0', padding: '6px 14px', borderRadius: '7px', cursor: 'pointer', fontSize: '12px', fontWeight: '700', fontFamily: 'Poppins' }}>✓ Aprobar</button>
                    <button onClick={() => cambiarEstado(c.id, 'Rechazada')}  style={{ background: '#fee2e2', color: '#991b1b', border: '1px solid #fca5a5', padding: '6px 14px', borderRadius: '7px', cursor: 'pointer', fontSize: '12px', fontWeight: '700', fontFamily: 'Poppins' }}>✗ Rechazar</button>
                    <button onClick={() => cambiarEstado(c.id, 'Pendiente')}  style={{ background: '#fef3c7', color: '#92400e', border: '1px solid #fde68a', padding: '6px 14px', borderRadius: '7px', cursor: 'pointer', fontSize: '12px', fontWeight: '700', fontFamily: 'Poppins' }}>↺ Pendiente</button>
                    <button onClick={() => marcarFrecuente(c.id, !c.clienteFrecuente)}
                      style={{ background: c.clienteFrecuente ? '#fef3c7' : '#f5f7fa', color: c.clienteFrecuente ? '#92400e' : '#718096', border: '1px solid #e2e8f0', padding: '6px 14px', borderRadius: '7px', cursor: 'pointer', fontSize: '12px', fontWeight: '700', fontFamily: 'Poppins' }}>
                      {c.clienteFrecuente ? '⭐ Quitar Frecuente' : '☆ Marcar Frecuente'}
                    </button>
                  </div>
                </>
              ) : (
                <div style={{ background: '#f5f7fa', borderRadius: '10px', padding: '18px', marginTop: '8px' }}>
                  <p style={{ fontSize: '12px', color: '#718096', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700', marginBottom: '14px' }}>Editar datos del cliente</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                    {[{ label: 'Nombre', key: 'nombre', type: 'text' }, { label: 'Apellido', key: 'apellido', type: 'text' }, { label: 'Correo', key: 'correo', type: 'email' }, { label: 'Teléfono', key: 'telefono', type: 'text' }, { label: 'Dirección', key: 'direccion', type: 'text' }, { label: 'Presupuesto (COP)', key: 'presupuestoEstimado', type: 'number' }].map((f, i) => (
                      <div key={i} style={{ marginBottom: '12px' }}>
                        <label style={{ fontSize: '11px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700', display: 'block', marginBottom: '5px' }}>{f.label}</label>
                        <input type={f.type} value={editData[f.key] || ''} onChange={e => setEditData({ ...editData, [f.key]: e.target.value })}
                          style={{ width: '100%', padding: '9px 12px', border: '2px solid #e2e8f0', borderRadius: '8px', fontFamily: 'Poppins', fontSize: '13px', background: '#fff' }} />
                      </div>
                    ))}
                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ fontSize: '11px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700', display: 'block', marginBottom: '5px' }}>Tipo Proyecto</label>
                      <select value={editData.tipoCliente || ''} onChange={e => setEditData({ ...editData, tipoCliente: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', border: '2px solid #e2e8f0', borderRadius: '8px', fontFamily: 'Poppins', fontSize: '13px', background: '#fff' }}>
                        <option value="">Selecciona...</option>
                        <option value="residencial">Residencial</option>
                        <option value="comercial">Comercial</option>
                        <option value="remodelacion">Remodelación</option>
                        <option value="otro">Otro</option>
                      </select>
                    </div>
                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ fontSize: '11px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700', display: 'block', marginBottom: '5px' }}>Forma de Pago</label>
                      <select value={editData.formaPagoPreferida || ''} onChange={e => setEditData({ ...editData, formaPagoPreferida: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', border: '2px solid #e2e8f0', borderRadius: '8px', fontFamily: 'Poppins', fontSize: '13px', background: '#fff' }}>
                        <option value="">Selecciona...</option>
                        <option value="Contado">Contado</option>
                        <option value="Crédito">Crédito</option>
                        <option value="Cuotas">Cuotas</option>
                        <option value="Financiación">Financiación bancaria</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ fontSize: '11px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700', display: 'block', marginBottom: '5px' }}>Comentarios</label>
                    <textarea value={editData.comentarios || ''} onChange={e => setEditData({ ...editData, comentarios: e.target.value })} rows="3"
                      style={{ width: '100%', padding: '9px 12px', border: '2px solid #e2e8f0', borderRadius: '8px', fontFamily: 'Poppins', fontSize: '13px', resize: 'vertical', background: '#fff' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => guardarEdicion(c.id)}
                      style={{ background: '#1a3c5e', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontFamily: 'Poppins', fontSize: '13px', fontWeight: '600' }}>
                      ✓ Guardar Cambios
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Cotizaciones ── */
function CotizacionesSection() {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro]   = useState('Todos');

  const cargar = async () => { try { const d = await cotizacionesAPI.obtenerTodas(); setCotizaciones(d); } catch (e) { console.error(e); } finally { setLoading(false); } };
  useEffect(() => { cargar(); }, []);
  const cambiarEstado = async (id, estado) => { try { await cotizacionesAPI.cambiarEstado(id, estado); cargar(); } catch (e) { alert('Error: ' + e.message); } };
  const eliminar      = async (id)         => { if (!window.confirm('¿Eliminar?')) return; try { await cotizacionesAPI.eliminar(id); cargar(); } catch (e) { alert('Error: ' + e.message); } };

  const filtradas  = filtro === 'Todos' ? cotizaciones : cotizaciones.filter(c => c.estado === filtro);
  const pendientes = cotizaciones.filter(c => c.estado === 'Pendiente').length;
  const aprobadas  = cotizaciones.filter(c => c.estado === 'Aprobada').length;
  const rechazadas = cotizaciones.filter(c => c.estado === 'Rechazada').length;

  return (
    <div className="adm-content">
      <div className="adm-stats-grid" style={{ marginBottom: '20px' }}>
        {[{ label: 'Total', val: cotizaciones.length, color: '#1a3c5e' }, { label: 'Pendientes', val: pendientes, color: '#d69e2e' }, { label: 'Aprobadas', val: aprobadas, color: '#38a169' }, { label: 'Rechazadas', val: rechazadas, color: '#e53e3e' }].map((s, i) => (
          <div className="adm-stat-card" key={i}><h3>{s.label}</h3><p style={{ color: s.color }}>{s.val}</p></div>
        ))}
      </div>
      <div className="adm-section">
        <div className="adm-section-header">
          <h2>Solicitudes de Cotización</h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['Todos', 'Pendiente', 'Aprobada', 'Rechazada'].map(f => (
              <button key={f} onClick={() => setFiltro(f)}
                style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid #e2e8f0', cursor: 'pointer', fontFamily: 'Poppins', fontSize: '12px', fontWeight: '600', background: filtro === f ? '#1a3c5e' : '#f5f7fa', color: filtro === f ? '#fff' : '#718096' }}>
                {f}
              </button>
            ))}
          </div>
        </div>
        {loading && <p className="adm-muted">Cargando...</p>}
        {!loading && filtradas.length === 0 && <div className="adm-empty-state"><span>📋</span><p>No hay cotizaciones {filtro !== 'Todos' ? `con estado "${filtro}"` : 'registradas'}.</p></div>}
        {filtradas.map(c => (
          <div className="cot-item" key={c.id}>
            <div className="cot-item-header">
              <h3>#{c.id} — {c.nombre}</h3>
              <span className={`cot-badge cot-badge-${c.estado?.toLowerCase()}`}>{c.estado}</span>
            </div>
            <div className="cot-item-grid">
              <div className="cot-item-field"><strong>Email</strong><span>{c.email}</span></div>
              <div className="cot-item-field"><strong>Teléfono</strong><span>{c.telefono}</span></div>
              <div className="cot-item-field"><strong>Tipo</strong><span style={{ textTransform: 'capitalize' }}>{c.tipo}</span></div>
              <div className="cot-item-field"><strong>Fecha</strong><span>{c.fechaSolicitud ? new Date(c.fechaSolicitud).toLocaleString('es-CO') : '-'}</span></div>
            </div>
            <div className="cot-desc"><strong>Descripción:</strong> {c.descripcion}</div>
            <div className="cot-actions">
              <button className="cot-btn-aprobar"   onClick={() => cambiarEstado(c.id, 'Aprobada')}>✓ Aprobar</button>
              <button className="cot-btn-rechazar"  onClick={() => cambiarEstado(c.id, 'Rechazada')}>✗ Rechazar</button>
              <button className="cot-btn-pendiente" onClick={() => cambiarEstado(c.id, 'Pendiente')}>↺ Pendiente</button>
              <button className="adm-btn-eliminar"  onClick={() => eliminar(c.id)}>🗑 Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Proyectos ── */
function ProyectosAdminSection() {
  const [proyectos, setProyectos] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showForm, setShowForm]   = useState(false);
  const [editId, setEditId]       = useState(null);
  const [form, setForm] = useState({ nombre: '', ubicacion: '', progreso: 0, descripcion: '', estado: 'En progreso', fechaInicio: '', fechaFinEstimada: '', presupuestoTotal: '', gerenteEncargado: '' });

  const cargar      = async () => { try { const d = await proyectosAPI.obtenerTodos(); setProyectos(d); } catch (e) { console.error(e); } finally { setLoading(false); } };
  useEffect(() => { cargar(); }, []);
  const resetForm   = () => { setForm({ nombre: '', ubicacion: '', progreso: 0, descripcion: '', estado: 'En progreso', fechaInicio: '', fechaFinEstimada: '', presupuestoTotal: '', gerenteEncargado: '' }); setEditId(null); setShowForm(false); };
  const handleSubmit = async (e) => { e.preventDefault(); if (!form.nombre || !form.ubicacion) { alert('Nombre y ubicación son obligatorios.'); return; } try { const p = { ...form, progreso: Number(form.progreso), presupuestoTotal: form.presupuestoTotal ? Number(form.presupuestoTotal) : null }; if (editId) await proyectosAPI.actualizar(editId, p); else await proyectosAPI.crear(p); resetForm(); cargar(); } catch (e) { alert('Error: ' + e.message); } };
  const iniciarEdicion = (p) => { setForm({ nombre: p.nombre || '', ubicacion: p.ubicacion || '', progreso: p.progreso || 0, descripcion: p.descripcion || '', estado: p.estado || 'En progreso', fechaInicio: p.fechaInicio || '', fechaFinEstimada: p.fechaFinEstimada || '', presupuestoTotal: p.presupuestoTotal || '', gerenteEncargado: p.gerenteEncargado || '' }); setEditId(p.id); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const eliminar    = async (id) => { if (!window.confirm('¿Eliminar este proyecto?')) return; try { await proyectosAPI.eliminar(id); cargar(); } catch (e) { alert('Error: ' + e.message); } };
  const completados = proyectos.filter(p => Number(p.progreso) === 100).length;
  const enCurso     = proyectos.filter(p => Number(p.progreso) < 100).length;

  return (
    <div className="adm-content">
      <div className="adm-stats-grid" style={{ marginBottom: '20px' }}>
        {[{ label: 'Total', val: proyectos.length, color: '#1a3c5e' }, { label: 'En Progreso', val: enCurso, color: '#d69e2e' }, { label: 'Completados', val: completados, color: '#38a169' }].map((s, i) => (
          <div className="adm-stat-card" key={i}><h3>{s.label}</h3><p style={{ color: s.color }}>{s.val}</p></div>
        ))}
      </div>
      <div className="adm-section">
        <div className="adm-section-header">
          <h2>{editId ? '✏️ Editar Proyecto' : '➕ Nuevo Proyecto'}</h2>
          {!showForm
            ? <button className="adm-btn adm-btn-primary" onClick={() => setShowForm(true)}>+ Agregar Proyecto</button>
            : <button onClick={resetForm} style={{ background: 'none', border: 'none', color: '#718096', cursor: 'pointer', fontSize: '20px', lineHeight: 1 }}>✕</button>
          }
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} className="adm-form">
            <div className="adm-form-grid">
              <div className="adm-form-field"><label>Nombre *</label><input type="text" placeholder="Nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required /></div>
              <div className="adm-form-field"><label>Ubicación *</label><input type="text" placeholder="Ubicación" value={form.ubicacion} onChange={e => setForm({ ...form, ubicacion: e.target.value })} required /></div>
              <div className="adm-form-field"><label>Gerente</label><input type="text" placeholder="Gerente encargado" value={form.gerenteEncargado} onChange={e => setForm({ ...form, gerenteEncargado: e.target.value })} /></div>
              <div className="adm-form-field"><label>Estado</label><select value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value })}><option value="En progreso">En progreso</option><option value="Completado">Completado</option><option value="Pausado">Pausado</option><option value="Planeación">Planeación</option></select></div>
              <div className="adm-form-field"><label>Fecha Inicio</label><input type="date" value={form.fechaInicio} onChange={e => setForm({ ...form, fechaInicio: e.target.value })} /></div>
              <div className="adm-form-field"><label>Fecha Fin Estimada</label><input type="date" value={form.fechaFinEstimada} onChange={e => setForm({ ...form, fechaFinEstimada: e.target.value })} /></div>
              <div className="adm-form-field"><label>Presupuesto (COP)</label><input type="number" placeholder="Ej: 500000000" value={form.presupuestoTotal} onChange={e => setForm({ ...form, presupuestoTotal: e.target.value })} /></div>
              <div className="adm-form-field"><label>Progreso (%)</label><input type="number" min="0" max="100" value={form.progreso} onChange={e => setForm({ ...form, progreso: e.target.value })} /></div>
            </div>
            <div className="adm-form-field" style={{ marginBottom: '16px' }}><label>Descripción</label><textarea rows="3" placeholder="Descripción..." value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} style={{ width: '100%', padding: '11px 14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontFamily: 'Poppins', fontSize: '14px', resize: 'vertical' }} /></div>
            <button type="submit" className="adm-btn adm-btn-primary">{editId ? '✓ Guardar Cambios' : '+ Crear Proyecto'}</button>
          </form>
        )}
      </div>
      <div className="adm-section">
        <div className="adm-section-header"><h2>Proyectos Registrados</h2></div>
        {loading && <p className="adm-muted">Cargando...</p>}
        {!loading && proyectos.length === 0 && <div className="adm-empty-state"><span>🏗️</span><p>No hay proyectos aún.</p></div>}
        {proyectos.map(p => (
          <div className="adm-proyecto-item" key={p.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
              <div><h3>{p.nombre}</h3><span style={{ fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', background: p.estado === 'Completado' ? '#d1fae5' : p.estado === 'Pausado' ? '#fee2e2' : '#fef3c7', color: p.estado === 'Completado' ? '#065f46' : p.estado === 'Pausado' ? '#991b1b' : '#92400e' }}>{p.estado}</span></div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => iniciarEdicion(p)} style={{ padding: '6px 14px', borderRadius: '7px', border: '1px solid #e2e8f0', background: '#f5f7fa', cursor: 'pointer', fontFamily: 'Poppins', fontSize: '12px', fontWeight: '600', color: '#1a3c5e' }}>✏️ Editar</button>
                <button className="adm-btn-eliminar" onClick={() => eliminar(p.id)}>🗑 Eliminar</button>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '8px', marginBottom: '10px' }}>
              {[{ label: '📍 Ubicación', val: p.ubicacion || 'No definida' }, { label: '👤 Gerente', val: p.gerenteEncargado || 'No asignado' }, { label: '📅 Inicio', val: p.fechaInicio || 'No definida' }, { label: '🏁 Fin Est.', val: p.fechaFinEstimada || 'No definida' }, { label: '💰 Presupuesto', val: p.presupuestoTotal ? `$${Number(p.presupuestoTotal).toLocaleString('es-CO')}` : 'No definido' }].map((f, i) => (
                <div key={i} style={{ fontSize: '13px' }}><strong style={{ color: '#718096', display: 'block', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{f.label}</strong><span style={{ color: '#2d3748' }}>{f.val}</span></div>
              ))}
            </div>
            {p.descripcion && <p style={{ fontSize: '13px', color: '#718096', marginBottom: '10px', fontStyle: 'italic' }}>{p.descripcion}</p>}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="adm-barra" style={{ flex: 1 }}><div className="adm-avance" style={{ width: `${p.progreso}%` }} /></div>
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#1a3c5e', minWidth: '40px' }}>{p.progreso}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Empleados ── */
function EmpleadosSection() {
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showForm, setShowForm]   = useState(false);
  const [editId, setEditId]       = useState(null);
  const [form, setForm] = useState({ nombre: '', apellido: '', cargo: '', correo: '', telefono: '', direccion: '', area: '', salario: '', tipoContrato: '', fechaIngreso: '', nivelEstudio: '', experienciaAnios: '', jefeInmediato: '', horario: '', eps: '' });

  const cargar     = async () => { try { const d = await empleadosAPI.obtenerTodos(); setEmpleados(d); } catch (e) { console.error(e); } finally { setLoading(false); } };
  useEffect(() => { cargar(); }, []);
  const resetForm  = () => { setForm({ nombre: '', apellido: '', cargo: '', correo: '', telefono: '', direccion: '', area: '', salario: '', tipoContrato: '', fechaIngreso: '', nivelEstudio: '', experienciaAnios: '', jefeInmediato: '', horario: '', eps: '' }); setEditId(null); setShowForm(false); };
  const handleSubmit = async (e) => { e.preventDefault(); if (!form.nombre || !form.cargo || !form.correo || !form.telefono) { alert('Nombre, cargo, correo y teléfono son obligatorios.'); return; } try { const p = { nombre: form.nombre, apellido: form.apellido || '-', correo: form.correo, telefono: form.telefono, direccion: form.direccion || null, usuario: form.correo, contrasena: '1234', rol: 'Empleado', activo: true, cargo: form.cargo, area: form.area, salario: form.salario ? Number(form.salario) : null, tipoContrato: form.tipoContrato, fechaIngreso: form.fechaIngreso, nivelEstudio: form.nivelEstudio, experienciaAnios: form.experienciaAnios ? Number(form.experienciaAnios) : null, jefeInmediato: form.jefeInmediato, horario: form.horario, eps: form.eps }; if (editId) await empleadosAPI.actualizar(editId, p); else await empleadosAPI.crear(p); resetForm(); cargar(); } catch (e) { alert('Error: ' + e.message); } };
  const iniciarEdicion = (emp) => { setForm({ nombre: emp.nombre || '', apellido: emp.apellido || '', cargo: emp.cargo || '', correo: emp.correo || '', telefono: emp.telefono || '', direccion: emp.direccion || '', area: emp.area || '', salario: emp.salario || '', tipoContrato: emp.tipoContrato || '', fechaIngreso: emp.fechaIngreso || '', nivelEstudio: emp.nivelEstudio || '', experienciaAnios: emp.experienciaAnios || '', jefeInmediato: emp.jefeInmediato || '', horario: emp.horario || '', eps: emp.eps || '' }); setEditId(emp.id); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const eliminar   = async (id) => { try { await empleadosAPI.eliminar(id); cargar(); } catch (e) { alert('Error: ' + e.message); } };
  const cargosDistintos = [...new Set(empleados.map(e => e.cargo).filter(Boolean))].length;

  return (
    <div className="adm-content">
      <div className="adm-stats-grid" style={{ marginBottom: '20px' }}>
        {[{ label: 'Total Empleados', val: empleados.length, color: '#1a3c5e' }, { label: 'Cargos Distintos', val: cargosDistintos, color: '#c9a84c' }, { label: 'Último Registro', val: empleados.length > 0 ? empleados[empleados.length - 1].nombre : '-', color: '#38a169', small: true }].map((s, i) => (
          <div className="adm-stat-card" key={i}><h3>{s.label}</h3><p style={{ color: s.color, fontSize: s.small ? '16px' : '32px' }}>{s.val}</p></div>
        ))}
      </div>
      <div className="adm-section">
        <div className="adm-section-header">
          <h2>{editId ? '✏️ Editar Empleado' : '➕ Registrar Empleado'}</h2>
          {!showForm
            ? <button className="adm-btn adm-btn-primary" onClick={() => setShowForm(true)}>+ Registrar Empleado</button>
            : <button onClick={resetForm} style={{ background: 'none', border: 'none', color: '#718096', cursor: 'pointer', fontSize: '20px', lineHeight: 1 }}>✕</button>
          }
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} className="adm-form">
            <p style={{ fontSize: '12px', color: '#718096', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Información Personal</p>
            <div className="adm-form-grid">
              <div className="adm-form-field"><label>Nombre *</label><input type="text" placeholder="Ej: Juan" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required /></div>
              <div className="adm-form-field"><label>Apellido</label><input type="text" placeholder="Ej: Pérez" value={form.apellido} onChange={e => setForm({ ...form, apellido: e.target.value })} /></div>
              <div className="adm-form-field"><label>Correo *</label><input type="email" placeholder="Ej: juan@ballers.com" value={form.correo} onChange={e => setForm({ ...form, correo: e.target.value })} required /></div>
              <div className="adm-form-field"><label>Teléfono *</label><input type="text" placeholder="Ej: 3001234567" value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} required /></div>
              <div className="adm-form-field" style={{ gridColumn: '1 / -1' }}><label>Dirección</label><input type="text" placeholder="Ej: Calle 10 #45-20, Bogotá" value={form.direccion} onChange={e => setForm({ ...form, direccion: e.target.value })} /></div>
            </div>
            <p style={{ fontSize: '12px', color: '#718096', margin: '8px 0 16px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Información Laboral</p>
            <div className="adm-form-grid">
              <div className="adm-form-field"><label>Cargo *</label><input type="text" placeholder="Ej: Ingeniero Civil" value={form.cargo} onChange={e => setForm({ ...form, cargo: e.target.value })} required /></div>
              <div className="adm-form-field"><label>Área</label><input type="text" placeholder="Ej: Construcción" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} /></div>
              <div className="adm-form-field"><label>Salario (COP)</label><input type="number" placeholder="Ej: 3500000" value={form.salario} onChange={e => setForm({ ...form, salario: e.target.value })} /></div>
              <div className="adm-form-field"><label>Tipo Contrato</label><select value={form.tipoContrato} onChange={e => setForm({ ...form, tipoContrato: e.target.value })}><option value="">Selecciona...</option><option value="Indefinido">Indefinido</option><option value="Fijo">Término Fijo</option><option value="Obra">Obra o Labor</option><option value="Prestación">Prestación de Servicios</option></select></div>
              <div className="adm-form-field"><label>Fecha Ingreso</label><input type="date" value={form.fechaIngreso} onChange={e => setForm({ ...form, fechaIngreso: e.target.value })} /></div>
              <div className="adm-form-field"><label>Jefe Inmediato</label><input type="text" placeholder="Ej: Carlos Gómez" value={form.jefeInmediato} onChange={e => setForm({ ...form, jefeInmediato: e.target.value })} /></div>
              <div className="adm-form-field"><label>Nivel Estudio</label><select value={form.nivelEstudio} onChange={e => setForm({ ...form, nivelEstudio: e.target.value })}><option value="">Selecciona...</option><option value="Bachiller">Bachiller</option><option value="Técnico">Técnico</option><option value="Tecnólogo">Tecnólogo</option><option value="Profesional">Profesional</option><option value="Especialista">Especialista</option><option value="Magíster">Magíster</option></select></div>
              <div className="adm-form-field"><label>Años Experiencia</label><input type="number" min="0" placeholder="Ej: 5" value={form.experienciaAnios} onChange={e => setForm({ ...form, experienciaAnios: e.target.value })} /></div>
              <div className="adm-form-field"><label>Horario</label><input type="text" placeholder="Ej: Lun-Vie 8am-6pm" value={form.horario} onChange={e => setForm({ ...form, horario: e.target.value })} /></div>
              <div className="adm-form-field"><label>EPS</label><input type="text" placeholder="Ej: Sura" value={form.eps} onChange={e => setForm({ ...form, eps: e.target.value })} /></div>
            </div>
            <button type="submit" className="adm-btn adm-btn-primary" style={{ marginTop: '4px' }}>{editId ? '✓ Guardar Cambios' : '+ Registrar Empleado'}</button>
          </form>
        )}
      </div>
      <div className="adm-section">
        <div className="adm-section-header"><h2>Empleados Registrados</h2></div>
        {loading && <p className="adm-muted">Cargando empleados...</p>}
        {!loading && empleados.length === 0 && <div className="adm-empty-state"><span>👷</span><p>No hay empleados registrados aún.</p></div>}
        <ul className="adm-lista-empleados">
          {empleados.map(emp => (
            <li key={emp.id} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <div className="adm-emp-info">
                  <div className="adm-emp-avatar">{emp.nombre?.charAt(0)?.toUpperCase()}</div>
                  <div><span className="adm-emp-name">{emp.nombre} {emp.apellido !== '-' ? emp.apellido : ''}</span><span className="adm-emp-cargo">{emp.cargo} {emp.area ? `· ${emp.area}` : ''}</span></div>
                </div>
                <div className="adm-emp-btns">
                  <button onClick={() => iniciarEdicion(emp)}>✏️ Editar</button>
                  <button onClick={() => eliminar(emp.id)} style={{ background: 'rgba(229,62,62,0.1)', color: '#e53e3e', borderColor: 'rgba(229,62,62,0.2)' }}>🗑</button>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '8px', width: '100%', paddingLeft: '50px' }}>
                {[{ label: '📧 Correo', val: emp.correo }, { label: '📱 Teléfono', val: emp.telefono }, { label: '📍 Dirección', val: emp.direccion || 'No definida' }, { label: '💰 Salario', val: emp.salario ? `$${Number(emp.salario).toLocaleString('es-CO')}` : 'No definido' }, { label: '📄 Contrato', val: emp.tipoContrato || 'No definido' }, { label: '📅 Ingreso', val: emp.fechaIngreso || 'No definida' }, { label: '🎓 Estudio', val: emp.nivelEstudio || 'No definido' }, { label: '⏱ Exp.', val: emp.experienciaAnios ? `${emp.experienciaAnios} años` : 'No definida' }, { label: '⏰ Horario', val: emp.horario || 'No definido' }, { label: '🏥 EPS', val: emp.eps || 'No definida' }, { label: '👤 Jefe', val: emp.jefeInmediato || 'No asignado' }].map((f, i) => (
                  <div key={i} style={{ fontSize: '12px' }}><strong style={{ color: '#718096', display: 'block', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{f.label}</strong><span style={{ color: '#2d3748' }}>{f.val}</span></div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ─── Reportes ── */
function ReportesSection() {
  const [resumen, setResumen] = useState(null);
  const [loading, setLoading] = useState(false);
  const generarResumen = async () => {
    setLoading(true); setResumen(null);
    try {
      const [resProy, resEmp, resCot, resCli] = await Promise.all([proyectosAPI.obtenerResumen(), empleadosAPI.obtenerTodos(), cotizacionesAPI.obtenerResumen(), clientesAPI.obtenerTodos()]);
      setResumen({ totalProyectos: resProy.total || 0, completados: resProy.completados || 0, enCurso: (resProy.total || 0) - (resProy.completados || 0), promedio: resProy.promedioProgreso ? Number(resProy.promedioProgreso).toFixed(1) : '0.0', totalEmpleados: resEmp.length || 0, totalClientes: resCli.length || 0, clientesFrecuentes: resCli.filter(c => c.clienteFrecuente).length || 0, totalCot: resCot.total || 0, cotPendientes: resCot.pendientes || 0, cotAprobadas: resCot.aprobadas || 0, cotRechazadas: resCot.rechazadas || 0, fecha: new Date().toLocaleString('es-CO') });
    } catch (e) { alert('Error: ' + e.message); }
    finally { setLoading(false); }
  };
  return (
    <div className="adm-content">
      <div className="adm-section">
        <div className="adm-section-header">
          <h2>📊 Generar Reporte</h2>
          <button className="adm-btn adm-btn-primary" onClick={generarResumen} disabled={loading}>{loading ? '⏳ Generando...' : '🔄 Generar Reporte'}</button>
        </div>
        <p style={{ color: '#718096', fontSize: '14px', marginBottom: '20px' }}>Genera un resumen completo con datos reales de la base de datos.</p>
        {!resumen && !loading && <div style={{ textAlign: 'center', padding: '50px', color: '#718096' }}><div style={{ fontSize: '56px', marginBottom: '14px' }}>📊</div><p>Presiona <strong>Generar Reporte</strong> para ver las métricas del sistema.</p></div>}
        {resumen && (
          <div style={{ marginTop: '8px' }}>
            <p style={{ fontSize: '12px', color: '#718096', marginBottom: '20px' }}>📅 Generado el {resumen.fecha}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '16px' }}>
              {[
                { title: '🏗️ Proyectos', bg: '#f0f7ff', border: '#bee3f8', tc: '#1a3c5e', items: [{ l: 'Total', v: resumen.totalProyectos }, { l: 'Completados', v: resumen.completados }, { l: 'En Curso', v: resumen.enCurso }, { l: 'Promedio', v: `${resumen.promedio}%` }] },
                { title: '👤 Clientes',  bg: '#fffbf0', border: '#fde68a', tc: '#92400e', items: [{ l: 'Total', v: resumen.totalClientes }, { l: 'Frecuentes', v: resumen.clientesFrecuentes }] },
                { title: '👷 Empleados', bg: '#f0fff4', border: '#c6f6d5', tc: '#276749', items: [{ l: 'Total', v: resumen.totalEmpleados }] },
                { title: '📋 Cotizaciones', bg: '#fff5f5', border: '#fed7d7', tc: '#9b2c2c', items: [{ l: 'Total', v: resumen.totalCot }, { l: 'Pendientes', v: resumen.cotPendientes }, { l: 'Aprobadas', v: resumen.cotAprobadas }, { l: 'Rechazadas', v: resumen.cotRechazadas }] },
              ].map((bloque, i) => (
                <div key={i} style={{ background: bloque.bg, border: `1px solid ${bloque.border}`, borderRadius: '12px', padding: '20px' }}>
                  <h3 style={{ color: bloque.tc, fontSize: '15px', marginBottom: '16px', fontWeight: '700' }}>{bloque.title}</h3>
                  <div className="adm-resumen">
                    {bloque.items.map((r, j) => (
                      <div className="adm-resumen-item" key={j}><strong>{r.l}</strong><span>{r.v}</span></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── AdminPage root ── */
export default function AdminPage({ navigate }) {
  const [active, setActive] = useState('Inicio');
  useEffect(() => { if (!localStorage.getItem('adminLogged')) { alert('Acceso denegado.'); navigate('login'); } }, [navigate]);
  const sections = { Inicio: <DashboardSection />, Dashboard: <DashboardRealTime />, Clientes: <ClientesSection />, Cotizaciones: <CotizacionesSection />, Proyectos: <ProyectosAdminSection />, Empleados: <EmpleadosSection />, Reportes: <ReportesSection /> };
  return (
    <div className="adm-container">
      <Sidebar active={active} setActive={setActive} navigate={navigate} />
      <div className="adm-main">
        <Topbar active={active} />
        {sections[active]}
      </div>
    </div>
  );
}