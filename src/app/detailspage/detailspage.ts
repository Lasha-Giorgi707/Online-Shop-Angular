import { Component, signal } from '@angular/core';
import { Xelsawyo } from '../xelsawyo';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detailspage',
  imports: [FormsModule, CommonModule],
  templateUrl: './detailspage.html',
  styleUrl: './detailspage.css',
})
export class Detailspage {
  product = signal<any>(null);
  showQuantityModal = false;
  currentProductId: string = '';
  userQuantity: string = '';
  cartData: any = null;
  showMessageModal = false;
  messageModalText: string = '';
  messageModalType: 'success' | 'error' | 'info' = 'info';

  constructor(public xelsawyo: Xelsawyo, public actR: ActivatedRoute) {
    this.showProductsByID();
  }

  showProductsByID() {
  this.actR.params.subscribe((data: any) => {
    this.xelsawyo.getProductById(data.id).subscribe((product: any) => {
      this.product.set(product);
    });
  });
  }

  AddToCart(id: string) {
    this.xelsawyo.getMyData().subscribe({
      next: (data: any) => {
        this.currentProductId = id;
        this.cartData = data;
        this.userQuantity = '';
        this.showQuantityModal = true;
      },
      error: () => {
        this.messageModalType = 'error';
        this.messageModalText = 'ჯერ გაიარე ავტორიზაცია!!!';
        this.showMessageModal = true;
      },
    });
  }

  submitQuantity() {
    if (!this.userQuantity || parseInt(this.userQuantity) <= 0) {
      this.messageModalType = 'error';
      this.messageModalText = 'გთხოვთ შეიყვანოთ სწორი რაოდენობა';
      this.showMessageModal = true;
      return;
    }

    let info = {
      id: this.currentProductId,
      quantity: this.userQuantity,
    };

    this.showQuantityModal = false;

    if (this.cartData.cartID) {
      this.xelsawyo.patchitDamateba(info).subscribe(
        () => {
          this.messageModalType = 'success';
          this.messageModalText = 'კალათა განახლდა';
          this.showMessageModal = true;
        },
        () => {
          this.messageModalType = 'error';
          this.messageModalText = 'შეცდომა კალათის განახლებისას. ეს პროდუქტი მარაგში აღარ არის';
          this.showMessageModal = true;
        }
      );
    } else {
      this.xelsawyo.postitDamateba(info).subscribe(
        () => {
          this.messageModalType = 'success';
          this.messageModalText = 'კალათა შეიქმნა';
          this.showMessageModal = true;
        },
        () => {
          this.messageModalType = 'error';
          this.messageModalText = 'შეცდომა კალათის შექმნისას. აღარ არის ეს ნივთი მარაგში.';
          this.showMessageModal = true;
        }
      );
    }
  }

  closeQuantityModal() {
    this.showQuantityModal = false;
    this.userQuantity = '';
  }

  closeMessageModal() {
    this.showMessageModal = false;
  }
}
