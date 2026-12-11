import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'seite1',
    pathMatch: 'full'
  },
  {
    path: 'folder/:folder',
    loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule)
  },
  {
    path: 'seite1',
    loadChildren: () => import('./seite1/seite1.module').then( m => m.Seite1PageModule)
  },
  {
    path: 'seite2',
    loadChildren: () => import('./seite2/seite2.module').then( m => m.Seite2PageModule)
  },
  {
    path: 'seite3',
    loadChildren: () => import('./seite3/seite3.module').then( m => m.Seite3PageModule)
  },
  {
    path: 'seite4',
    loadChildren: () => import('./seite4/seite4.module').then( m => m.Seite4PageModule)
  },
  {
    path: 'seite5',
    loadChildren: () => import('./seite5/seite5.module').then( m => m.Seite5PageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, bindToComponentInputs: true })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
