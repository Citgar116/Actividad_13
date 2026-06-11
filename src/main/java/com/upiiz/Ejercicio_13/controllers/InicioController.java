package com.upiiz.Ejercicio_13.controllers;

import com.upiiz.Ejercicio_13.services.MascotaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class InicioController {

    @Autowired
    private MascotaService mascotaService;

    @GetMapping({"/inicio"})
    public String inicio(Model model) {
        long totalMascotas = mascotaService.listado().size();


        long cachorros = mascotaService.listado().stream().filter(m -> m.getEdad() < 2).count();

        model.addAttribute("totalMascotas", totalMascotas);
        model.addAttribute("totalCachorros", cachorros);

        return "index";
    }

}
