import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { About } from './layout/about/about';
import { Contact } from './layout/contact/contact';
import { Product } from './layout/product/product';
import { ProductDetails } from './layout/product-details/product-details';
import { Cart } from './layout/cart/cart';
import { Wishlist } from './layout/wishlist/wishlist';
import { Order } from './layout/order/order';
import { Profile } from './layout/profile/profile';
import { Register } from './layout/register/register';
import { Login } from './layout/login/login';

import { Dashboard } from './dashboard/dashboard';
import { ProductsList } from './dashboard/products-list/products-list';
import { AddProduct } from './dashboard/add-product/add-product';
import { CategoryList } from './dashboard/category-list/category-list';
import { AddCategory } from './dashboard/add-category/add-category';
import { AddSubCategory } from './dashboard/add-sub-category/add-sub-category';
import { SubCategoryList } from './dashboard/sub-category-list/sub-category-list';
import { OrdersList } from './dashboard/orders-list/orders-list';
import { UsersList } from './dashboard/users-list/users-list';
import { FaqsList } from './dashboard/faqs-list/faqs-list';
import { AddFaq } from './dashboard/add-faq/add-faq';
import { OverviewList } from './dashboard/overview-list/overview-list';
import { HeroSettings } from './dashboard/hero-settings/hero-settings';
import { SiteSettings } from './dashboard/site-settings/site-settings';
import { Report } from './dashboard/report/report';
import { NotFound } from './not-found/not-found';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
      { path: 'products', component: Product },
      { path: 'products/:slug', component: ProductDetails },
      { path: 'cart', component: Cart, canActivate: [authGuard] },
      { path: 'wishlist', component: Wishlist, canActivate: [authGuard] },
      { path: 'orders', component: Order, canActivate: [authGuard] },
      { path: 'profile', component: Profile, canActivate: [authGuard] },
      { path: 'login', component: Login },
      { path: 'register', component: Register },
    ],
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'hero-settings', pathMatch: 'full' },
      { path: 'hero-settings', component: HeroSettings },
      { path: 'site-settings', component: SiteSettings },
      { path: 'products', component: ProductsList },
      { path: 'products/add', component: AddProduct },
      { path: 'products/edit/:id', component: AddProduct },
      { path: 'categories', component: CategoryList },
      { path: 'categories/add', component: AddCategory },
      { path: 'categories/edit/:id', component: AddCategory },
      { path: 'sub-categories', component: SubCategoryList },
      { path: 'sub-categories/add', component: AddSubCategory },
      { path: 'sub-categories/edit/:id', component: AddSubCategory },
      { path: 'orders', component: OrdersList },
      { path: 'users', component: UsersList },
      { path: 'faqs', component: FaqsList },
      { path: 'faqs/add', component: AddFaq },
      { path: 'faqs/edit/:id', component: AddFaq },
      { path: 'overviews', component: OverviewList },
      { path: 'report', component: Report },
    ],
  },
  { path: '**', component: NotFound },
];
