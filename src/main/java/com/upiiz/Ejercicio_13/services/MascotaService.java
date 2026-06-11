package com.upiiz.Ejercicio_13.services;

import com.upiiz.Ejercicio_13.entities.MascotaEntity;

import java.util.List;
import java.util.Optional;

public interface MascotaService {

    List<MascotaEntity> listado();
    Optional<MascotaEntity> mascotaporId(Long id);
    MascotaEntity agregarMascota(MascotaEntity mascota);
    MascotaEntity actualizarMascota(Long id, MascotaEntity mascota);
    void eliminarMascota(Long id);
}
