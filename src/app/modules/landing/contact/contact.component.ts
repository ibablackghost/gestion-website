import { Component, inject } from '@angular/core';
import { CountrySelection } from '../shared/country';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
    selector: 'landing-contact',
    standalone: true,
    imports: [MatIconModule, FormsModule, RouterLink],
    templateUrl: './contact.component.html',
})
export class LandingContactComponent {
    readonly email = 'cgfgestion@cgfgestion.com';
    readonly linkedIn = 'https://www.linkedin.com/company/cgf-gestion/';
    readonly facebook = 'https://www.facebook.com/cgfgestion';

    readonly country = inject(CountrySelection).current;
    private readonly locations = [
        {
            city: 'Dakar',
            country: 'Sénégal',
            step: '01',
            address:
                'Km 6, Avenue Cheikh Anta Diop, Stèle Mermoz, Immeuble El Hadji Serigne Bassirou Mbacké, BP 11 516',
            phones: [
                { label: '+221 33 864 97 97', href: 'tel:+221338649797' },
                { label: '+221 33 824 03 34', href: 'tel:+221338240334' },
            ],
            email: 'cgfgestion@cgfgestion.com',
        },
        {
            city: 'Abidjan',
            country: 'Côte d’Ivoire',
            step: '02',
            address:
                'Riviera Golf 4, boulevard Usher Assouan, Immeuble Brandon & Mcain',
            phones: [
                { label: '+225 07 02 26 63 21', href: 'tel:+2250702266321' },
            ],
            email: 'cgfgestion@cgfgestion.com',
        },
    ];

    readonly offices = this.country() === 'ci'
        ? [...this.locations].reverse() : this.locations;

    private readonly associationRequest =
        inject(ActivatedRoute).snapshot.queryParamMap.get('profil') === 'association';
    private readonly accountRequest =
        inject(ActivatedRoute).snapshot.queryParamMap.get('action') === 'ouvrir-compte';
    private readonly callbackSubject = 'Épargne collective — demande de rappel';
    readonly subjects = [
        this.callbackSubject,
        'Information sur un FCP',
        'Épargne particuliers',
        'Solutions institutionnelles',
        'Partenariat',
        'Autre demande',
    ];

    form = {
        name: '',
        email: '',
        subject: this.associationRequest
            ? this.callbackSubject
            : this.accountRequest
              ? 'Ouverture de compte — demande d’information'
              : '',
        message: this.associationRequest
            ? 'Je souhaite être rappelé au sujet de l’épargne collective.\nMon numéro de téléphone : '
            : this.accountRequest
              ? 'Je souhaite ouvrir un compte. Merci de me préciser les pièces et les étapes nécessaires.\nMon numéro de téléphone : '
            : '',
    };

    sent = false;

    submit(): void {
        const subject = encodeURIComponent(
            this.offices[0].city + ' — ' + (this.form.subject || 'Contact site CGF Gestion')
        );
        const body = encodeURIComponent(
            `Nom : ${this.form.name}\nEmail : ${this.form.email}\n\n${this.form.message}`
        );
        window.location.href = `mailto:${this.email}?subject=${subject}&body=${body}`;
        this.sent = true;
    }
}
