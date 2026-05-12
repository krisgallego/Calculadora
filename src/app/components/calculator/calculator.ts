import { Component } from '@angular/core';

@Component({
    selector: 'app-calculator',
    templateUrl: './calculator.html',
    styleUrl: './calculator.scss',
})
export class CalculatorComponent {

    num1 = 0;
    num2 = 0;

    resultado = 0;

    mensaje = '';

    sumar() {
        this.resultado = this.num1 + this.num2;
        this.mensaje = '';
    }

    restar() {
        this.resultado = this.num1 - this.num2;
        this.mensaje = '';
    }

    multiplicar() {
        this.resultado = this.num1 * this.num2;
        this.mensaje = '';
    }

    dividir() {

        if (this.num2 === 0) {
            this.mensaje = 'No se puede dividir por 0';
            return;
        }

        this.resultado = this.num1 / this.num2;
        this.mensaje = '';
    }
}