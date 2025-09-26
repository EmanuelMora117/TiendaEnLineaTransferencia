import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Productos } from '../interfaces/productos';
import { Cart } from '../interfaces/cart';
import { LoginService } from '../services/login/login-service';
import { ManageProducts } from '../services/manageProducts/manage-products';
import { Preferences } from '@capacitor/preferences';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  authenticatedUser: boolean = false;

  protected products: Productos[] = [];


  constructor(private router: Router, private loginService: LoginService, private manageProducts : ManageProducts) { }

  async ngOnInit() {
    this.products = this.manageProducts.getProductos();
    this.checkLoginUser();
    this.loginService.loginEvent$.subscribe((loggedIn) => {
      if (loggedIn) {
        this.checkLoginUser();
      }
    });
  }

  checkLoginUser() {    
    this.checkToken().then(hasToken => {
      if (hasToken) {
        this.authenticatedUser = true;
      } else {
        this.authenticatedUser = true;
      }
    });
  }

async checkToken(): Promise<boolean> {
  const token = await this.loginService.getToken();
  return token !== null;
}



  login() {
    this.router.navigate(['/login']);
  }

  async logout() {
    await Preferences.remove({ key: 'token' });
    this.authenticatedUser = false;
  }


  goCart(){
    if(this.authenticatedUser){
      this.router.navigate(['/cart']);
    }else{
      this.login();
    }
  }

  addCart(addProductCart : Productos) {
    if (this.authenticatedUser) {
      this.manageProducts.manageProductCart(addProductCart);
    } else {
      this.login();
    }
  }
}
