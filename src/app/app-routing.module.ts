import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'diario',
    loadChildren: () => import('./diario/diario.module').then( m => m.DiarioPageModule)
  },
  {
    path: '',
    redirectTo: 'diario',
    pathMatch: 'full'
  },
  {
    path: 'diario',
    loadChildren: () => import('./diario/diario.module').then( m => m.DiarioPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
