import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitasService } from '../services/citas.service';
import { Cita } from '../models/cita.model';
import { addIcons } from 'ionicons';
import { trashOutline, addOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Gestión de citas</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-card color="light">
        <ion-card-header>
          <ion-card-title>Crea una nueva cita</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-item color="light">
            <ion-input [(ngModel)]="nuevaFrase" label="Cita" labelPlacement="stacked" placeholder="Escribe aquí..."></ion-input>
          </ion-item>
          <ion-item color="light">
            <ion-input [(ngModel)]="nuevoAutor" label="Autor" labelPlacement="stacked" placeholder="Ej: Mahatma Gandhi"></ion-input>
          </ion-item>
          <ion-button fill="clear" (click)="guardarCita()">
            AGREGAR <ion-icon name="add-outline" slot="end"></ion-icon>
          </ion-button>
        </ion-card-content>
      </ion-card>

      <ion-list>
        <ion-item *ngFor="let c of citas">
          <ion-label>
            <h3>{{ c.frase }}</h3>
            <p>{{ c.autor }}</p>
          </ion-label>
          <ion-button slot="end" fill="clear" color="primary" (click)="eliminar(c.id!)">
            <ion-icon name="trash-outline" slot="icon-only"></ion-icon>
          </ion-button>
        </ion-item>
      </ion-list>
    </ion-content>
  `,
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class Tab2Page {
  citas: Cita[] = [];
  nuevaFrase = '';
  nuevoAutor = '';

  constructor(private citasService: CitasService) {
    addIcons({ trashOutline, addOutline });
  }

  async ionViewWillEnter() {
    await this.cargarCitas();
  }

  async cargarCitas() {
    this.citas = await this.citasService.getCitas();
  }

  async guardarCita() {
    if (this.nuevaFrase.trim() && this.nuevoAutor.trim()) {
      await this.citasService.addCita({ frase: this.nuevaFrase, autor: this.nuevoAutor });
      this.nuevaFrase = '';
      this.nuevoAutor = '';
      await this.cargarCitas();
    }
  }

  async eliminar(id: number) {
    await this.citasService.deleteCita(id);
    await this.cargarCitas();
  }
}