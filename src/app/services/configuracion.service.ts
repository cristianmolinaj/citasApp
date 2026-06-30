import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracionService {
  private permitirBorrarInicio = false;

  constructor() {}

  async cargarConfiguracion() {
    const { value } = await Preferences.get({ key: 'permitirBorrarInicio' });
    this.permitirBorrarInicio = value === 'true';
    return this.permitirBorrarInicio;
  }

  async setPermitirBorrarInicio(valor: boolean) {
    this.permitirBorrarInicio = valor;
    await Preferences.set({
      key: 'permitirBorrarInicio',
      value: valor ? 'true' : 'false'
    });
  }

  getPermitirBorrarInicio() {
    return this.permitirBorrarInicio;
  }
}