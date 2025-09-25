export default class Cl_mSuscriptor {
    constructor({ c = "", p = "", pe = 0 }) {
        this._cedula = "";
        this._plan = "";
        this._perfil = 0; //agregamos nuevo atributo. Modificado 25/09/25
        this._cedula = c;
        this._plan = p.toUpperCase();
        this._perfil = pe; // Modificado 25/09/25
    }
    get cedula() {
        return this._cedula;
    }
    set cedula(value) {
        this._cedula = value;
    }
    get plan() {
        return this._plan;
    }
    set plan(value) {
        this._plan = value;
    }
    get perfil() {
        return this._perfil;
    }
    set perfil(value) {
        this._perfil = value;
    }
    pagoTotal() {
        let precioBase = 0;
        if (this.plan === "A") {
            precioBase = 3.00;
            return precioBase + (precioBase * 0.10);
        }
        if (this.plan === "B") {
            precioBase = 5.00;
            return precioBase + (precioBase * 0.10);
        }
        if (this.plan === "C") {
            precioBase = 10.00;
            return precioBase; // ya incluye conexión
        }
        return 0; // por si el plan no es válido
    }
}
