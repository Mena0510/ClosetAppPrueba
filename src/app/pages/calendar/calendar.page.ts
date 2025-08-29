import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
  standalone: false,
})
export class CalendarPage implements OnInit {

  currentDate: string = new Date().toISOString();
  displayDate: string = '';

  constructor() { }

  ngOnInit() {
    this.updateDisplayDate();
  }

  onDateChange(event: any) {
    this.currentDate = event.detail.value;
    this.updateDisplayDate();
    console.log('Fecha seleccionada:', this.currentDate);
  }

  previousMonth() {
    const date = new Date(this.currentDate);
    date.setMonth(date.getMonth() - 1);
    this.currentDate = date.toISOString();
    this.updateDisplayDate();
  }

  nextMonth() {
    const date = new Date(this.currentDate);
    date.setMonth(date.getMonth() + 1);
    this.currentDate = date.toISOString();
    this.updateDisplayDate();
  }

  private updateDisplayDate() {
    const date = new Date(this.currentDate);
    // Formateamos la fecha a "Mes Año" en español
    this.displayDate = date.toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric'
    });
  }
}