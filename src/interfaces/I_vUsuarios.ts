import { CL_mEquipo } from "../models/CL_mEquipo.js";

export default interface I_vUsuarios {

    laboratorio: number;
    procesador:  string;
    memoria:     number;

    codigoEquipo: string;

    onListar(callback: () => void): void;
    onFiltrar(callback: () => void): void;
    onMarcarFallando(callback: () => void): void;

    mostrar(): void;
    ocultar(): void;
    mostrarEquipos(equipos: CL_mEquipo[]): void;
    limpiarInputs(): void;
}
