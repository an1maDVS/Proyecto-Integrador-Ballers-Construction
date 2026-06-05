package org.example.controladores;

import org.example.DAO.CotizacionDAO;
import org.example.modelos.Cotizacion;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cotizaciones")
public class CotizacionController {

    @Autowired
    private CotizacionDAO cotizacionDAO;

    // GET todas (ordenadas por fecha desc)
    @GetMapping
    public List<Cotizacion> obtenerTodas() {
        return cotizacionDAO.findAllOrderByFechaDesc();
    }

    // GET por ID
    @GetMapping("/{id}")
    public ResponseEntity<Cotizacion> obtenerPorId(@PathVariable Integer id) {
        return cotizacionDAO.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET por estado
    @GetMapping("/estado/{estado}")
    public List<Cotizacion> obtenerPorEstado(@PathVariable String estado) {
        return cotizacionDAO.findByEstado(estado);
    }

    // GET por tipo de proyecto
    @GetMapping("/tipo/{tipo}")
    public List<Cotizacion> obtenerPorTipo(@PathVariable String tipo) {
        return cotizacionDAO.findByTipo(tipo);
    }

    // GET resumen de cotizaciones
    @GetMapping("/resumen")
    public ResponseEntity<Map<String, Object>> resumen() {
        Map<String, Object> datos = Map.of(
            "total", cotizacionDAO.count(),
            "pendientes", cotizacionDAO.countByEstado("Pendiente"),
            "aprobadas", cotizacionDAO.countByEstado("Aprobada"),
            "rechazadas", cotizacionDAO.countByEstado("Rechazada")
        );
        return ResponseEntity.ok(datos);
    }

    // POST crear cotización (desde el frontend usuario)
    @PostMapping
    public ResponseEntity<Cotizacion> crear(@RequestBody Cotizacion cotizacion) {
        cotizacion.setEstado("Pendiente");
        cotizacion.setFechaSolicitud(LocalDateTime.now());
        return ResponseEntity.ok(cotizacionDAO.save(cotizacion));
    }

    // PATCH cambiar estado (Aprobar / Rechazar / Pendiente)
    @PatchMapping("/{id}/estado")
    public ResponseEntity<Cotizacion> cambiarEstado(@PathVariable Integer id, @RequestBody Map<String, String> body) {
        return cotizacionDAO.findById(id).map(c -> {
            c.setEstado(body.get("estado"));
            return ResponseEntity.ok(cotizacionDAO.save(c));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE eliminar cotización
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        if (!cotizacionDAO.existsById(id)) return ResponseEntity.notFound().build();
        cotizacionDAO.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
