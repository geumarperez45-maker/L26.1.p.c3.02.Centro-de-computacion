export class CL_vTecnicos {
    ui;
    inCodigo;
    inMarca;
    inProcesador;
    inMemoria;
    inLaboratorio;
    inMesonSilla;
    inPuesto;
    inEstado;
    inObservaciones;
    // Inputs exclusivos de "Cambiar estado"
    inCodigoCambio;
    inEstadoCambio;
    // Inputs de filtro independientes
    inFiltroLab;
    inFiltroProcesador;
    inFiltroMemoria;
    inFiltroEstado;
    btnAgregar;
    btnFiltrar;
    btnCambiarEstado;
    btnPorcentaje;
    outListaEquipos;
    outPorcentaje;
    inLabPorcentaje;
    constructor() {
        this.ui = document.getElementById("tecnicos");
        this.inCodigo = document.getElementById("tecnico_inCodigo");
        this.inMarca = document.getElementById("tecnico_inMarca");
        this.inProcesador = document.getElementById("tecnico_inProcesador");
        this.inMemoria = document.getElementById("tecnico_inMemoria");
        this.inLaboratorio = document.getElementById("tecnico_inLaboratorio");
        this.inMesonSilla = document.getElementById("tecnico_inMesonSilla");
        this.inPuesto = document.getElementById("tecnico_inPuesto");
        this.inEstado = document.getElementById("tecnico_inEstado");
        this.inObservaciones = document.getElementById("tecnico_inObservaciones");
        this.inCodigoCambio = document.getElementById("tecnico_inCodigoCambio");
        this.inEstadoCambio = document.getElementById("tecnico_inEstadoCambio");
        this.inFiltroLab = document.getElementById("tecnico_filtroLab");
        this.inFiltroProcesador = document.getElementById("tecnico_filtroProcesador");
        this.inFiltroMemoria = document.getElementById("tecnico_filtroMemoria");
        this.inFiltroEstado = document.getElementById("tecnico_filtroEstado");
        this.btnAgregar = document.getElementById("tecnico_btnAgregar");
        this.btnFiltrar = document.getElementById("tecnico_btnFiltrar");
        this.btnCambiarEstado = document.getElementById("tecnico_btnCambiarEstado");
        this.btnPorcentaje = document.getElementById("tecnico_btnPorcentaje");
        this.outListaEquipos = document.getElementById("tecnico_outListaEquipos");
        this.outPorcentaje = document.getElementById("tecnico_outPorcentaje");
        this.inLabPorcentaje = document.getElementById("tecnico_inLabPorcentaje");
    }
    // ── Getters de inputs de carga ──────────────────────────
    get codigo() { return parseInt(this.inCodigo.value) || 0; }
    get marca() { return this.inMarca.value.trim(); }
    get procesador() { return this.inProcesador.value.trim(); }
    get memoria() { return parseInt(this.inMemoria.value) || 0; }
    get laboratorio() { return parseInt(this.inLaboratorio.value) || 0; }
    get mesonSilla() { return parseInt(this.inMesonSilla.value) || 0; }
    get puesto() { return this.inPuesto.value.trim(); }
    get estado() { return this.inEstado.value; }
    get observaciones() { return this.inObservaciones.value.trim(); }
    // ── Getters exclusivos de "Cambiar estado" ──────────────
    get codigoCambio() { return parseInt(this.inCodigoCambio.value) || 0; }
    get estadoCambio() { return this.inEstadoCambio.value; }
    // ── Getters de filtros ──────────────────────────────────
    get filtroLaboratorio() { return parseInt(this.inFiltroLab.value) || 0; }
    get filtrosProcesador() { return this.inFiltroProcesador.value.trim(); }
    get filtroMemoria() { return parseInt(this.inFiltroMemoria.value) || 0; }
    get filtroEstado() { return this.inFiltroEstado.value; }
    // ── Callbacks ───────────────────────────────────────────
    onAgregar(callback) { this.btnAgregar.onclick = callback; }
    onFiltrar(callback) { this.btnFiltrar.onclick = callback; }
    onCambiarEstado(callback) { this.btnCambiarEstado.onclick = callback; }
    onCalcularPorcentaje(callback) { this.btnPorcentaje.onclick = callback; }
    mostrar() { this.ui.hidden = false; }
    ocultar() { this.ui.hidden = true; }
    // ── Renderiza la tabla de equipos ───────────────────────
    mostrarEquipos(equipos) {
        if (equipos.length === 0) {
            this.outListaEquipos.innerHTML = "<p>No se encontraron equipos.</p>";
            return;
        }
        const filas = equipos.map((e) => `
            <tr>
                <td>${e.codigo}</td>
                <td>${e.laboratorio}</td>
                <td>${e.mesonSilla}</td>
                <td>${e.puesto}</td>
                <td>${e.marca}</td>
                <td>${e.procesador}</td>
                <td>${e.memoria} GB</td>
                <td><span class="estado estado-${e.estado.toLowerCase().replace(/\s/g, "-")}">${e.estado}</span></td>
                <td>${e.observaciones}</td>
            </tr>`).join("");
        this.outListaEquipos.innerHTML = `
            <table border="1" cellpadding="6" cellspacing="0" style="width:100%;border-collapse:collapse">
                <thead>
                    <tr>
                        <th>Código</th><th>Lab</th><th>Mesón</th>
                        <th>Puesto</th><th>Marca</th><th>CPU</th><th>RAM</th>
                        <th>Estado</th><th>Observaciones</th>
                    </tr>
                </thead>
                <tbody>${filas}</tbody>
            </table>`;
    }
    get labPorcentaje() { return parseInt(this.inLabPorcentaje.value) || 0; }
    // ── Muestra el resultado del porcentaje de dañados ──────
    mostrarPorcentaje(lab, total, danados, porcentaje) {
        if (total === 0) {
            this.outPorcentaje.innerHTML =
                `<p style="color:#666">No se encontraron equipos en el laboratorio <b>${lab}</b>.</p>`;
            return;
        }
        const color = porcentaje >= 50 ? "#991b1b" : porcentaje >= 25 ? "#92400e" : "#065f46";
        this.outPorcentaje.innerHTML = `
            <div style="background:#fff;border:1px solid #ddd;border-radius:6px;padding:0.75rem;display:inline-block;min-width:260px">
                <p style="margin:0 0 6px">Laboratorio <b>${lab}</b></p>
                <p style="margin:0 0 4px">Total de equipos: <b>${total}</b></p>
                <p style="margin:0 0 8px">Dañados (Fallando / Mantenimiento): <b>${danados}</b></p>
                <p style="margin:0;font-size:1.2rem;font-weight:bold;color:${color}">
                    ${porcentaje.toFixed(1)}% dañados
                </p>
                <div style="margin-top:8px;background:#e5e7eb;border-radius:4px;height:12px;width:100%">
                    <div style="background:${color};width:${Math.min(porcentaje, 100)}%;height:12px;border-radius:4px;transition:width .4s"></div>
                </div>
            </div>`;
    }
    // ── Limpia todos los inputs ─────────────────────────────
    limpiarInputs() {
        this.inCodigo.value = "";
        this.inMarca.value = "";
        this.inProcesador.value = "";
        this.inMemoria.value = "";
        this.inLaboratorio.value = "";
        this.inMesonSilla.value = "";
        this.inPuesto.value = "";
        this.inEstado.value = "Disponible";
        this.inObservaciones.value = "";
        // También limpiar la sección de cambio de estado
        this.inCodigoCambio.value = "";
        this.inEstadoCambio.value = "Disponible";
    }
}
//# sourceMappingURL=CL_vTecnicos.js.map