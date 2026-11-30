import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Home } from './pages/home/home';
import { Footer } from './layout/footer/footer'

@Component({
  imports: [RouterOutlet, Header, Home, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('DalilAcademy-angular');
}
