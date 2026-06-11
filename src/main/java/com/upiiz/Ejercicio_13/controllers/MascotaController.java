package com.upiiz.Ejercicio_13.controllers;

import com.upiiz.Ejercicio_13.entities.MascotaEntity;
import com.upiiz.Ejercicio_13.services.MascotaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@Controller
public class MascotaController {

    @Autowired
    private MascotaService mascotaService;

    // 2. Mostrar la página de gestión de mascotas (Tabla y Modales)
    @GetMapping("/mascotas")
    public String mascotas(){
        return "mascotas"; // Busca src/main/resources/templates/mascotas.html
    }
    // Listar mascotas
    @GetMapping("/mascotas/api/mascotas")
    @ResponseBody
    public ResponseEntity<List<MascotaEntity>> listadoMascotasAJAX(){
        return ResponseEntity.ok(mascotaService.listado());
    }

    // Buscar por id
    @GetMapping("/mascotas/api/mascotas/{id}")
    @ResponseBody
    public ResponseEntity<Optional<MascotaEntity>> mascotaByIdAJAX(@PathVariable Long id){
        return ResponseEntity.ok(mascotaService.mascotaporId(id));
    }

    // Crear
    @PostMapping("/mascotas/api/mascotas")
    @ResponseBody
    public ResponseEntity<MascotaEntity> crearMascotaAJAX(@RequestBody MascotaEntity mascota){
        return ResponseEntity.ok(mascotaService.agregarMascota(mascota));
    }

    // Actualizar
    @PatchMapping("/mascotas/api/mascotas/{id}")
    @ResponseBody
    public ResponseEntity<MascotaEntity> actualizarMascotaAJAX(
            @PathVariable Long id,
            @RequestBody MascotaEntity mascota){

        return ResponseEntity.ok(mascotaService.actualizarMascota(id, mascota));
    }

    // Eliminar
    @DeleteMapping("/mascotas/api/mascotas/{id}")
    @ResponseBody
    public void eliminarMascotaAJAX(@PathVariable Long id){
        mascotaService.eliminarMascota(id);
    }


}
