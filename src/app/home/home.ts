import { Component, signal } from '@angular/core';
import { Xelsawyo } from '../xelsawyo';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(public service: Xelsawyo, public actR: ActivatedRoute,) {
    this.showCards();
    this.showBrands();
  }
  brand: string = '';
  keyword: string = '';
  minPrice: string = '1';
  maxPrice: string = '5000';
  rating: number = 1;
  sortType: string = '';
  direction: string = '';
  category: string = '';

  // Modal state for quantity input
  showQuantityModal = false;
  currentProductId: string = '';
  userQuantity: string = '';
  cartData: any = null;

  // Modal state for message
  showMessageModal = false;
  messageModalText: string = '';
  messageModalType: 'success' | 'error' | 'info' = 'info';

  filterALL(){
    this.service.searchByAll(
    this.keyword,
        this.minPrice,
        this.maxPrice,
        this.rating,
        this.sortType,
        this.direction,
        this.brand,
        this.category,
  ).subscribe({
    next: (data: any) => {
      console.log(data.products);
      
      this.allProducts.set(data.products);
    },
    error: (err: any) => {
      console.log(err);
    }
  });
  }
  

  allProducts = signal<any>([]);

  changeByBrand(brand: string) {
    this.brand = brand;
    this.service.filterByBrand(brand).subscribe({
      next: (data: any) => {
        this.allProducts.set(data.products);
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  showCards() {
    this.service.getProducts().subscribe((data: any) => {
      console.log(data);
      this.allProducts.set(data.products);
    });
  }
  allBrands = signal<any>([]);
  showBrands() {
    this.service.getBrands().subscribe((data: any) => {
      this.allBrands.set(data);
    });
  }
  AddToCart(id: string) {
    this.service.getMyData().subscribe({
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
      this.service.patchitDamateba(info).subscribe(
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
      this.service.postitDamateba(info).subscribe(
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

  showProductsByID() {
    this.actR.params.subscribe((data: any) => {
      this.service.getProductById(data.id).subscribe((product: any) => {
        console.log(product);
        this.allProducts.set(product);
      });
    });
  }

}
