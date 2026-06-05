package org.example.DAO;

import org.example.modelos.Proyecto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProyectoDAO extends JpaRepository<Proyecto, Integer> {

    // Buscar por estado
    List<Proyecto> findByEstado(String estado);

    // Buscar por gerente encargado
    List<Proyecto> findByGerenteEncargado(String gerenteEncargado);

    // Proyectos completados (100%)
    List<Proyecto> findByProgreso(Integer progreso);

    // Proyectos en curso (progreso < 100)
    @Query("SELECT p FROM Proyecto p WHERE p.progreso < 100")
    List<Proyecto> findProyectosEnCurso();

    // Proyectos completados
    @Query("SELECT p FROM Proyecto p WHERE p.progreso = 100")
    List<Proyecto> findProyectosCompletados();

    // Contar por estado
    Long countByEstado(String estado);

    // Promedio de progreso
    @Query("SELECT AVG(p.progreso) FROM Proyecto p")
    Double promedioProgreso();
}
