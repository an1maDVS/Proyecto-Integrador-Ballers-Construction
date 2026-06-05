package org.example.DAO;

import org.example.usuarios.Empleado;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmpleadoDAO extends JpaRepository<Empleado, Integer> {

    // Buscar por correo
    Optional<Empleado> findByCorreo(String correo);

    // Buscar por usuario
    Optional<Empleado> findByUsuario(String usuario);

    // Buscar empleados activos
    List<Empleado> findByActivoTrue();

    // Buscar por área
    List<Empleado> findByArea(String area);

    // Buscar por cargo
    List<Empleado> findByCargo(String cargo);

    // Contar empleados activos
    @Query("SELECT COUNT(e) FROM Empleado e WHERE e.activo = true")
    Long contarEmpleadosActivos();

    // Buscar por jefe inmediato
    List<Empleado> findByJefeInmediato(String jefeInmediato);
}
