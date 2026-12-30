import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'landing-simulation',
    standalone: true,
    imports: [FormsModule, RouterLink, DecimalPipe],
    templateUrl: './simulation.component.html',
})
export class LandingSimulationComponent {
    country = 'Sénégal';
    objective = 'Préparer ma retraite';
    initialAmount = 1000000;
    monthlyAmount = 50000;
    duration = 5;
    profile = 'Équilibré';
    readonly rates = { Prudent: 0.03, Équilibré: 0.055, Dynamique: 0.075 };
    get rate(): number { return this.rates[this.profile as keyof typeof this.rates]; }
    get invested(): number { return this.initialAmount + this.monthlyAmount * this.duration * 12; }
    get result(): number {
        const monthlyRate = this.rate / 12;
        const months = this.duration * 12;
        return this.initialAmount * Math.pow(1 + this.rate, this.duration) +
            this.monthlyAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    }
    get gain(): number { return this.result - this.invested; }
}
