export class CL_cUsuarios {
    view;
    model;
    equipoService;
    constructor(view, model, equipoService) {
        this.view = view;
        this.model = model;
        this.equipoService = equipoService;
        this.view.onListar(() => this.listarEquipos());
        this.view.onFiltrar(() => this.filtrarEquipos());
        this.view.onMarcarFallando(() => this.marcarEquipoFallando());
    }
    // Carga y muestra todos los equipos
    async listarEquipos() {
        const equipos = await this.equipoService.getEquipos();
        this.model.setEquipos(equipos);
        this.view.mostrarEquipos(this.model.getEquipos());
    }
    async filtrarEquipos() {
        const equipos = await this.equipoService.getEquipos();
        this.model.setEquipos(equipos);
        const filtrados = this.model.filtrarEquipos(this.view.laboratorio || undefined, this.view.procesador || undefined, this.view.memoria || undefined);
        this.view.mostrarEquipos(filtrados);
    }
    async marcarEquipoFallando() {
        const codigo = this.view.codigoEquipo;
        if (!codigo || codigo.trim() === "") {
            alert("Ingresa el codigo del equipo que está fallando.");
            return;
        }
        await this.equipoService.updateEquipoEstado(codigo, "Fallando");
        await this.listarEquipos();
        this.view.limpiarInputs();
    }
    mostrarVista() {
        this.view.mostrar();
    }
}
//# sourceMappingURL=CL_cUsuarios.js.map