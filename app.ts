import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  tarea = '';
  lista: string[] = [];

  agregar() {
    this.lista.push(this.tarea);
    this.tarea = '';
  }

}