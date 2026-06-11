package com.upiiz.Ejercicio_13.repositories;

import com.upiiz.Ejercicio_13.entities.MascotaEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MascotaRepository extends JpaRepository<MascotaEntity, Long> {
}
