import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfiguracionService } from '../services/configuracion.service';

@Component({
  selector: 'app-tab3',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Configuración</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-list>
        <ion-item lines="none">
          <ion-toggle [(ngModel)]="permitirBorrar" (ngModelChange)="guardarAjuste()">
            ¿Desea poder borrar citas en el inicio (frase aleatoria)?
          </ion-toggle>
        </ion-item>
      </ion-list>
    </ion-content>
  `,
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class Tab3Page {
  permitirBorrar = false;

  constructor(private configService: ConfiguracionService) {}

  async ionViewWillEnter() {
    this.permitirBorrar = await this.configService.cargarConfiguracion();
  }

  async guardarAjuste() {
    await this.configService.setPermitirBorrarInicio(this.permitirBorrar);
  }
}