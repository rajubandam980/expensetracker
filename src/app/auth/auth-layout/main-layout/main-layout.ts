import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Navbar } from '../../../features/navbar/navbar';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet,RouterModule,Navbar],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {

}
