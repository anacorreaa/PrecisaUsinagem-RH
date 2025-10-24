// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { FuncionariosComponent } from '../funcionários/funcionarios.component';
import { DirecaoComponent } from './direção/direcao.component';
import { AppComponent } from './app.component';


const routes: Routes = [
  { path: '', redirectTo: '/funcionarios', pathMatch: 'full' },
  { path: 'funcionarios', component: FuncionariosComponent },
  { path: 'direcao', component: DirecaoComponent },
];

@NgModule({
  declarations: [
  AppComponent,
   FuncionariosComponent,
   DirecaoComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
