import I_vTecnicos from "../interfaces/I_vTecnicos.js";
import { CL_mEquipo } from "../models/CL_mEquipo.js";

export class CL_vTecnicos implements I_vTecnicos {
    ui:               HTMLElement;
    inCodigo:         HTMLInputElement;
    inMarca:          HTMLInputElement;
    inProcesador:     HTMLInputElement;
    inMemoria:        HTMLInputElement;
    inLaboratorio:    HTMLInputElement;
    inMesonSilla:     HTMLInputElement;
    inPuesto:         HTMLInputElement;
    inEstado:         HTMLSelectElement;
    inObservaciones:  HTMLInputElement;

    // Inputs exclusivos de "Cambiar estado"
    inCodigoCambio:   HTMLInputElement;
    inEstadoCambio:   HTMLSelectElement;

    // Inputs de filtro independientes
    inFiltroLab:      HTMLInputElement;
    inFiltroProcesador: HTMLInputElement;
    inFiltroMemoria:  HTMLInputElement;
    inFiltroEstado:   HTMLSelectElement;

    btnAgregar:       HTMLButtonElement;
    btnFiltrar:       HTMLButtonElement;
    btnCambiarEstado: HTMLButtonElement;
    btnPorcentaje:    HTMLButtonElement;
    outListaEquipos:  HTMLDivElement;
    outPorcentaje:    HTMLDivElement;
    inLabPorcentaje:  HTMLInputElement;

    constructor() {
        this.ui              = document.getElementById("tecnicos")                   as HTMLElement;
        this.inCodigo        = document.getElementById("tecnico_inCodigo")           as HTMLInputElement;
        this.inMarca         = document.getElementById("tecnico_inMarca")            as HTMLInputElement;
        this.inProcesador    = document.getElementById("tecnico_inProcesador")       as HTMLInputElement;
        this.inMemoria       = document.getElementById("tecnico_inMemoria")          as HTMLInputElement;
        this.inLaboratorio   = document.getElementById("tecnico_inLaboratorio")      as HTMLInputElement;
        this.inMesonSilla    = document.getElementById("tecnico_inMesonSilla")       as HTMLInputElement;
        this.inPuesto        = document.getElementById("tecnico_inPuesto")           as HTMLInputElement;
        this.inEstado        = document.getElementById("tecnico_inEstado")           as HTMLSelectElement;
        this.inObservaciones = document.getElementById("tecnico_inObservaciones")    as HTMLInputElement;

        this.inCodigoCambio  = document.getElementById("tecnico_inCodigoCambio")     as HTMLInputElement;
        this.inEstadoCambio  = document.getElementById("tecnico_inEstadoCambio")     as HTMLSelectElement;

        this.inFiltroLab        = document.getElementById("tecnico_filtroLab")        as HTMLInputElement;
        this.inFiltroProcesador = document.getElementById("tecnico_filtroProcesador") as HTMLInputElement;
        this.inFiltroMemoria    = document.getElementById("tecnico_filtroMemoria")    as HTMLInputElement;
        this.inFiltroEstado     = document.getElementById("tecnico_filtroEstado")     as HTMLSelectElement;

        this.btnAgregar        = document.getElementById("tecnico_btnAgregar")        as HTMLButtonElement;
        this.btnFiltrar        = document.getElementById("tecnico_btnFiltrar")        as HTMLButtonElement;
        this.btnCambiarEstado  = document.getElementById("tecnico_btnCambiarEstado")  as HTMLButtonElement;
        this.btnPorcentaje     = document.getElementById("tecnico_btnPorcentaje")     as HTMLButtonElement;
        this.outListaEquipos   = document.getElementById("tecnico_outListaEquipos")   as HTMLDivElement;
        this.outPorcentaje     = document.getElementById("tecnico_outPorcentaje")     as HTMLDivElement;
        this.inLabPorcentaje   = document.getElementById("tecnico_inLabPorcentaje")   as HTMLInputElement;
    }

    // ── Getters de inputs de carga ──────────────────────────
    get codigo():        number { return parseInt(this.inCodigo.value)     || 0; }
    get marca():         string { return this.inMarca.value.trim(); }
    get procesador():    string { return this.inProcesador.value.trim(); }
    get memoria():       number { return parseInt(this.inMemoria.value)    || 0; }
    get laboratorio():   number { return parseInt(this.inLaboratorio.value)|| 0; }
    get mesonSilla():    number { return parseInt(this.inMesonSilla.value) || 0; }
    get puesto():        string { return this.inPuesto.value.trim(); }
    get estado():        string { return this.inEstado.value; }
    get observaciones(): string { return this.inObservaciones.value.trim(); }

    // ── Getters exclusivos de "Cambiar estado" ──────────────
    get codigoCambio():  number { return parseInt(this.inCodigoCambio.value)  || 0; }
    get estadoCambio():  string { return this.inEstadoCambio.value; }

    // ── Getters de filtros ──────────────────────────────────
    get filtroLaboratorio():  number { return parseInt(this.inFiltroLab.value)        || 0; }
    get filtrosProcesador():  string { return this.inFiltroProcesador.value.trim(); }
    get filtroMemoria():      number { return parseInt(this.inFiltroMemoria.value)    || 0; }
    get filtroEstado():       string { return this.inFiltroEstado.value; }

    // ── Callbacks ───────────────────────────────────────────
    onAgregar(callback: () => void):           void { this.btnAgregar.onclick           = callback; }
    onFiltrar(callback: () => void):           void { this.btnFiltrar.onclick           = callback; }
    onCambiarEstado(callback: () => void):     void { this.btnCambiarEstado.onclick     = callback; }
    onCalcularPorcentaje(callback: () => void):void { this.btnPorcentaje.onclick        = callback; }

    mostrar(): void { this.ui.hidden = false; }
    ocultar(): void { this.ui.hidden = true;  }

    // ── Renderiza la tabla de equipos ───────────────────────
    mostrarEquipos(equipos: CL_mEquipo[]): void {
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
                <td><span class="estado estado-${e.estado.toLowerCase().replace(/\s/g,"-")}">${e.estado}</span></td>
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

    get labPorcentaje(): number { return parseInt(this.inLabPorcentaje.value) || 0; }

    // ── Muestra el resultado del porcentaje de dañados ──────
    mostrarPorcentaje(lab: number, total: number, danados: number, porcentaje: number): void {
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
                    <div style="background:${color};width:${Math.min(porcentaje,100)}%;height:12px;border-radius:4px;transition:width .4s"></div>
                </div>
            </div>`;
    }

    // ── Limpia todos los inputs ─────────────────────────────
    limpiarInputs(): void {
        this.inCodigo.value        = "";
        this.inMarca.value         = "";
        this.inProcesador.value    = "";
        this.inMemoria.value       = "";
        this.inLaboratorio.value   = "";
        this.inMesonSilla.value    = "";
        this.inPuesto.value        = "";
        this.inEstado.value        = "Disponible";
        this.inObservaciones.value = "";
        // También limpiar la sección de cambio de estado
        this.inCodigoCambio.value  = "";
        this.inEstadoCambio.value  = "Disponible";
    }
}
