package org.example.controladores;

import org.example.DAO.ProyectoDAO;
import org.example.modelos.Proyecto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/proyectos")
public class ProyectoController {

    @Autowired
    private ProyectoDAO proyectoDAO;

    // GET todos
    @GetMapping
    public List<Proyecto> obtenerTodos() {
        return proyectoDAO.findAll();
    }

    // GET por ID
    @GetMapping("/{id}")
    public ResponseEntity<Proyecto> obtenerPorId(@PathVariable Integer id) {
        return proyectoDAO.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET en curso
    @GetMapping("/en-curso")
    public List<Proyecto> obtenerEnCurso() {
        return proyectoDAO.findProyectosEnCurso();
    }

    // GET completados
    @GetMapping("/completados")
    public List<Proyecto> obtenerCompletados() {
        return proyectoDAO.findProyectosCompletados();
    }

    // GET por estado
    @GetMapping("/estado/{estado}")
    public List<Proyecto> obtenerPorEstado(@PathVariable String estado) {
        return proyectoDAO.findByEstado(estado);
    }

    // GET resumen estadístico
    @GetMapping("/resumen")
    public ResponseEntity<Map<String, Object>> resumen() {
        Map<String, Object> datos = Map.of(
            "total", proyectoDAO.count(),
            "completados", proyectoDAO.findProyectosCompletados().size(),
            "enCurso", proyectoDAO.findProyectosEnCurso().size(),
            "promedioProgreso", proyectoDAO.promedioProgreso() != null ? proyectoDAO.promedioProgreso() : 0
        );
        return ResponseEntity.ok(datos);
    }

    // POST crear proyecto
    @PostMapping
    public ResponseEntity<Proyecto> crear(@RequestBody Proyecto proyecto) {
        if (proyecto.getProgreso() == null) proyecto.setProgreso(0);
        if (proyecto.getEstado() == null) proyecto.setEstado("En progreso");
        return ResponseEntity.ok(proyectoDAO.save(proyecto));
    }

    // PUT actualizar proyecto completo
    @PutMapping("/{id}")
    public ResponseEntity<Proyecto> actualizar(@PathVariable Integer id, @RequestBody Proyecto datos) {
        return proyectoDAO.findById(id).map(p -> {
            p.setNombre(datos.getNombre());
            p.setUbicacion(datos.getUbicacion());
            p.setProgreso(datos.getProgreso());
            p.setDescripcion(datos.getDescripcion());
            p.setEstado(datos.getEstado());
            p.setFechaInicio(datos.getFechaInicio());
            p.setFechaFinEstimada(datos.getFechaFinEstimada());
            p.setPresupuestoTotal(datos.getPresupuestoTotal());
            p.setGerenteEncargado(datos.getGerenteEncargado());
            if (datos.getProgreso() == 100) p.setEstado("Completado");
            return ResponseEntity.ok(proyectoDAO.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH actualizar solo progreso
    @PatchMapping("/{id}/progreso")
    public ResponseEntity<Proyecto> actualizarProgreso(@PathVariable Integer id, @RequestBody Map<String, Integer> body) {
        return proyectoDAO.findById(id).map(p -> {
            p.setProgreso(body.get("progreso"));
            if (body.get("progreso") == 100) p.setEstado("Completado");
            return ResponseEntity.ok(proyectoDAO.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE eliminar proyecto
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        if (!proyectoDAO.existsById(id)) return ResponseEntity.notFound().build();
        proyectoDAO.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
