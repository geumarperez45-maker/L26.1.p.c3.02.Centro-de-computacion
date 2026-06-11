import I_vUsuarios from "../interfaces/I_vUsuarios.js";
import { CL_mEquipos } from "../models/CL_mEquipos.js";
import { EquipoService } from "../services/EquipoService.js";

export class CL_cUsuarios {
    constructor(
        private view: I_vUsuarios,
        private model: CL_mEquipos,
        private equipoService: EquipoService
    ) {
        this.view.onListar(() => this.listarEquipos());
        this.view.onFiltrar(() => this.filtrarEquipos());
        this.view.onMarcarFallando(() => this.marcarEquipoFallando());
    }

    // Carga y muestra todos los equipos
    async listarEquipos(): Promise<void> {
        const equipos = await this.equipoService.getEquipos();
        this.model.setEquipos(equipos);
        this.view.mostrarEquipos(this.model.getEquipos());
    }

    async filtrarEquipos(): Promise<void> {
        const equipos = await this.equipoService.getEquipos();
        this.model.setEquipos(equipos);

        const filtrados = this.model.filtrarEquipos(
            this.view.laboratorio || undefined,
            this.view.procesador  || undefined,
            this.view.memoria     || undefined,

        );
        this.view.mostrarEquipos(filtrados);
    }

    async marcarEquipoFallando(): Promise<void> {
        const codigo = this.view.codigoEquipo;
        if (!codigo || codigo.trim() === "") {
            alert("Ingresa el codigo del equipo que está fallando.");
            return;
        }
        await this.equipoService.updateEquipoEstado(codigo, "Fallando");
        await this.listarEquipos();
        this.view.limpiarInputs();
    }

    mostrarVista(): void {
        this.view.mostrar();
    }
}
