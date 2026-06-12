import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AuthServiceTs {

  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private api='http://localhost:8080/auth';
  private sesionKey = 'auth_session';

  login(correo: string, password: string) {
    return this.http.post(`${this.api}/login`,
      { correo, password },
      {
        responseType: 'text' as 'json',
      }
    );
  }

  register(correo: string, password: string, nombre: string) {
    return this.http.post(`${this.api}/register`,
      { correo, password, nombre },
      {
        responseType: 'text' as 'json',
      }
    );
  }

  guardarSesion(sesion: string): void {
    // Guardamos un marcador de sesión solo si estamos en el navegador
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.sesionKey, sesion);
    }
  }

  obtenerSesion(): string | null {
    // Solo accede a localStorage si estamos en el navegador
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.sesionKey);
    }
    return null;
  }

  estaAutenticado(): boolean {
    return !!this.obtenerSesion();
  }

  logout() {
    // Limpia el token local si estamos en el navegador
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.sesionKey);
    }
    // Notifica al backend para invalidar sesión
    return this.http.post(`${this.api}/logout`, {}, {
      responseType: 'text' as 'json',
      withCredentials: true,
    });
  }

}

