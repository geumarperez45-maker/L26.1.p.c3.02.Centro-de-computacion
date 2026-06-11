export class CL_mEquipos {
    equipos = [];
    setEquipos(value) {
        this.equipos = value;
    }
    getEquipos() {
        return this.equipos;
    }
    agregarEquipo(equipo) {
        this.equipos.push(equipo);
    }
    filtrarEquipos(laboratorio, procesador, memoria, estado) {
        return this.equipos.filter((equipo) => {
            if (laboratorio && laboratorio !== 0 && equipo.laboratorio !== laboratorio)
                return false;
            if (procesador && procesador.trim() !== "" && equipo.procesador !== procesador)
                return false;
            if (memoria && memoria !== 0 && equipo.memoria !== memoria)
                return false;
            if (estado && estado.trim() !== "" && equipo.estado !== estado)
                return false;
            return true;
        });
    }
    cambiarEstadoEquipo(estado, nuevoEstado) {
        const equipo = this.equipos.find((e) => e.estado === estado);
        if (equipo) {
            equipo.estado = nuevoEstado;
            return true;
        }
        return false;
    }
    porcentajeDanados(laboratorio) {
        const equiposLab = this.equipos.filter((e) => e.laboratorio === laboratorio);
        const total = equiposLab.length;
        const danados = equiposLab.filter((e) => e.estado === "Fallando" || e.estado === "Mantenimiento").length;
        const porcentaje = total > 0 ? (danados / total) * 100 : 0;
        return { total, danados, porcentaje };
    }
}
//# sourceMappingURL=CL_mEquipos.js.map