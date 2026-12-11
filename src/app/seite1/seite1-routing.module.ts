import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Seite1Page } from './seite1.page';

const routes: Routes = [
  {
    path: '',
    component: Seite1Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Seite1PageRoutingModule {}
