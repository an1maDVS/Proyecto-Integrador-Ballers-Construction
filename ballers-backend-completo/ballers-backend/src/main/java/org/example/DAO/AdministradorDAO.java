package org.example.DAO;

import org.example.usuarios.Administrador;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AdministradorDAO extends JpaRepository<Administrador, Integer> {

    Optional<Administrador> findByCorreo(String correo);

    Optional<Administrador> findByUsuario(String usuario);

    // Login admin: buscar por usuario y contraseña
    Optional<Administrador> findByUsuarioAndContrasena(String usuario, String contrasena);

    List<Administrador> findByActivoTrue();

    List<Administrador> findByAreaEncargada(String areaEncargada);
}
