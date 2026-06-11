import I_vUsuarios from "../interfaces/I_vUsuarios.js";
import { CL_mEquipo } from "../models/CL_mEquipo.js";

export class CL_vUsuarios implements I_vUsuarios {
    ui:                HTMLElement;
    inLaboratorio:     HTMLInputElement;
    inProcesador:      HTMLInputElement;
    inMemoria:         HTMLInputElement;
    inCodigoEquipo:    HTMLInputElement;
    btnListar:         HTMLButtonElement;
    btnFiltrar:        HTMLButtonElement;
    btnMarcarFallando: HTMLButtonElement;
    outListaEquipos:   HTMLDivElement;

    constructor() {
        this.ui                = document.getElementById("usuarios")                  as HTMLElement;
        this.inLaboratorio     = document.getElementById("usuario_inLaboratorio")     as HTMLInputElement;
        this.inProcesador      = document.getElementById("usuario_inProcesador")      as HTMLInputElement;
        this.inMemoria         = document.getElementById("usuario_inMemoria")         as HTMLInputElement;
        this.inCodigoEquipo    = document.getElementById("usuario_inCodigoEquipo")    as HTMLInputElement;
        this.btnListar         = document.getElementById("usuario_btnListar")         as HTMLButtonElement;
        this.btnFiltrar        = document.getElementById("usuario_btnFiltrar")        as HTMLButtonElement;
        this.btnMarcarFallando = document.getElementById("usuario_btnMarcarFallando") as HTMLButtonElement;
        this.outListaEquipos   = document.getElementById("usuario_outListaEquipos")   as HTMLDivElement;
    }

  
    get laboratorio(): number { return parseInt(this.inLaboratorio.value) || 0; }
    get procesador():  string { return this.inProcesador.value.trim(); }
    get memoria():     number { return parseInt(this.inMemoria.value)    || 0; }

  
    get codigoEquipo():    string { return this.inCodigoEquipo.value.trim(); }

    onListar(callback: () => void):         void { this.btnListar.onclick         = callback; }
    onFiltrar(callback: () => void):        void { this.btnFiltrar.onclick        = callback; }
    onMarcarFallando(callback: () => void): void { this.btnMarcarFallando.onclick = callback; }

    mostrar(): void { this.ui.hidden = false; }
    ocultar(): void { this.ui.hidden = true;  }

    // ── Renderiza cards de equipos ──────────────────────────
    mostrarEquipos(equipos: CL_mEquipo[]): void {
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
                <p><b>Estado:</b> <span class="estado estado-${e.estado.toLowerCase().replace(/\s/g,"-")}">${e.estado}</span></p>
                ${e.observaciones ? `<p><b>Observaciones:</b> ${e.observaciones}</p>` : ""}
                <hr>
            </div>`).join("");

        this.outListaEquipos.innerHTML = cards;
    }

    // ── Limpia todos los inputs ─────────────────────────────
    limpiarInputs(): void {
        this.inLaboratorio.value = "";
        this.inProcesador.value  = "";
        this.inMemoria.value     = "";
        this.inCodigoEquipo.value    = "";
    }
}
