import { RouterModule, Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard';
import { NgModule } from '@angular/core';
import { Welcome } from './features/welcome/welcome';
import { AddExpense } from './features/expense/add-expense/add-expense';
import { MainLayout } from './auth/auth-layout/main-layout/main-layout';
import { AuthLayout } from './auth/auth-layout/auth-layout';
import { EditExpense } from './features/expense/edit-expense/edit-expense';

export const routes: Routes = [
    {
      path: '',
      component: AuthLayout, // NO NAVBAR
      children: [
        { path: '', component: Welcome },
        { path: 'login', component: Login },
        { path: 'register', component: Register }
      ]
    },
    {
      path: 'app',
      component: MainLayout, // WITH NAVBAR
      children: [
        { path: 'dashboard', component: Dashboard },
        { path: 'add-expense', component: AddExpense },
        { path: 'edit-expense/:id', component: AddExpense}
      ]
  }

];  