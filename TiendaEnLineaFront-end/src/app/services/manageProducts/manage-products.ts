import { Injectable } from '@angular/core';
import { Productos } from '../../interfaces/productos';
import { Cart } from '../../interfaces/cart';
import { BehaviorSubject } from 'rxjs';
import { Preferences } from '@capacitor/preferences';


@Injectable({
  providedIn: 'root'
})
export class ManageProducts {

  private productos: Productos[] = [
    { id: 1, titleProduct: "Notebook Asus Vivobook 15 M1502ya-nj639, Amd Ryzen 7 5825u, 16gb De Ram Ddr4, 1tb, Ssd Pcie Nvme, Gráficos Amd Radeon (15.6) Full Hd 1920 X 1080 Px, Wi-fi 5 (802.11ac), Freedos, Color Plateado", priceProduct: 1914000, imgProduct: "../../assets/img/laptopAsus.webp", addCart: false },
    { id: 2, titleProduct: "Portátil Lenovo V15 G4 Ryzen 7 7730u 8gb 512gb Fhd 15.6 Color Gris", priceProduct: 1817000, imgProduct: "../../assets/img/laptopLenovo.webp", addCart: false },
    { id: 3, titleProduct: "Portátil Hp 14-em0009la R5 Ram 16gb 512gb Ssd", priceProduct: 1509900, imgProduct: "../../assets/img/laptopHP.webp", addCart: false },
    { id: 4, titleProduct: "iPhone 13 128GB Azul Medianoche", priceProduct: 1, imgProduct: "../../assets/img/celulariPhone.webp", addCart: false },
    { id: 5, titleProduct: "Celular REDMI Note 14 Pro 256GB 4G Morado + Audifonos", priceProduct: 2579010, imgProduct: "../../assets/img/celularXiaomi.webp", addCart: false },
    { id: 6, titleProduct: "Celular REDMI Note 14 256GB 4G Azul + Audifonos", priceProduct: 899050, imgProduct: "../../assets/img/celularXiaomi2.webp", addCart: false },
    { id: 7, titleProduct: "TV TCL 50'' Pulgadas 127 cm 50S5K FHD QLED Smart TV Google", priceProduct: 1099030, imgProduct: "../../assets/img/tvTCL.webp", addCart: false },
    { id: 8, titleProduct: "TV TCL 55'' Pulgadas 139 cm 55V6C 4K-UHD Smart TV Google", priceProduct: 1, imgProduct: "../../assets/img/tvTCL2.webp", addCart: false },
    { id: 9, titleProduct: "TV KALLEY 40'' Pulgadas 100.4 cm 40G200 FHD LED Smart TV Google", priceProduct: 1, imgProduct: "../../assets/img/tvKalley.webp", addCart: false },
  ];

  private cart: Cart[] = [];

  private cartProductsSubject = new BehaviorSubject<any[]>([]);
  cart$ = this.cartProductsSubject.asObservable();
  

  constructor() {
    this.loadCartFromStorage();
  }

  getProductos() {
    return this.productos;
  }

  getCartProducts() {
    return this.cart;
  }

  manageProductCart(addproduct: Productos) {
    const productFound = this.cart.find(product => product.id === addproduct.id);
    if (!productFound) {
      this.cart.push({ ...addproduct, amount: 1, totaltopay: addproduct.priceProduct });
    }
    this.hiddenButton(addproduct.id);
    this.cartProductsSubject.next(this.cart);
    this.saveCartToStorage();
  }

  hiddenButton(id : number){
    const productFound = this.cart.findIndex(p => p.id === id);
    if (productFound >= 0) {
      this.productos[productFound].addCart = this.productos[productFound].addCart ? false : true;
    }

  }

  editProduct(id: number, increaseAmount: boolean) {
    const productFound = this.cart.findIndex(p => p.id === id);
    if (productFound >= 0) {
      if (increaseAmount) {
        this.cart[productFound].amount += 1;
        this.cart[productFound].totaltopay = this.cart[productFound].amount * this.cart[productFound].priceProduct;
      } else {
        if (this.cart[productFound].amount > 1) {
          this.cart[productFound].amount -= 1;
          this.cart[productFound].totaltopay = this.cart[productFound].amount * this.cart[productFound].priceProduct;
        }
      }
      this.cartProductsSubject.next(this.cart);
    }
    this.saveCartToStorage();
  }

  getTotal() {
    let totalProducts = 0;
    this.cart.forEach(product => {
      totalProducts += product.totaltopay;
    });
    return totalProducts;
  }

  deleteProductCart(id: number) {
    this.cart = this.cart.filter(product => product.id !== id);
    this.cartProductsSubject.next(this.cart);
    this.saveCartToStorage();
  }

  async clearCart(){
    this.cart = [];
    this.cartProductsSubject.next([]);
    await Preferences.remove({ key: 'cart' });
  }

  private async loadCartFromStorage() {
    const { value } = await Preferences.get({ key: 'cart' });
    if (value) {
      this.cart = JSON.parse(value);
      this.cartProductsSubject.next(this.cart);
    }
  }

  private async saveCartToStorage() {
    await Preferences.set({
      key: 'cart',
      value: JSON.stringify(this.cart)
    });
  }
}
