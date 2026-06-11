import { CL_cUsuarios } from "../controllers/CL_cUsuarios.js";
import { CL_mEquipos }  from "../models/CL_mEquipos.js";
import { EquipoService } from "./EquipoService.js";
import { CL_vUsuarios } from "../views/CL_vUsuarios.js";

document.addEventListener("DOMContentLoaded", () => {
    const equipoService = new EquipoService();

    // ── Inicialización única de la APP de Usuarios ──
    const modeloUsuario      = new CL_mEquipos();
    const vistaUsuarios      = new CL_vUsuarios();
    const controladorUsuario = new CL_cUsuarios(
        vistaUsuarios,
        modeloUsuario,
        equipoService
    );
    controladorUsuario.mostrarVista();
    controladorUsuario.listarEquipos();
});