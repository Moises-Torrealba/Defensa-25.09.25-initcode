export default class Cl_mSuscriptor {
  private _cedula: string="";
  private _plan: string="";
  private _perfil: number = 0;  //agregamos nuevo atributo. Modificado 25/09/25

  constructor({c="", p= "", pe = 0}) {
    this._cedula = c;
    this._plan = p.toUpperCase();
    this._perfil = pe;  // Modificado 25/09/25
  }

  get cedula(): string {
    return this._cedula;
  }

  set cedula(value: string) {
    this._cedula = value;
  }

  get plan(): string {
    return this._plan;
  }

  set plan(value: string) {
    this._plan = value;
  }
  get perfil(): number{ // Modificado 25/09/25
    return this._perfil; 
  }
  set perfil(value: number){ // Modificado 25/09/25
    this._perfil = value;
  }
  pagoTotal(): number {
    let precioBase: number = 0;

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
