import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
    selector: 'app-calculator-button',
    templateUrl: './calculator-button.html',
    styleUrl: './calculator-button.scss',
})
export class CalculatorButtonComponent {
    @Input() text = '';
    @Output() buttonClicked = new EventEmitter<void>();

    onClick() {
        this.buttonClicked.emit();
    }
}