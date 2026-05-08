import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
    //Atributos
    resultado = 0;
    number1 = 5;
    number2 = 3;

    //Metodos
    Sumar() {
        this.resultado = this.number1 + this.number2;
    }

    Restar() {
        this.resultado = this.number1 - this.number2;
    }

    Multiplicar() {
        this.resultado = this.number1 * this.number2;
    }

    Division() {
        if(this.number2 != 0) {
            this.resultado = this.number1 / this.number2;
        }
        else
        {
            alert("No se puede dividir entre 0");
            this.resultado = 0;
        }
    }
}
