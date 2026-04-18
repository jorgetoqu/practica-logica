import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {

  result1 = signal('');
  result2 = signal('');

  // ==========================
  // EJERCICIO 1
  // ==========================
  handleFileExercise1(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const content = reader.result as string;
      this.result1.set(this.solveExercise1(content));
    };

    reader.readAsText(file);
  }

  solveExercise1(input: string): string {
    const lines = input.trim().split(/\r?\n/);

    const inst1 = lines[1]?.trim();
    const inst2 = lines[2]?.trim();
    const message = lines[3]?.trim();

    if (!inst1 || !inst2 || !message) return 'Archivo inválido';

    const clean = this.normalize(message);

    const res1 = clean.includes(inst1) ? 'SI' : 'NO';
    const res2 = clean.includes(inst2) ? 'SI' : 'NO';

    return `${res1}\n${res2}`;
  }

  normalize(msg: string): string {
    let result = msg[0];

    for (let i = 1; i < msg.length; i++) {
      if (msg[i] !== msg[i - 1]) {
        result += msg[i];
      }
    }

    return result;
  }

  // ==========================
  // EJERCICIO 2
  // ==========================
  handleFileExercise2(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const content = reader.result as string;
      this.result2.set(this.solveExercise2(content));
    };

    reader.readAsText(file);
  }

  solveExercise2(input: string): string {
    const lines = input.trim().split(/\r?\n/);

    const n = parseInt(lines[0]);
    if (isNaN(n)) return 'Archivo inválido';

    let acc1 = 0;
    let acc2 = 0;
    let maxLead = 0;
    let winner = 0;

    for (let i = 1; i <= n; i++) {
      const parts = lines[i]?.trim().split(/\s+/);
      if (!parts || parts.length < 2) continue;

      const j1 = Number(parts[0]);
      const j2 = Number(parts[1]);

      acc1 += j1;
      acc2 += j2;

      const diff = Math.abs(acc1 - acc2);

      if (diff > maxLead) {
        maxLead = diff;
        winner = acc1 > acc2 ? 1 : 2;
      }
    }

    return `${winner} ${maxLead}`;
  }

  clearExercise1(input: HTMLInputElement) {
    this.result1.set('');
    input.value = '';
  }

  clearExercise2(input: HTMLInputElement) {
    this.result2.set('');
    input.value = '';
  }
}

