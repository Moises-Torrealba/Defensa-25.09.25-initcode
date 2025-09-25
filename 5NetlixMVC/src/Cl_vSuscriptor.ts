import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vSuscriptor {
  public controlador: Cl_controlador | null = null;
  private inCedula: HTMLInputElement;
  private inPlan: HTMLInputElement;
  private inPerfil: HTMLInputElement; //agregamos nuevo atributo. Modificado 25/09/25
  public btProcesar: HTMLElement;
  

  constructor() {
    this.inCedula = document.getElementById("suscriptorForm_inCedula") as HTMLInputElement;
    this.inPlan = document.getElementById("suscriptorForm_inPlan") as HTMLInputElement;
    this.inPerfil = document.getElementById("suscriptorForm_inPerfil") as HTMLInputElement; //Modificado 25/09/25
    this.btProcesar = document.getElementById("suscriptorForm_btProcesar") as HTMLElement;

    if (!this.inCedula || !this.inPlan || !this.inPerfil || !this.btProcesar) //Modificado 25/09/25
      throw new Error("Elementos del DOM no encontrados");

    this.btProcesar.onclick = () => {
      if (!this.controlador) throw new Error("No hay controlador");
      this.controlador.procesarSuscriptor();
    };
  }

  get cedula(): string {
    return this.inCedula.value;
  }

  get plan(): string {
    return this.inPlan.value.toUpperCase();
  }

  get perfil(): number {
    return this.inPerfil.valueAsNumber;
  } //Modificado 25/09/25
}
