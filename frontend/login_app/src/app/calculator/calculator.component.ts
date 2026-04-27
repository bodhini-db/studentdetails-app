import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-calculator',
  imports: [CommonModule],
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.css']
})
export class CalculatorComponent {
  display = signal('0');
  expr = signal('');
  justCalc = false; // Flag to indicate if the last action was a calculation

  press(val: string) {
    if (this.justCalc) {
      if (['+', '-', '*', '/'].includes(val)) {
        this.expr.set(this.display() + val); // Start new expression with the result
        this.display.set(this.display() + val);
      } else {
        this.display.set(val); // Start new input
        this.expr.set(val);
      }
      this.justCalc = false;
      return;
    }
    const next = this.display() === '0' && !isNaN(Number(val))
      ? val
      : this.display() + val;
    this.display.set(next);
    this.expr.set(next);
  }

  clear() {
    this.display.set('0');
    this.expr.set('');
    this.justCalc = false;
  }

  backspace() {
    if (this.justCalc) { this.clear(); return; }
    const s = this.display().length > 1 ? this.display().slice(0, -1) : '0';
    this.display.set(s);
    this.expr.set(s);
  }

  toggleSign() {
    const v = parseFloat(this.display()) * -1;
    this.display.set(String(v));
    this.expr.set(String(v));
  }

  percent() {
    const v = parseFloat(this.display()) / 100;
    this.display.set(String(v));
    this.expr.set(String(v));
  }

  addDecimal() {
    if (!this.display().includes('.')) {
      this.press('.');
    }
  }

  calculate() {
    try {
      const result = Function('"use strict"; return (' + this.display() + ')')();
      const formatted = parseFloat(result.toFixed(10)).toString();
      this.expr.set(this.display() + ' =');
      this.display.set(formatted);
      this.justCalc = true;
    } catch {
      this.display.set('Error');
      this.expr.set('');
    }
  }
}