import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Account } from './account/account';
import { Profile } from './profile/profile';
import { Products } from './products/products';
import { dablokeGuard } from './dabloke-guard';
import { Detailspage } from './detailspage/detailspage';

export const routes: Routes = [
    {path: "", component: Home},
    {path: "account", component: Account},
    {path: "profile", component: Profile, canActivate: [dablokeGuard]},
    {path: "products", component: Products, canActivate: [dablokeGuard]},
    {path:"products/:id", component: Detailspage}
];
