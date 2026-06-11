import { CL_mEquipo } from "../models/CL_mEquipo.js";

export default interface I_vTecnicos {
    // ── Campos del formulario de carga ──────────────────────
    codigo:        number;
    marca:         string;
    procesador:    string;
    memoria:       number;
    laboratorio:   number;
    mesonSilla:    number;
    puesto:        string;
    estado:        string;
    observaciones: string;

    // ── Campos exclusivos de "Cambiar estado" ────────────────
    codigoCambio:  number;
    estadoCambio:  string;

    // ── Campos de filtro (pueden coincidir con los de carga) ─
    filtroLaboratorio: number;
    filtrosProcesador: string;
    filtroMemoria:     number;
    filtroEstado:      string;

    // ── Campos de porcentaje de dañados ─────────────────────
    labPorcentaje: number;
    onCalcularPorcentaje(callback: () => void): void;
    mostrarPorcentaje(lab: number, total: number, danados: number, porcentaje: number): void;
    onAgregar(callback: () => void): void;
    onFiltrar(callback: () => void): void;
    onCambiarEstado(callback: () => void): void;

    // ── Control de visibilidad y renderizado ────────────────
    mostrar(): void;
    ocultar(): void;
    mostrarEquipos(equipos: CL_mEquipo[]): void;
    limpiarInputs(): void;
}
