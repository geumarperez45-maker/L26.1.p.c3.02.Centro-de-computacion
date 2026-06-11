export class CL_mEquipo {
    _codigo = 0;
    _marca = "";
    _procesador = "";
    _memoria = 0;
    _laboratorio = 0;
    _mesonSilla = 0;
    _puesto = "";
    _estado = "";
    _observaciones = "";
    constructor({ codigo, marca, procesador, memoria, laboratorio, mesonSilla, puesto = "", estado, observaciones = "", }) {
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
    get codigo() { return this._codigo; }
    set codigo(value) { this._codigo = value; }
    get marca() { return this._marca; }
    set marca(value) { this._marca = value; }
    get procesador() { return this._procesador; }
    set procesador(value) { this._procesador = value; }
    get memoria() { return this._memoria; }
    set memoria(value) { this._memoria = value; }
    get laboratorio() { return this._laboratorio; }
    set laboratorio(value) { this._laboratorio = value; }
    get mesonSilla() { return this._mesonSilla; }
    set mesonSilla(value) { this._mesonSilla = value; }
    get puesto() { return this._puesto; }
    set puesto(value) { this._puesto = value; }
    get estado() { return this._estado; }
    set estado(value) { this._estado = value; }
    get observaciones() { return this._observaciones; }
    set observaciones(value) { this._observaciones = value; }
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
//# sourceMappingURL=CL_mEquipo.js.map