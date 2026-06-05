package org.example.DAO;

import org.example.usuarios.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClienteDAO extends JpaRepository<Cliente, Integer> {

    // Buscar por correo
    Optional<Cliente> findByCorreo(String correo);

    // Buscar por usuario
    Optional<Cliente> findByUsuario(String usuario);

    // Buscar clientes activos
    List<Cliente> findByActivoTrue();

    // Buscar por estado de solicitud
    List<Cliente> findByEstadoSolicitud(String estadoSolicitud);

    // Buscar clientes frecuentes
    List<Cliente> findByClienteFrecuenteTrue();

    // Buscar por tipo de cliente
    List<Cliente> findByTipoCliente(String tipoCliente);

    // Contar clientes activos
    @Query("SELECT COUNT(c) FROM Cliente c WHERE c.activo = true")
    Long contarClientesActivos();
}
