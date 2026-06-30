import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { CitasService } from '../services/citas.service';
import { ConfiguracionService } from '../services/configuracion.service';
import { Cita } from '../models/cita.model';
import { CitaCardComponent } from '../components/cita-card/cita-card.component';
import { addIcons } from 'ionicons';
import { settingsOutline } from 'ionicons/icons';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tab1',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Citas</ion-title>
        <ion-buttons slot="end">
          <ion-button routerLink="/tabs/tab3">
            <ion-icon name="settings-outline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div *ngIf="citaDia; else sinCitas" style="margin-top: 40px;">
        <app-cita-card 
          [cita]="citaDia" 
          [mostrarBorrar]="permitirBorrar" 
          (borrar)="eliminarCita($event)">
        </app-cita-card>
      </div>
      <ng-template #sinCitas>
        <p style="text-align:center;">No hay citas registradas. Agrega nuevas en Gestión.</p>
      </ng-template>
    </ion-content>
  `,
  standalone: true,
  imports: [IonicModule, CommonModule, CitaCardComponent, RouterModule] 
})
export class Tab1Page implements OnInit {
  citaDia?: Cita;
  permitirBorrar = false;

  constructor(
    private citasService: CitasService,
    private configService: ConfiguracionService
  ) {
    addIcons({ settingsOutline });
  }

  async ngOnInit() {
    await this.citasService.iniciarPlugin();
  }

  async ionViewWillEnter() {
    this.permitirBorrar = await this.configService.cargarConfiguracion();
    this.citaDia = await this.citasService.getCitaAleatoria();
  }

  async eliminarCita(id: number) {
    await this.citasService.deleteCita(id);
    this.citaDia = await this.citasService.getCitaAleatoria();
  }
}