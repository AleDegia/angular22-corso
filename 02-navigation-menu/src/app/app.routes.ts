import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contacts } from './pages/contacts/contacts';
import { Products } from './pages/products/products';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { PageNotFound } from './pages/page-not-found/page-not-found';

export const routes: Routes = [
  {
    path: '',
    component: Login
  },
  {
    path: 'pages/register',
    component: Register
  },
  {
    path: 'pages/home',
    component: Home
  },
  {
    path: 'pages/about',
    component: About
  },
  {
    path: 'pages/contact',
    component: Contacts
  },
  {
    path: 'pages/products',
    component: Products
  },
  {
  path: '**',
  component: PageNotFound
}
];
