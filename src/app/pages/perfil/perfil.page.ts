import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { UserProfile } from '../../core/models/user.models';

// 1. IMPORTAMOS EL SERVICIO
import { UserService } from '../../core/services/user.service';

import { addIcons } from 'ionicons';
import { bookOutline, calendarOutline, moonOutline, notificationsOutline, logOutOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class PerfilPage implements OnInit {
  
  // Ahora empieza vacía, esperando los datos
  public currentUser: UserProfile | undefined;

  // 2. INYECTAMOS EL SERVICIO EN EL CONSTRUCTOR
  constructor(private userService: UserService) { 
    addIcons({ 
      bookOutline, calendarOutline, moonOutline, 
      notificationsOutline, logOutOutline, settingsOutline
    });
  }

  // 3. PEDIMOS LOS DATOS AL INICIAR LA PANTALLA
  ngOnInit() {
    this.userService.getMockUserProfile().subscribe( datos => {
      this.currentUser = datos;
    });
  }

  cerrarSesion() {
    console.log('Botón de cerrar sesión presionado');
  }
}