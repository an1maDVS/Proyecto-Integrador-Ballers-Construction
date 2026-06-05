package org.example.controladores;

import org.example.DAO.AdministradorDAO;
import org.example.usuarios.Administrador;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/administradores")
public class AdministradorController {

    @Autowired
    private AdministradorDAO administradorDAO;

    // GET todos
    @GetMapping
    public List<Administrador> obtenerTodos() {
        return administradorDAO.findAll();
    }

    // GET por ID
    @GetMapping("/{id}")
    public ResponseEntity<Administrador> obtenerPorId(@PathVariable Integer id) {
        return administradorDAO.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST login administrador
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String correo = body.get("correo");
        String contrasena = body.get("contrasena");

        // Admin hardcodeado para el frontend actual
        if ("admin@ballers.com".equals(correo) && "ballers123".equals(contrasena)) {
            return ResponseEntity.ok(Map.of(
                "mensaje", "Bienvenido Administrador",
                "rol", "admin",
                "correo", correo
            ));
        }

        // Buscar en base de datos
        Optional<Administrador> admin = administradorDAO.findByCorreo(correo);
        if (admin.isPresent() && admin.get().getContrasena().equals(contrasena) && admin.get().getActivo()) {
            return ResponseEntity.ok(admin.get());
        }
        return ResponseEntity.status(401).body(Map.of("error", "Credenciales incorrectas"));
    }

    // POST crear administrador
    @PostMapping
    public ResponseEntity<Administrador> crear(@RequestBody Administrador admin) {
        admin.setRol("Administrador");
        admin.setActivo(true);
        return ResponseEntity.ok(administradorDAO.save(admin));
    }

    // PUT actualizar administrador
    @PutMapping("/{id}")
    public ResponseEntity<Administrador> actualizar(@PathVariable Integer id, @RequestBody Administrador datos) {
        return administradorDAO.findById(id).map(admin -> {
            admin.setNombre(datos.getNombre());
            admin.setApellido(datos.getApellido());
            admin.setCorreo(datos.getCorreo());
            admin.setTelefono(datos.getTelefono());
            admin.setAreaEncargada(datos.getAreaEncargada());
            admin.setNivelAcceso(datos.getNivelAcceso());
            admin.setHorarioTrabajo(datos.getHorarioTrabajo());
            admin.setObservaciones(datos.getObservaciones());
            return ResponseEntity.ok(administradorDAO.save(admin));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE eliminar administrador
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        if (!administradorDAO.existsById(id)) return ResponseEntity.notFound().build();
        administradorDAO.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
