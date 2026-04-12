import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Menu } from '../Shadow/menu/menu';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, Menu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = 'swetha'

//  onChange($e:Event) {
//   this.name = ($e.target as HTMLInputElement).value
// }
}