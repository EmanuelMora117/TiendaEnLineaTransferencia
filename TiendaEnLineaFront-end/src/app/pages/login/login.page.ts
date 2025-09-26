import { Component, OnInit } from '@angular/core';
import { LoginService } from 'src/app/services/login/login-service';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  constructor(private loginService: LoginService, private router: Router) {}

  ngOnInit() {
  }

  username = '';
  password = '';
  message = '';
  

  login() {
    this.loginService.login(this.username, this.password).subscribe({
      next: async (res) => {
        await Preferences.remove({ key: 'token' });
        await this.loginService.saveToken(res.token);
        this.message = 'Login exitoso';
        this.router.navigate(['/home']);
        this.username = '';
        this.password = '';
        this.message = '';
      },
      error: () => {
        this.message = 'Credenciales inválidas';
      }
    });
  }

  backHome(){
    this.router.navigate(['/home'])
  }
}
