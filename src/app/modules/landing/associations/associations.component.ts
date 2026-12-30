import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'landing-associations',
    standalone: true,
    imports: [RouterLink, MatIconModule],
    templateUrl: './associations.component.html',
})
export class LandingAssociationsComponent {
    readonly benefits = [
        'Réunir les cotisations autour d’un objectif commun',
        'Donner un cadre clair et suivi à l’épargne collective',
        'Bénéficier d’un accompagnement adapté à votre communauté',
    ];
}
