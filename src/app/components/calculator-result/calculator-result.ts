import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-calculator-result',
    templateUrl: './calculator-result.html',
    styleUrl: './calculator-result.scss',
})
export class CalculatorResultComponent {
    @Input() result = 0;
}