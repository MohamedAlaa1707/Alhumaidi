import { Routes } from '@angular/router';
import {HomeComponent} from "./pages/home/home.component";
import {ContactUsComponent} from "./pages/contact us/contactUs.component";
import {ProductComponent} from "./pages/product/product.component";
import {AboutUsComponent} from "./pages/about us/aboutUs.component";
import {CommitmentsComponent} from "./pages/commitments/commitments.component";

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'contactus', component: ContactUsComponent },
  { path: 'product', component: ProductComponent },
  { path: 'aboutus', component: AboutUsComponent },
  { path: 'commitments', component: CommitmentsComponent },
];
