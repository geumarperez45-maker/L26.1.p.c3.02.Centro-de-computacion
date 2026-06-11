import { CL_mEquipo } from "./CL_mEquipo.js";

export class CL_mEquipos {
    private equipos: CL_mEquipo[] = [];
    setEquipos(value: CL_mEquipo[]): void {
        this.equipos = value;
    }

    getEquipos(): CL_mEquipo[] {
        return this.equipos;
    }

    agregarEquipo(equipo: CL_mEquipo): void {
        this.equipos.push(equipo);
    }
    filtrarEquipos(
        laboratorio?: number,
        procesador?: string,
        memoria?: number,
        estado?: string
    ): CL_mEquipo[] {
        return this.equipos.filter((equipo) => {
            if (laboratorio && laboratorio !== 0 && equipo.laboratorio !== laboratorio) return false;
            if (procesador  && procesador.trim() !== "" && equipo.procesador !== procesador) return false;
            if (memoria     && memoria !== 0     && equipo.memoria     !== memoria)     return false;
            if (estado      && estado.trim()     !== "" && equipo.estado     !== estado)      return false;
            return true;
        });
    }
    cambiarEstadoEquipo(estado: string, nuevoEstado: string): boolean {
        const equipo = this.equipos.find((e) => e.estado === estado);
        if (equipo) {
            equipo.estado = nuevoEstado;
            return true;
        }
        return false;
    }

    porcentajeDanados(laboratorio: number): { total: number; danados: number; porcentaje: number } {
        const equiposLab = this.equipos.filter((e) => e.laboratorio === laboratorio);
        const total      = equiposLab.length;
        const danados    = equiposLab.filter(
            (e) => e.estado === "Fallando" || e.estado === "Mantenimiento"
        ).length;
        const porcentaje = total > 0 ? (danados / total) * 100 : 0;
        return { total, danados, porcentaje };
    }
}
