import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { NEWS_ARTICLES } from '../shared/news/news.data';

@Component({
    selector: 'landing-ressources',
    standalone: true,
    imports: [RouterLink, MatIconModule],
    templateUrl: './ressources.component.html',
})
export class LandingRessourcesComponent {
    readonly news = NEWS_ARTICLES.slice(0, 3);
    readonly resources = [
        { title: 'Documents réglementaires', text: 'Retrouvez les informations et documents utiles liés à nos fonds et à leur fonctionnement.', action: 'Consulter les documents' },
        { title: 'Questions fréquentes', text: 'Les réponses aux questions courantes sur l’épargne, les souscriptions, les rachats et la valorisation.', action: 'Voir les réponses' },
        { title: 'Bulletins et publications', text: 'Suivez les informations de CGF Gestion et les publications utiles aux épargnants.', action: 'Découvrir les publications' },
    ];
    readonly faqs = [
        { question: 'Comment ouvrir un compte ?', answer: 'Contactez CGF Gestion via le formulaire de contact. Un conseiller vous indiquera les pièces à fournir et les étapes de souscription.' },
        { question: 'Quel fonds choisir pour mon objectif ?', answer: 'Le choix dépend de votre horizon, de votre objectif et de votre profil de risque. Nos équipes peuvent vous orienter vers les fonds adaptés.' },
        { question: 'Comment suivre la valeur de mon placement ?', answer: 'Les valeurs liquidatives et les informations de chaque fonds sont disponibles dans la rubrique « Nos fonds ». Vous pouvez également contacter votre conseiller.' },
        { question: 'Est-il possible d’investir depuis l’étranger ?', answer: 'Oui. Les solutions Diaspora et Expat permettent d’investir dans la zone UEMOA depuis votre pays de résidence, sous réserve des conditions applicables.' },
    ];
}
