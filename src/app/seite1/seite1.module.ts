import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { Seite1PageRoutingModule } from './seite1-routing.module';

import { Seite1Page } from './seite1.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Seite1PageRoutingModule
  ],
  declarations: [Seite1Page]
})
export class Seite1PageModule {}
