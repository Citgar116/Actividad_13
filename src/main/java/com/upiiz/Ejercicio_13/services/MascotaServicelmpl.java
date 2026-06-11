package com.upiiz.Ejercicio_13.services;

import com.upiiz.Ejercicio_13.entities.MascotaEntity;
import com.upiiz.Ejercicio_13.repositories.MascotaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MascotaServicelmpl implements MascotaService {

    @Override
    public List<MascotaEntity>listado(){
        return mascotaRepository.findAll();
    }

    @Autowired
    private MascotaRepository mascotaRepository;

    @Override
    public Optional<MascotaEntity> mascotaporId(Long id) {
        return mascotaRepository.findById(id);
    }

    @Override
    public MascotaEntity agregarMascota(MascotaEntity mascota){
        return mascotaRepository.save(mascota);
    }

    @Override
    public MascotaEntity actualizarMascota(Long id, MascotaEntity mascota){
        mascota.setId(id);
        return mascotaRepository.save(mascota);
    }

    @Override
    public void eliminarMascota(Long id){
        mascotaRepository.deleteById(id);
    }
}
