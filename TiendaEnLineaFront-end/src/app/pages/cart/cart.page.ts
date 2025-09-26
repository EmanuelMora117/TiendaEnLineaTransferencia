import { Component, OnInit } from '@angular/core';
import { ManageProducts } from 'src/app/services/manageProducts/manage-products';
import { Cart } from '../../interfaces/cart'
import { Router } from '@angular/router';
import { CartPaymentService } from 'src/app/services/cartPaymentService/cart-payment-service';
import { LoginService } from 'src/app/services/login/login-service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: false
})
export class CartPage implements OnInit {

  constructor(private manageProducts : ManageProducts, private router : Router, 
              private cartPaymentService : CartPaymentService, private loginService : LoginService) { }

  cartProducts : Cart [] =[];
  message = '';
  total: number = 0;
  authenticatedUser : boolean = false;

  ngOnInit() {
    this.checkLoginUser();
  }

  checkLoginUser() {    
    this.checkToken().then(hasToken => {
      if (hasToken) {
        this.manageProducts.cart$.subscribe(cartProducts => {
        this.cartProducts = cartProducts;
        this.total = this.manageProducts.getTotal();
        });
        this.authenticatedUser = true;
      } else {
        this.router.navigate(['/login']);
      }
    });
  }

  async checkToken(): Promise<boolean> {
    const token = await this.loginService.getToken();
    return token !== null;
  }

  backHome(){
    this.message = '';
    this.router.navigate(['/home']);
  }

  removeProduct(id:number){
    this.manageProducts.deleteProductCart(id);
  }

  editProduct(id: number, type:boolean){
    this.manageProducts.editProduct(id, type);
  }

async pay() {
  const obs = await this.cartPaymentService.payProducts();
  obs.subscribe({
    next: (res) => {
      this.message = res.message;
      this.manageProducts.clearCart();
    },
    error: (err) => {
      console.error(err);
      this.message = 'Error al acceder al recurso protegido';
    }
  });
}
}
