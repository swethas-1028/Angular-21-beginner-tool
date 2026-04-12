import { Component } from '@angular/core';
import { MenuList } from "./menu-list/menu-list";

@Component({
  selector: 'app-menu',
  imports: [MenuList],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {}
