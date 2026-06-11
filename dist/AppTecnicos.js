import { CL_cTecnicos } from "./controllers/CL_cTecnicos.js";
import { CL_mEquipos } from "./models/CL_mEquipos.js";
import { EquipoService } from "./services/EquipoService.js";
import { CL_vTecnicos } from "./views/CL_vTecnicos.js";
document.addEventListener("DOMContentLoaded", () => {
    const equipoService = new EquipoService();
    // ── Inicialización única de la APP de Técnicos ──
    const modeloTecnico = new CL_mEquipos();
    const vistaTecnicos = new CL_vTecnicos();
    const controladorTecnico = new CL_cTecnicos(vistaTecnicos, modeloTecnico, equipoService);
    controladorTecnico.mostrarVista();
    controladorTecnico.cargarEquipos();
});
//# sourceMappingURL=AppTecnicos.js.map