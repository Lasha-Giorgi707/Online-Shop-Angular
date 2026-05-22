import { Component, signal } from '@angular/core';
import { Xelsawyo } from '../xelsawyo';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  constructor(public service: Xelsawyo) {
    this.showKalata();

  }

  cart = signal<any[]>([]);

  showKalata() {
    let kalata: any[] = [];
    this.service.getAllCart().subscribe({
      next: (cartdata: any) => {
        if (!cartdata.products || cartdata.products.length === 0) {
          this.cart.set([]);
          return;
        }

        cartdata.products.forEach((cartItem: any) => {
          this.service.getFullProductList().subscribe((homeData: any) => {
            homeData.products.forEach((homeItem: any) => {
              
              if (cartItem.productId == homeItem._id) {
                kalata.push({
                  ...homeItem,
                  quantity: cartItem.quantity,
                  newQuantity: cartItem.quantity,
                });

                setTimeout(() => {
                  this.cart.set(kalata);
                }, 1000);
              }
            });
          });
        });
      },
      error: (cudi: any) => {
        alert(cudi.error.error);
      },
    });
  }

  removeFromCart(id: string) {
    this.service.DeleteProduct(id).subscribe({
      next: () => this.showKalata(),
      error: (err: any) => alert(err.error?.error || 'Could not remove product from cart'),
    });
  }

  updateQuantity(item: any) {
    const quantity = Number(item.newQuantity);

    if (!quantity || quantity <= 0) {
      alert('Please enter a valid quantity');
      return;
    }

    this.service.patchitDamateba({ id: item._id, quantity }).subscribe({
      next: () => this.showKalata(),
      error: (err: any) => alert(err.error?.error || 'Could not update product quantity'),
    });
  }

  checkout() {
    this.service.checkoutCart().subscribe({
      next: () => {
        document.getElementById('checkout')!.textContent = 'Thank you for your purchase!';
        document.getElementById('checkout')!.style.color = 'green';
        setTimeout(() => {
          this.cart.set([]);
        }, 2000);
      },
      error: (err: any) => alert(err.error?.error || 'Could not checkout cart'),
    });
  }

}
