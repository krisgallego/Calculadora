import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

import { CalculatorComponent } from './components/calculator/calculator';
import { CalculatorButtonComponent } from './components/calculator-button/calculator-button';
import { CalculatorResultComponent } from './components/calculator-result/calculator-result';

@NgModule({
  declarations: [
    AppComponent,
    CalculatorComponent,
    CalculatorButtonComponent,
    CalculatorResultComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
