import { CL_mEquipo } from "../models/CL_mEquipo.js";
export class CL_cTecnicos {
    view;
    model;
    equipoService;
    constructor(view, model, equipoService) {
        this.view = view;
        this.model = model;
        this.equipoService = equipoService;
        this.view.onAgregar(() => this.agregarEquipo());
        this.view.onFiltrar(() => this.filtrarEquipos());
        this.view.onCambiarEstado(() => this.cambiarEstadoEquipo());
        this.view.onCalcularPorcentaje(() => this.calcularPorcentajeDanados());
    }
    async cargarEquipos() {
        const equipos = await this.equipoService.getEquipos();
        this.model.setEquipos(equipos);
        this.view.mostrarEquipos(this.model.getEquipos());
    }
    async agregarEquipo() {
        const nuevoEquipo = new CL_mEquipo({
            codigo: this.view.codigo,
            marca: this.view.marca,
            procesador: this.view.procesador,
            memoria: this.view.memoria,
            laboratorio: this.view.laboratorio,
            mesonSilla: this.view.mesonSilla,
            puesto: this.view.puesto,
            estado: this.view.estado,
            observaciones: this.view.observaciones,
        });
        await this.equipoService.addEquipo(nuevoEquipo);
        await this.cargarEquipos();
        this.view.limpiarInputs();
    }
    async filtrarEquipos() {
        const equipos = await this.equipoService.getEquipos();
        this.model.setEquipos(equipos);
        const filtrados = this.model.filtrarEquipos(this.view.filtroLaboratorio || undefined, this.view.filtrosProcesador || undefined, this.view.filtroMemoria || undefined, this.view.filtroEstado || undefined);
        this.view.mostrarEquipos(filtrados);
    }
    async cambiarEstadoEquipo() {
        const equipos = await this.equipoService.getEquipos();
        this.model.setEquipos(equipos);
        const equipo = this.model.getEquipos().find((e) => e.codigo === this.view.codigoCambio);
        if (!equipo || !equipo.codigo) {
            alert("No se encontró el equipo con ese código.");
            return;
        }
        const nuevoEstado = this.view.estadoCambio;
        await this.equipoService.updateEquipoEstado(equipo.codigo, nuevoEstado);
        await this.cargarEquipos();
        this.view.limpiarInputs();
    }
    async calcularPorcentajeDanados() {
        const lab = this.view.labPorcentaje;
        if (!lab || lab === 0) {
            alert("Ingresá un número de laboratorio válido.");
            return;
        }
        const equipos = await this.equipoService.getEquipos();
        this.model.setEquipos(equipos);
        const { total, danados, porcentaje } = this.model.porcentajeDanados(lab);
        this.view.mostrarPorcentaje(lab, total, danados, porcentaje);
    }
    mostrarVista() {
        this.view.mostrar();
    }
}
//# sourceMappingURL=CL_cTecnicos.js.map