import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Cita } from '../../models/cita.model';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cita-card',
  template: `
    <ion-card color="light">
      <ion-card-content>
        <p style="font-size: 1.3rem; color: #0288d1;">"{{ cita.frase }}"</p>
        <p style="text-align: right; font-weight: bold; margin-top: 10px;">- {{ cita.autor }}</p>
        <div style="text-align: right;" *ngIf="mostrarBorrar">
          <ion-button fill="clear" color="danger" (click)="onBorrar()">
            <ion-icon name="trash-outline" slot="icon-only"></ion-icon>
          </ion-button>
        </div>
      </ion-card-content>
    </ion-card>
  `,
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class CitaCardComponent {
  @Input() cita!: Cita;
  @Input() mostrarBorrar: boolean = false;
  @Output() borrar = new EventEmitter<number>();

  constructor() {
    addIcons({ trashOutline });
  }

  onBorrar() {
    if (this.cita && this.cita.id) {
      this.borrar.emit(this.cita.id);
    }
  }
}