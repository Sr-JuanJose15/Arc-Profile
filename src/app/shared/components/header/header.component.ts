import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

// 1. Importamos la herramienta y el icono de la tuerca
import { addIcons } from 'ionicons';
import { settingsOutline } from 'ionicons/icons';


//componentes que se usaran en toda la app
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HeaderComponent implements OnInit {

  @Input() titulo: string = '';

  constructor() { 
    // 2. Lo registramos para que el Header lo pueda usar
    addIcons({ settingsOutline });
  }

  ngOnInit() {}

}