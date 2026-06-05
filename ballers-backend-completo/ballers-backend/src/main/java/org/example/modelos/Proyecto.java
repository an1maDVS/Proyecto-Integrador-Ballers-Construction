package org.example.modelos;

import jakarta.persistence.*;

@Entity
@Table(name = "proyectos")
public class Proyecto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, length = 200)
    private String nombre;

    @Column(length = 200)
    private String ubicacion;

    @Column(nullable = false)
    private Integer progreso = 0;

    @Column(columnDefinition = "TEXT")
    private String descripcion;

    @Column(length = 50)
    private String estado = "En progreso";

    @Column(name = "fecha_inicio")
    private String fechaInicio;

    @Column(name = "fecha_fin_estimada")
    private String fechaFinEstimada;

    @Column(name = "presupuesto_total")
    private Double presupuestoTotal;

    @Column(name = "gerente_encargado", length = 100)
    private String gerenteEncargado;

    public Proyecto() {}

    public Proyecto(Integer id, String nombre, String ubicacion, Integer progreso, String descripcion,
                    String estado, String fechaInicio, String fechaFinEstimada,
                    Double presupuestoTotal, String gerenteEncargado) {
        this.id = id;
        this.nombre = nombre;
        this.ubicacion = ubicacion;
        this.progreso = progreso;
        this.descripcion = descripcion;
        this.estado = estado;
        this.fechaInicio = fechaInicio;
        this.fechaFinEstimada = fechaFinEstimada;
        this.presupuestoTotal = presupuestoTotal;
        this.gerenteEncargado = gerenteEncargado;
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getUbicacion() { return ubicacion; }
    public void setUbicacion(String ubicacion) { this.ubicacion = ubicacion; }
    public Integer getProgreso() { return progreso; }
    public void setProgreso(Integer progreso) { this.progreso = progreso; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
    public String getFechaInicio() { return fechaInicio; }
    public void setFechaInicio(String fechaInicio) { this.fechaInicio = fechaInicio; }
    public String getFechaFinEstimada() { return fechaFinEstimada; }
    public void setFechaFinEstimada(String fechaFinEstimada) { this.fechaFinEstimada = fechaFinEstimada; }
    public Double getPresupuestoTotal() { return presupuestoTotal; }
    public void setPresupuestoTotal(Double presupuestoTotal) { this.presupuestoTotal = presupuestoTotal; }
    public String getGerenteEncargado() { return gerenteEncargado; }
    public void setGerenteEncargado(String gerenteEncargado) { this.gerenteEncargado = gerenteEncargado; }
}
