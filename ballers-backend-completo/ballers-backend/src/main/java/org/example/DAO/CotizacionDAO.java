package org.example.DAO;

import org.example.modelos.Cotizacion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CotizacionDAO extends JpaRepository<Cotizacion, Integer> {

    // Buscar por estado
    List<Cotizacion> findByEstado(String estado);

    // Buscar por email del cliente
    List<Cotizacion> findByEmail(String email);

    // Buscar por tipo de proyecto
    List<Cotizacion> findByTipo(String tipo);

    // Contar por estado
    Long countByEstado(String estado);

    // Cotizaciones ordenadas por fecha (más recientes primero)
    @Query("SELECT c FROM Cotizacion c ORDER BY c.fechaSolicitud DESC")
    List<Cotizacion> findAllOrderByFechaDesc();

    // Buscar por nombre del cliente
    List<Cotizacion> findByNombreContainingIgnoreCase(String nombre);
}
