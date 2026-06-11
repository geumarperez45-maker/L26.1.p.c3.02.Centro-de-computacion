export class CL_vUsuarios {
    ui;
    inLaboratorio;
    inProcesador;
    inMemoria;
    inCodigoEquipo;
    btnListar;
    btnFiltrar;
    btnMarcarFallando;
    outListaEquipos;
    constructor() {
        this.ui = document.getElementById("usuarios");
        this.inLaboratorio = document.getElementById("usuario_inLaboratorio");
        this.inProcesador = document.getElementById("usuario_inProcesador");
        this.inMemoria = document.getElementById("usuario_inMemoria");
        this.inCodigoEquipo = document.getElementById("usuario_inCodigoEquipo");
        this.btnListar = document.getElementById("usuario_btnListar");
        this.btnFiltrar = document.getElementById("usuario_btnFiltrar");
        this.btnMarcarFallando = document.getElementById("usuario_btnMarcarFallando");
        this.outListaEquipos = document.getElementById("usuario_outListaEquipos");
    }
    get laboratorio() { return parseInt(this.inLaboratorio.value) || 0; }
    get procesador() { return this.inProcesador.value.trim(); }
    get memoria() { return parseInt(this.inMemoria.value) || 0; }
    get codigoEquipo() { return this.inCodigoEquipo.value.trim(); }
    onListar(callback) { this.btnListar.onclick = callback; }
    onFiltrar(callback) { this.btnFiltrar.onclick = callback; }
    onMarcarFallando(callback) { this.btnMarcarFallando.onclick = callback; }
    mostrar() { this.ui.hidden = false; }
    ocultar() { this.ui.hidden = true; }
    // ── Renderiza cards de equipos ──────────────────────────
    mostrarEquipos(equipos) {
        if (equipos.length === 0) {
            this.outListaEquipos.innerHTML = "<p>No se encontraron equipos.</p>";
            return;
        }
        const cards = equipos.map((e) => `
            <div class="card">
                <p><b>Laboratorio:</b> ${e.laboratorio}</p>
                <p><b>Mesón/Silla:</b> ${e.mesonSilla} &nbsp; <b>Puesto:</b> ${e.puesto}</p>
                <p><b>Marca:</b> ${e.marca}</p>
                <p><b>Procesador:</b> ${e.procesador}</p>
                <p><b>Memoria:</b> ${e.memoria} GB</p>
                <p><b>Estado:</b> <span class="estado estado-${e.estado.toLowerCase().replace(/\s/g, "-")}">${e.estado}</span></p>
                ${e.observaciones ? `<p><b>Observaciones:</b> ${e.observaciones}</p>` : ""}
                <hr>
            </div>`).join("");
        this.outListaEquipos.innerHTML = cards;
    }
    // ── Limpia todos los inputs ─────────────────────────────
    limpiarInputs() {
        this.inLaboratorio.value = "";
        this.inProcesador.value = "";
        this.inMemoria.value = "";
        this.inCodigoEquipo.value = "";
    }
}
//# sourceMappingURL=CL_vUsuarios.js.map