package org.example.controladores;

import org.example.DAO.EmpleadoDAO;
import org.example.usuarios.Empleado;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/empleados")
public class EmpleadoController {

    @Autowired
    private EmpleadoDAO empleadoDAO;

    // GET todos
    @GetMapping
    public List<Empleado> obtenerTodos() {
        return empleadoDAO.findAll();
    }

    // GET por ID
    @GetMapping("/{id}")
    public ResponseEntity<Empleado> obtenerPorId(@PathVariable Integer id) {
        return empleadoDAO.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET activos
    @GetMapping("/activos")
    public List<Empleado> obtenerActivos() {
        return empleadoDAO.findByActivoTrue();
    }

    // GET por área
    @GetMapping("/area/{area}")
    public List<Empleado> obtenerPorArea(@PathVariable String area) {
        return empleadoDAO.findByArea(area);
    }

    // GET por cargo
    @GetMapping("/cargo/{cargo}")
    public List<Empleado> obtenerPorCargo(@PathVariable String cargo) {
        return empleadoDAO.findByCargo(cargo);
    }

    // POST crear empleado
    @PostMapping
    public ResponseEntity<Empleado> crear(@RequestBody Empleado empleado) {
        empleado.setRol("Empleado");
        empleado.setActivo(true);
        return ResponseEntity.ok(empleadoDAO.save(empleado));
    }

    // PUT actualizar empleado
    @PutMapping("/{id}")
    public ResponseEntity<Empleado> actualizar(@PathVariable Integer id, @RequestBody Empleado datos) {
        return empleadoDAO.findById(id).map(emp -> {
            emp.setNombre(datos.getNombre());
            emp.setApellido(datos.getApellido());
            emp.setCorreo(datos.getCorreo());
            emp.setTelefono(datos.getTelefono());
            emp.setDireccion(datos.getDireccion());
            emp.setCargo(datos.getCargo());
            emp.setSalario(datos.getSalario());
            emp.setTipoContrato(datos.getTipoContrato());
            emp.setFechaIngreso(datos.getFechaIngreso());
            emp.setArea(datos.getArea());
            emp.setNivelEstudio(datos.getNivelEstudio());
            emp.setExperienciaAnios(datos.getExperienciaAnios());
            emp.setJefeInmediato(datos.getJefeInmediato());
            emp.setHorario(datos.getHorario());
            emp.setEps(datos.getEps());
            return ResponseEntity.ok(empleadoDAO.save(emp));
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH activar/desactivar empleado
    @PatchMapping("/{id}/activo")
    public ResponseEntity<Empleado> cambiarActivo(@PathVariable Integer id, @RequestBody java.util.Map<String, Boolean> body) {
        return empleadoDAO.findById(id).map(emp -> {
            emp.setActivo(body.get("activo"));
            return ResponseEntity.ok(empleadoDAO.save(emp));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE eliminar empleado
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        if (!empleadoDAO.existsById(id)) return ResponseEntity.notFound().build();
        empleadoDAO.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
