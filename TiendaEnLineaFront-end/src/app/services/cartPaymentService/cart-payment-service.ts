import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginService } from '../login/login-service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartPaymentService {
  
  private apiUrl = 'http://10.0.2.2:8088';

  constructor(private http: HttpClient, private loginService: LoginService) {}
  
   async payProducts(): Promise<Observable<any>> {
    const token = await this.loginService.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get(`${this.apiUrl}/cart/confirmPayment`, { headers });
  }
}
