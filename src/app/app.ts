import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from '../Shadow/menu/menu';
import { MenuList } from '../Shadow/menu/menu-list/menu-list';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, MenuList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app');
}
