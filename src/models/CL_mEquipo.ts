
export class CL_mEquipo {
    private _codigo: number = 0;
    private _marca: string = "";
    private _procesador: string = "";
    private _memoria: number = 0;
    private _laboratorio: number = 0;
    private _mesonSilla: number = 0;
    private _puesto: string = "";
    private _estado: string = "";
    private _observaciones: string = "";

    constructor({
        codigo,
        marca,
        procesador,
        memoria,
        laboratorio,
        mesonSilla,
        puesto = "",
        estado,
        observaciones = "",
    }: {
        codigo: number;
        marca: string;
        procesador: string;
        memoria: number;
        laboratorio: number;
        mesonSilla: number;
        puesto?: string;
        estado: string;
        observaciones?: string;
    }) {
        this.codigo = codigo;
        this.marca = marca;
        this.procesador = procesador;
        this.memoria = memoria;
        this.laboratorio = laboratorio;
        this.mesonSilla = mesonSilla;
        this.puesto = puesto;
        this.estado = estado;
        this.observaciones = observaciones;
    }

    get codigo(): number { return this._codigo; }
    set codigo(value: number) { this._codigo = value; }

    get marca(): string { return this._marca; }
    set marca(value: string) { this._marca = value; }

    get procesador(): string { return this._procesador; }
    set procesador(value: string) { this._procesador = value; }

    get memoria(): number { return this._memoria; }
    set memoria(value: number) { this._memoria = value; }

    get laboratorio(): number { return this._laboratorio; }
    set laboratorio(value: number) { this._laboratorio = value; }

    get mesonSilla(): number { return this._mesonSilla; }
    set mesonSilla(value: number) { this._mesonSilla = value; }

    get puesto(): string { return this._puesto; }
    set puesto(value: string) { this._puesto = value; }

    get estado(): string { return this._estado; }
    set estado(value: string) { this._estado = value; }

    get observaciones(): string { return this._observaciones; }
    set observaciones(value: string) { this._observaciones = value; }

    toJSON() {
        return {
            codigo: this.codigo,
            marca: this.marca,
            procesador: this.procesador,
            memoria: this.memoria,
            laboratorio: this.laboratorio,
            mesonSilla: this.mesonSilla,
            puesto: this.puesto,
            estado: this.estado,
            observaciones: this.observaciones,
        };
    }
}
