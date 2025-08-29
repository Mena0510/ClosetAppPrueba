import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; // <-- Importante
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { AddItemPage } from './add-item.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule, // <-- Importante
    IonicModule,
    RouterModule.forChild([{ path: '', component: AddItemPage }])
  ],
  declarations: [AddItemPage]
})
export class AddItemPageModule {}
