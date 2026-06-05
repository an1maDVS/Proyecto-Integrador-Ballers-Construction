package org.example.controladores;

import org.example.DAO.ClienteDAO;
import org.example.usuarios.Cliente;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/clientes")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ClienteController {

    @Autowired
    private ClienteDAO clienteDAO;

    // GET todos los clientes
    @GetMapping
    public List<Cliente> obtenerTodos() {
        return clienteDAO.findAll();
    }

    // GET cliente por ID
    @GetMapping("/{id}")
    public ResponseEntity<Cliente> obtenerPorId(@PathVariable Integer id) {
        return clienteDAO.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET clientes activos
    @GetMapping("/activos")
    public List<Cliente> obtenerActivos() {
        return clienteDAO.findByActivoTrue();
    }

    // GET clientes por estado de solicitud
    @GetMapping("/estado/{estado}")
    public List<Cliente> obtenerPorEstado(@PathVariable String estado) {
        return clienteDAO.findByEstadoSolicitud(estado);
    }

    // GET clientes frecuentes
    @GetMapping("/frecuentes")
    public List<Cliente> obtenerFrecuentes() {
        return clienteDAO.findByClienteFrecuenteTrue();
    }

    // POST crear cliente (registro desde LoginPage)
    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Cliente cliente) {
        // Verificar correo duplicado
        if (clienteDAO.findByCorreo(cliente.getCorreo()).isPresent()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Ya existe una cuenta con ese correo electrónico.");
            return ResponseEntity.status(409).body(error);
        }
        // Verificar usuario duplicado
        if (cliente.getUsuario() != null && clienteDAO.findByUsuario(cliente.getUsuario()).isPresent()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "El usuario ya existe.");
            return ResponseEntity.status(409).body(error);
        }
        cliente.setRol("Cliente");
        cliente.setActivo(true);
        cliente.setFechaRegistro(LocalDate.now().toString());
        if (cliente.getEstadoSolicitud() == null) cliente.setEstadoSolicitud("Pendiente");
        if (cliente.getClienteFrecuente() == null) cliente.setClienteFrecuente(false);
        Cliente guardado = clienteDAO.save(cliente);
        return ResponseEntity.ok(guardado);
    }

    // PUT actualizar cliente completo por ID (desde admin)
    @PutMapping("/{id}")
    public ResponseEntity<Cliente> actualizar(@PathVariable Integer id, @RequestBody Cliente datos) {
        return clienteDAO.findById(id).map(cliente -> {
            cliente.setNombre(datos.getNombre());
            cliente.setApellido(datos.getApellido());
            cliente.setCorreo(datos.getCorreo());
            cliente.setTelefono(datos.getTelefono());
            cliente.setDireccion(datos.getDireccion());
            cliente.setTipoCliente(datos.getTipoCliente());
            cliente.setProyectoInteresado(datos.getProyectoInteresado());
            cliente.setPresupuestoEstimado(datos.getPresupuestoEstimado());
            cliente.setFormaPagoPreferida(datos.getFormaPagoPreferida());
            // Documento de identidad
            if (datos.getTipoDocumento() != null) cliente.setTipoDocumento(datos.getTipoDocumento());
            if (datos.getNumeroDocumento() != null) cliente.setNumeroDocumento(datos.getNumeroDocumento());
            if (datos.getClienteFrecuente() != null) cliente.setClienteFrecuente(datos.getClienteFrecuente());
            cliente.setEstadoSolicitud(datos.getEstadoSolicitud());
            cliente.setComentarios(datos.getComentarios());
            return ResponseEntity.ok(clienteDAO.save(cliente));
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH actualizar datos de cotización por correo (llamado desde CotizacionPage)
    // Si el cliente existe → actualiza sus datos de proyecto
    // Si NO existe → crea un registro anónimo con los datos básicos
    @PatchMapping("/cotizacion-por-correo")
    public ResponseEntity<?> actualizarCotizacionPorCorreo(@RequestBody Map<String, Object> body) {
        String correo = (String) body.get("email");
        if (correo == null || correo.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "El correo es obligatorio."));
        }

        // Buscar por correo primero, luego por usuario anónimo para evitar duplicados
        Optional<Cliente> opt = clienteDAO.findByCorreo(correo);
        if (opt.isEmpty()) {
            opt = clienteDAO.findByUsuario(correo + "_anonimo");
        }

        Cliente cliente;
        if (opt.isPresent()) {
            // Cliente ya existe (registrado o anónimo) → actualizar datos
            cliente = opt.get();

            // Actualizar nombre solo si vino en el body y el cliente no tiene uno real
            if (body.get("nombre") != null && !body.get("nombre").toString().isEmpty()) {
                String nombreActual = cliente.getNombre();
                if (nombreActual == null || nombreActual.isEmpty() || nombreActual.equals("Cliente"))
                    cliente.setNombre(body.get("nombre").toString());
            }

            // Actualizar apellido solo si vino y el cliente no tiene uno real
            if (body.get("apellido") != null && !body.get("apellido").toString().isEmpty()) {
                String apellidoActual = cliente.getApellido();
                if (apellidoActual == null || apellidoActual.isEmpty() || apellidoActual.equals("-"))
                    cliente.setApellido(body.get("apellido").toString());
            }

        } else {
            // Cliente nuevo → crear registro anónimo
            cliente = new Cliente();
            cliente.setCorreo(correo);
            cliente.setNombre(body.getOrDefault("nombre", "Cliente").toString());
            // Apellido: usar el del body si viene, si no "-"
            String apellidoBody = body.get("apellido") != null ? body.get("apellido").toString().trim() : "";
            cliente.setApellido(apellidoBody.isEmpty() ? "-" : apellidoBody);
            cliente.setUsuario(correo + "_anonimo");
            cliente.setContrasena("sin-cuenta");
            cliente.setRol("Cliente");
            cliente.setActivo(true);
            cliente.setFechaRegistro(LocalDate.now().toString());
            cliente.setClienteFrecuente(false);
        }

        // Actualizar campos del proyecto
        if (body.get("telefono") != null && !body.get("telefono").toString().isEmpty())
            cliente.setTelefono(body.get("telefono").toString());
        if (body.get("tipoCliente") != null)
            cliente.setTipoCliente(body.get("tipoCliente").toString());
        if (body.get("proyectoInteresado") != null)
            cliente.setProyectoInteresado(body.get("proyectoInteresado").toString());
        if (body.get("comentarios") != null)
            cliente.setComentarios(body.get("comentarios").toString());
        if (body.get("presupuestoEstimado") != null) {
            try {
                cliente.setPresupuestoEstimado(Double.parseDouble(body.get("presupuestoEstimado").toString()));
            } catch (NumberFormatException ignored) {}
        }
        if (body.get("formaPagoPreferida") != null)
            cliente.setFormaPagoPreferida(body.get("formaPagoPreferida").toString());

        // Dirección
        if (body.get("direccion") != null && !body.get("direccion").toString().isEmpty())
            cliente.setDireccion(body.get("direccion").toString());

        // Documento de identidad
        if (body.get("tipoDocumento") != null && !body.get("tipoDocumento").toString().isEmpty())
            cliente.setTipoDocumento(body.get("tipoDocumento").toString());
        if (body.get("numeroDocumento") != null && !body.get("numeroDocumento").toString().isEmpty())
            cliente.setNumeroDocumento(body.get("numeroDocumento").toString());

        // Garantizar que los campos NOT NULL nunca queden vacíos antes de guardar
        if (cliente.getNombre()    == null || cliente.getNombre().isEmpty())    cliente.setNombre("Cliente");
        if (cliente.getApellido()  == null || cliente.getApellido().isEmpty())  cliente.setApellido("-");
        if (cliente.getUsuario()   == null || cliente.getUsuario().isEmpty())   cliente.setUsuario(correo + "_anonimo");
        if (cliente.getContrasena()== null || cliente.getContrasena().isEmpty())cliente.setContrasena("sin-cuenta");
        if (cliente.getRol()       == null || cliente.getRol().isEmpty())       cliente.setRol("Cliente");
        if (cliente.getActivo()    == null)                                     cliente.setActivo(true);

        cliente.setEstadoSolicitud("Pendiente");
        return ResponseEntity.ok(clienteDAO.save(cliente));
    }

    // PATCH cambiar estado de solicitud
    @PatchMapping("/{id}/estado")
    public ResponseEntity<Cliente> cambiarEstado(
            @PathVariable Integer id,
            @RequestBody Map<String, String> body) {
        return clienteDAO.findById(id).map(cliente -> {
            cliente.setEstadoSolicitud(body.get("estado"));
            return ResponseEntity.ok(clienteDAO.save(cliente));
        }).orElse(ResponseEntity.notFound().build());
    }

    // PATCH marcar/desmarcar cliente frecuente
    @PatchMapping("/{id}/frecuente")
    public ResponseEntity<Cliente> marcarFrecuente(
            @PathVariable Integer id,
            @RequestBody Map<String, Boolean> body) {
        return clienteDAO.findById(id).map(cliente -> {
            cliente.setClienteFrecuente(body.get("frecuente"));
            return ResponseEntity.ok(clienteDAO.save(cliente));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE eliminar cliente
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        if (!clienteDAO.existsById(id)) return ResponseEntity.notFound().build();
        clienteDAO.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // POST login cliente
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String correo     = body.get("correo");
        String contrasena = body.get("contrasena");

        if (correo == null || contrasena == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Correo y contraseña son obligatorios."));
        }

        // Buscar primero por correo
        Optional<Cliente> opt = clienteDAO.findByCorreo(correo);

        // Si no encontró por correo, intentar por campo usuario
        if (opt.isEmpty()) {
            opt = clienteDAO.findByUsuario(correo);
        }

        if (opt.isPresent()) {
            Cliente c = opt.get();

            // IMPORTANTE: si el rol no es Cliente, rechazar aquí.
            // Evita que un Admin o Empleado que comparte tabla usuarios
            // pueda intentar entrar por este endpoint.
            if (!"Cliente".equals(c.getRol())) {
                return ResponseEntity.status(401).body(Map.of("error", "Correo o contraseña incorrectos."));
            }

            // Cuentas anónimas creadas desde cotización (sin registro real)
            if ("sin-cuenta".equals(c.getContrasena())) {
                return ResponseEntity.status(401).body(Map.of("error",
                        "Esta cuenta fue creada desde una cotización. Por favor regístrate para acceder."));
            }

            // Cuenta desactivada
            if (!Boolean.TRUE.equals(c.getActivo())) {
                return ResponseEntity.status(401).body(Map.of("error", "Esta cuenta está desactivada."));
            }

            // Contraseña correcta
            if (contrasena.equals(c.getContrasena())) {
                return ResponseEntity.ok(c);
            }
        }

        return ResponseEntity.status(401).body(Map.of("error", "Correo o contraseña incorrectos."));
    }
}