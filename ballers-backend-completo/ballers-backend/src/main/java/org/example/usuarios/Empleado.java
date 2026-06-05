package org.example.usuarios;

import jakarta.persistence.*;
import org.example.modelos.Usuario;

@Entity
@Table(name = "empleados")
@PrimaryKeyJoinColumn(name = "usuario_id")
public class Empleado extends Usuario {

    @Column(length = 100)
    private String cargo;

    private Double salario;

    @Column(name = "tipo_contrato", length = 50)
    private String tipoContrato;

    @Column(name = "fecha_ingreso")
    private String fechaIngreso;

    @Column(length = 100)
    private String area;

    @Column(name = "nivel_estudio", length = 80)
    private String nivelEstudio;

    @Column(name = "experiencia_anios")
    private Integer experienciaAnios;

    @Column(name = "jefe_inmediato", length = 100)
    private String jefeInmediato;

    @Column(length = 80)
    private String horario;

    @Column(length = 100)
    private String eps;

    public Empleado() {}

    public Empleado(Integer id, String nombre, String apellido, String correo, String telefono,
                    String direccion, String usuario, String contrasena, String rol, Boolean activo,
                    String cargo, Double salario, String tipoContrato, String fechaIngreso,
                    String area, String nivelEstudio, Integer experienciaAnios,
                    String jefeInmediato, String horario, String eps) {
        super(id, nombre, apellido, correo, telefono, direccion, usuario, contrasena, rol, activo);
        this.cargo = cargo;
        this.salario = salario;
        this.tipoContrato = tipoContrato;
        this.fechaIngreso = fechaIngreso;
        this.area = area;
        this.nivelEstudio = nivelEstudio;
        this.experienciaAnios = experienciaAnios;
        this.jefeInmediato = jefeInmediato;
        this.horario = horario;
        this.eps = eps;
    }

    public String getCargo() { return cargo; }
    public void setCargo(String cargo) { this.cargo = cargo; }
    public Double getSalario() { return salario; }
    public void setSalario(Double salario) { this.salario = salario; }
    public String getTipoContrato() { return tipoContrato; }
    public void setTipoContrato(String tipoContrato) { this.tipoContrato = tipoContrato; }
    public String getFechaIngreso() { return fechaIngreso; }
    public void setFechaIngreso(String fechaIngreso) { this.fechaIngreso = fechaIngreso; }
    public String getArea() { return area; }
    public void setArea(String area) { this.area = area; }
    public String getNivelEstudio() { return nivelEstudio; }
    public void setNivelEstudio(String nivelEstudio) { this.nivelEstudio = nivelEstudio; }
    public Integer getExperienciaAnios() { return experienciaAnios; }
    public void setExperienciaAnios(Integer experienciaAnios) { this.experienciaAnios = experienciaAnios; }
    public String getJefeInmediato() { return jefeInmediato; }
    public void setJefeInmediato(String jefeInmediato) { this.jefeInmediato = jefeInmediato; }
    public String getHorario() { return horario; }
    public void setHorario(String horario) { this.horario = horario; }
    public String getEps() { return eps; }
    public void setEps(String eps) { this.eps = eps; }
}
