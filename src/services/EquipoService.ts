
import { CL_mEquipo } from "../models/CL_mEquipo.js";

const API_URL = "https://6a20f82fb1d0aaf32b4e8c32.mockapi.io/api/v1/Equipos";

export class EquipoService {

    async getEquipos(): Promise<CL_mEquipo[]> {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Error al obtener equipos: ${response.status}`);
        const data: any[] = await response.json();
        return data.map((item) => new CL_mEquipo({
            codigo:       Number(item.codigo) || 0,
            marca:        item.marca ?? "",
            procesador:   item.procesador ?? "",
            memoria:      Number(item.memoria) || 0,
            laboratorio:  Number(item.laboratorio) || 0,
            mesonSilla:   Number(item.mesonSilla) || 0,
            puesto:       item.puesto ?? "",
            estado:       item.estado ?? "",
            observaciones: item.observaciones ?? "",
        }));
    }

    async addEquipo(equipo: CL_mEquipo): Promise<CL_mEquipo> {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(equipo.toJSON()),
        });
        if (!response.ok) throw new Error(`Error al agregar equipo: ${response.status}`);
        const data = await response.json();
        return new CL_mEquipo({
            codigo:       Number(data.codigo) || 0,
            marca:        data.marca ?? "",
            procesador:   data.procesador ?? "",
            memoria:      Number(data.memoria) || 0,
            laboratorio:  Number(data.laboratorio) || 0,
            mesonSilla:   Number(data.mesonSilla) || 0,
            puesto:       data.puesto ?? "",
            estado:       data.estado ?? "",
            observaciones: data.observaciones ?? "",
        });
    }

    // Usa el id de MockAPI (string) para el endpoint PUT /:id
    async updateEquipoEstado(codigo: string | number, estado: string): Promise<boolean> {
        const response = await fetch(`${API_URL}/${String(codigo)}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ estado }),
        });
        return response.ok;
    }
}
