package org.example.usuarios;

import jakarta.persistence.*;
import org.example.modelos.Usuario;

@Entity
@Table(name = "administradores")
@PrimaryKeyJoinColumn(name = "usuario_id")
public class Administrador extends Usuario {

    @Column(name = "nivel_acceso", length = 50)
    private String nivelAcceso;

    @Column(name = "fecha_registro")
    private String fechaRegistro;

    @Column(name = "area_encargada", length = 100)
    private String areaEncargada;

    @Column(name = "cantidad_usuarios_gestionados")
    private Integer cantidadUsuariosGestionados;

    @Column(name = "permisos_especiales", length = 200)
    private String permisosEspeciales;

    @Column(name = "acceso_total_sistema")
    private Boolean accesoTotalSistema = true;

    @Column(name = "horario_trabajo", length = 80)
    private String horarioTrabajo;

    @Column(name = "ultima_sesion")
    private String ultimaSesion;

    @Column(name = "codigo_empleado", length = 50)
    private String codigoEmpleado;

    @Column(columnDefinition = "TEXT")
    private String observaciones;

    public Administrador() {}

    public Administrador(Integer id, String nombre, String apellido, String correo, String telefono,
                         String direccion, String usuario, String contrasena, String rol, Boolean activo,
                         String nivelAcceso, String fechaRegistro, String areaEncargada,
                         Integer cantidadUsuariosGestionados, String permisosEspeciales,
                         Boolean accesoTotalSistema, String horarioTrabajo, String ultimaSesion,
                         String codigoEmpleado, String observaciones) {
        super(id, nombre, apellido, correo, telefono, direccion, usuario, contrasena, rol, activo);
        this.nivelAcceso = nivelAcceso;
        this.fechaRegistro = fechaRegistro;
        this.areaEncargada = areaEncargada;
        this.cantidadUsuariosGestionados = cantidadUsuariosGestionados;
        this.permisosEspeciales = permisosEspeciales;
        this.accesoTotalSistema = accesoTotalSistema;
        this.horarioTrabajo = horarioTrabajo;
        this.ultimaSesion = ultimaSesion;
        this.codigoEmpleado = codigoEmpleado;
        this.observaciones = observaciones;
    }

    public String getNivelAcceso() { return nivelAcceso; }
    public void setNivelAcceso(String nivelAcceso) { this.nivelAcceso = nivelAcceso; }
    public String getFechaRegistro() { return fechaRegistro; }
    public void setFechaRegistro(String fechaRegistro) { this.fechaRegistro = fechaRegistro; }
    public String getAreaEncargada() { return areaEncargada; }
    public void setAreaEncargada(String areaEncargada) { this.areaEncargada = areaEncargada; }
    public Integer getCantidadUsuariosGestionados() { return cantidadUsuariosGestionados; }
    public void setCantidadUsuariosGestionados(Integer cantidadUsuariosGestionados) { this.cantidadUsuariosGestionados = cantidadUsuariosGestionados; }
    public String getPermisosEspeciales() { return permisosEspeciales; }
    public void setPermisosEspeciales(String permisosEspeciales) { this.permisosEspeciales = permisosEspeciales; }
    public Boolean getAccesoTotalSistema() { return accesoTotalSistema; }
    public void setAccesoTotalSistema(Boolean accesoTotalSistema) { this.accesoTotalSistema = accesoTotalSistema; }
    public String getHorarioTrabajo() { return horarioTrabajo; }
    public void setHorarioTrabajo(String horarioTrabajo) { this.horarioTrabajo = horarioTrabajo; }
    public String getUltimaSesion() { return ultimaSesion; }
    public void setUltimaSesion(String ultimaSesion) { this.ultimaSesion = ultimaSesion; }
    public String getCodigoEmpleado() { return codigoEmpleado; }
    public void setCodigoEmpleado(String codigoEmpleado) { this.codigoEmpleado = codigoEmpleado; }
    public String getObservaciones() { return observaciones; }
    public void setObservaciones(String observaciones) { this.observaciones = observaciones; }
}
