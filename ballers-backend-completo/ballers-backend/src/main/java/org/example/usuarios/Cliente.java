package org.example.usuarios;

import jakarta.persistence.*;
import org.example.modelos.Usuario;

@Entity
@Table(name = "clientes")
@PrimaryKeyJoinColumn(name = "usuario_id")
public class Cliente extends Usuario {

    @Column(name = "tipo_documento", length = 30)
    private String tipoDocumento;

    @Column(name = "numero_documento", length = 30)
    private String numeroDocumento;

    @Column(name = "fecha_registro")
    private String fechaRegistro;

    @Column(name = "tipo_cliente", length = 50)
    private String tipoCliente;

    @Column(name = "proyecto_interesado", length = 200)
    private String proyectoInteresado;

    @Column(name = "presupuesto_estimado")
    private Double presupuestoEstimado;

    @Column(name = "forma_pago_preferida", length = 50)
    private String formaPagoPreferida;

    @Column(name = "cliente_frecuente")
    private Boolean clienteFrecuente = false;

    @Column(name = "estado_solicitud", length = 50)
    private String estadoSolicitud = "Pendiente";

    @Column(columnDefinition = "TEXT")
    private String comentarios;

    public Cliente() {}

    public Cliente(Integer id, String nombre, String apellido, String correo, String telefono,
                   String direccion, String usuario, String contrasena, String rol, Boolean activo,
                   String tipoDocumento, String numeroDocumento, String fechaRegistro, String tipoCliente,
                   String proyectoInteresado, Double presupuestoEstimado, String formaPagoPreferida,
                   Boolean clienteFrecuente, String estadoSolicitud, String comentarios) {
        super(id, nombre, apellido, correo, telefono, direccion, usuario, contrasena, rol, activo);
        this.tipoDocumento = tipoDocumento;
        this.numeroDocumento = numeroDocumento;
        this.fechaRegistro = fechaRegistro;
        this.tipoCliente = tipoCliente;
        this.proyectoInteresado = proyectoInteresado;
        this.presupuestoEstimado = presupuestoEstimado;
        this.formaPagoPreferida = formaPagoPreferida;
        this.clienteFrecuente = clienteFrecuente;
        this.estadoSolicitud = estadoSolicitud;
        this.comentarios = comentarios;
    }

    public String getTipoDocumento() { return tipoDocumento; }
    public void setTipoDocumento(String tipoDocumento) { this.tipoDocumento = tipoDocumento; }
    public String getNumeroDocumento() { return numeroDocumento; }
    public void setNumeroDocumento(String numeroDocumento) { this.numeroDocumento = numeroDocumento; }
    public String getFechaRegistro() { return fechaRegistro; }
    public void setFechaRegistro(String fechaRegistro) { this.fechaRegistro = fechaRegistro; }
    public String getTipoCliente() { return tipoCliente; }
    public void setTipoCliente(String tipoCliente) { this.tipoCliente = tipoCliente; }
    public String getProyectoInteresado() { return proyectoInteresado; }
    public void setProyectoInteresado(String proyectoInteresado) { this.proyectoInteresado = proyectoInteresado; }
    public Double getPresupuestoEstimado() { return presupuestoEstimado; }
    public void setPresupuestoEstimado(Double presupuestoEstimado) { this.presupuestoEstimado = presupuestoEstimado; }
    public String getFormaPagoPreferida() { return formaPagoPreferida; }
    public void setFormaPagoPreferida(String formaPagoPreferida) { this.formaPagoPreferida = formaPagoPreferida; }
    public Boolean getClienteFrecuente() { return clienteFrecuente; }
    public void setClienteFrecuente(Boolean clienteFrecuente) { this.clienteFrecuente = clienteFrecuente; }
    public String getEstadoSolicitud() { return estadoSolicitud; }
    public void setEstadoSolicitud(String estadoSolicitud) { this.estadoSolicitud = estadoSolicitud; }
    public String getComentarios() { return comentarios; }
    public void setComentarios(String comentarios) { this.comentarios = comentarios; }
}
