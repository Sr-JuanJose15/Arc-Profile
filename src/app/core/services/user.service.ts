import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UserProfile } from '../models/user.models';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }

  // 
  getMockUserProfile(): Observable<UserProfile> {
    const mockUser: UserProfile = {
      uid: '12345-abc',
      displayName: 'Juan José Moreno',
      email: 'juan@uniremington.edu.co',
      academicProgram: 'Ingeniería de Sistemas',
      semester: 9,
      role: 'estudiante',
      avatarUrl: 'https://ionicframework.com/docs/img/demos/avatar.svg',
      createdAt: new Date()
    };
    
    return of(mockUser);
  }
}