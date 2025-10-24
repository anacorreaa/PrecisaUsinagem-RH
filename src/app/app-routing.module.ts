import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DirecaoComponent } from './direção/direcao.component'; 
import { FuncionariosComponent } from '../funcionários/funcionarios.component';

const routes: Routes = [
  { path: '', redirectTo: '/funcionarios', pathMatch: 'full' },
  { path: 'direcao', component: DirecaoComponent },
  { path: 'funcionarios', component: FuncionariosComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
