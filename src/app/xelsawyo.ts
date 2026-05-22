import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Xelsawyo {
  constructor(private api: HttpClient, public cookie: CookieService) {}


  loaderManqana: BehaviorSubject<any> = new BehaviorSubject(true)

  signup(info:any) {
    return this.api.post("https://api.everrest.educata.dev/auth/sign_up", info)
  }
  signin(info:any) {
    return this.api.post("https://api.everrest.educata.dev/auth/sign_in", info)
  }

  getMyData() {
    return this.api.get("https://api.everrest.educata.dev/auth", { headers: {Authorization: `Bearer ${this.cookie.get("user")}`} })
  }


  getProducts() {
    return this.api.get("https://api.everrest.educata.dev/shop/products/all?page_index=1&page_size=15")
  }

  getProductById(id: string) {
    return this.api.get(`https://api.everrest.educata.dev/shop/products/id/${id}`)
  }



  postitDamateba(info: any) {
    return this.api.post("https://api.everrest.educata.dev/shop/cart/product", info, { headers: {Authorization: `Bearer ${this.cookie.get("user")}`} })
  }
  patchitDamateba(info: any) {
    return this.api.patch("https://api.everrest.educata.dev/shop/cart/product", info, { headers: {Authorization: `Bearer ${this.cookie.get("user")}`} })
  }


  passwordUpdate(info: any) {
    return this.api.patch("https://api.everrest.educata.dev/auth/change_password", info,{ headers: {Authorization: `Bearer ${this.cookie.get("user")}`} } )
  }
  userUpdate(info: any) {
    return this.api.patch("https://api.everrest.educata.dev/auth/update", info,{ headers: {Authorization: `Bearer ${this.cookie.get("user")}`} } )
  }

  getBrands() {
    return this.api.get("https://api.everrest.educata.dev/shop/products/brands")
  }

  filterByBrand(brand: string) {
    return this.api.get(`https://api.everrest.educata.dev/shop/products/brand/${brand}?page_index=1&page_size=30`)
  }

  searchByAll(keywords: any, min: any, max: any, rating: any, sortType:any, direction: any, brand: any, category:any) {
    return this.api.get(`https://api.everrest.educata.dev/shop/products/search?page_index=1&page_size=30&keywords=${keywords}&category_id=${category}&brand=${brand}&rating=${rating}&price_min=${min}&price_max=${max}${sortType ? '&sort_by=': ''}${sortType}${direction ? '&sort_direction=': ''}${direction}`)
  }

  getAllCart() {
    return this.api.get("https://api.everrest.educata.dev/shop/cart", { headers: {Authorization: `Bearer ${this.cookie.get("user")}`} })
  }

  getFullProductList() {
    return this.api.get("https://api.everrest.educata.dev/shop/products/all?page_index=1&page_size=38")
  }

  DeleteProduct(id: string) {
    return this.api.delete("https://api.everrest.educata.dev/shop/cart/product", {
      headers: {Authorization: `Bearer ${this.cookie.get("user")}`},
      body: { id }
    })
  }

  checkoutCart() {
    return this.api.post("https://api.everrest.educata.dev/shop/cart/checkout", '', { headers: {Authorization: `Bearer ${this.cookie.get("user")}`} })
  }
  }
  

  

