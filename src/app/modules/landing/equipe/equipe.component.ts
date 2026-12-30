import {
    AfterViewInit,
    Component,
    ElementRef,
    HostListener,
    OnDestroy,
    inject,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

type TeamFilter = 'all' | 'direction' | 'gestion' | 'operations' | 'commercial';

interface TeamMember {
    name: string;
    role: string;
    group: Exclude<TeamFilter, 'all'>;
    image: string;
    bio: string;
}

@Component({
    selector: 'landing-equipe',
    standalone: true,
    imports: [RouterLink, MatIconModule],
    templateUrl: './equipe.component.html',
    styleUrl: './equipe.component.css',
})
export class LandingEquipeComponent implements AfterViewInit, OnDestroy {
    private readonly host = inject(ElementRef<HTMLElement>);
    private observer?: IntersectionObserver;

    activeFilter: TeamFilter = 'all';
    selected: TeamMember | null = null;
    filterKey = 0;
    profileKey = 0;

    readonly filters: { id: TeamFilter; label: string }[] = [
        { id: 'all', label: 'Tous' },
        { id: 'direction', label: 'Direction' },
        { id: 'gestion', label: 'Gestion' },
        { id: 'operations', label: 'Opérations' },
        { id: 'commercial', label: 'Commercial' },
    ];

    readonly highlights = [
        { value: '9', label: 'Collaborateurs' },
        { value: '4', label: 'Pôles d’expertise' },
        { value: '20+', label: 'Années d’expérience cumulées' },
        { value: '2', label: 'Sites Dakar & Abidjan' },
    ];

    readonly poles: {
        id: TeamFilter;
        step: string;
        title: string;
        text: string;
    }[] = [
        {
            id: 'direction',
            step: '01',
            title: 'Direction',
            text: 'Pilotage stratégique et représentation institutionnelle.',
        },
        {
            id: 'gestion',
            step: '02',
            title: 'Gestion',
            text: 'Portefeuilles, fonds d’entreprise et décisions d’investissement.',
        },
        {
            id: 'operations',
            step: '03',
            title: 'Opérations',
            text: 'Contrôle, valorisation, middle office et comptabilité OPCVM.',
        },
        {
            id: 'commercial',
            step: '04',
            title: 'Commercial',
            text: 'Relation particuliers, entreprises et clientèle privée.',
        },
    ];

    readonly team: TeamMember[] = [
        {
            name: 'Ndeye Khady DIACK',
            role: 'Directrice Générale',
            group: 'direction',
            image: 'images/cgf/team/ndeye-khady-diack.png',
            bio: 'Entrée chez CGF en 1995 comme première salariée du groupe, avant même le lancement de la BRVM. Trader pionnière, puis Directrice exécutive des marchés de capitaux et Directrice générale adjointe de CGF Bourse. Nommée Directrice générale de CGF Gestion en août 2026, elle a notamment contribué au lancement du FCPCR Sonatel et au développement de l’épargne collective en zone UEMOA.',
        },
        {
            name: 'Mohamadou Malado DIALLO',
            role: 'Responsable Pôle Fonds Communs Entreprises – Gestionnaire Senior',
            group: 'gestion',
            image: 'images/cgf/team/malado-diallo.jpeg',
            bio: 'Plus de quinze ans d’expérience en finance, dont dix sur le marché des OPCVM. Expert de l’épargne retraite et salariale, il accompagne les entreprises avec des solutions de gouvernance et de performance.',
        },
        {
            name: 'Alioune Badara GUEYE',
            role: 'Gestionnaire de portefeuille',
            group: 'gestion',
            image: 'images/cgf/team/alioune-gueye.jpeg',
            bio: 'Gestionnaire de portefeuille au sein de CGF GESTION, titulaire d’un Master en Finance. Il contribue à la sélection et au suivi des investissements des fonds sous gestion.',
        },
        {
            name: 'Aita Sene NDIR',
            role: 'Contrôleur Interne',
            group: 'operations',
            image: 'images/cgf/team/aita-ndir.jpeg',
            bio: 'Spécialiste de l’audit et de la finance. Elle veille au respect des procédures, à la validation des valeurs liquidatives et au suivi des risques opérationnels.',
        },
        {
            name: 'Khadim Rassol HANE',
            role: 'Responsable de la valorisation',
            group: 'operations',
            image: 'images/cgf/team/khadim-hane.jpeg',
            bio: 'Plus de huit ans d’expérience en comptabilité et finance de marché. Il pilote la valorisation des Fonds Communs de Placement et le respect des normes AMF-UMOA.',
        },
        {
            name: 'Rabyatou BARRY',
            role: 'Responsable Middle Office',
            group: 'operations',
            image: 'images/cgf/team/rabyatou-barry.jpeg',
            bio: 'Issue de CACEIS et SGSS, elle assure le suivi des transactions, la comptabilité OPCVM et l’élaboration des états financiers selon les règles AMF-UMOA.',
        },
        {
            name: 'Souadata MAIGA',
            role: 'Comptable OPCVM',
            group: 'operations',
            image: 'images/cgf/team/souadata-maiga.jpeg',
            bio: 'Comptable OPCVM, elle contribue au traitement des opérations et à la fiabilité des reportings des fonds sous gestion.',
        },
        {
            name: 'Banka TOURE',
            role: 'Responsable Commerciale — Particuliers, Associations et Communautés',
            group: 'commercial',
            image: 'images/cgf/team/banka-toure.jpeg',
            bio: 'Elle développe la relation avec les particuliers, associations et communautés, et oriente les clients vers les solutions d’épargne adaptées.',
        },
        {
            name: 'Cynthia KONAN BEKOU',
            role: 'Responsable Commerciale — Entreprises et Clientèle Privée',
            group: 'commercial',
            image: 'images/cgf/team/cynthia-konan.jpeg',
            bio: 'Elle accompagne les entreprises et la clientèle privée sur les offres d’épargne salariale, retraite et gestion de portefeuille.',
        },
    ];

    get leader(): TeamMember {
        return this.team[0];
    }

    get members(): TeamMember[] {
        if (this.activeFilter === 'all') {
            return this.team.slice(1);
        }
        if (this.activeFilter === 'direction') {
            return [];
        }
        return this.team.filter((m) => m.group === this.activeFilter);
    }

    get showLeaderBanner(): boolean {
        return this.activeFilter === 'all' || this.activeFilter === 'direction';
    }

    ngAfterViewInit(): void {
        this.observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-inview');
                        this.observer?.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
        );

        this.host.nativeElement
            .querySelectorAll('.cgf-reveal')
            .forEach((el) => this.observer?.observe(el));
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
        document.body.classList.remove('cgf-modal-open');
    }

    @HostListener('document:keydown.escape')
    onEscape(): void {
        if (this.selected) {
            this.closeBio();
        }
    }

    @HostListener('document:keydown.arrowleft')
    onArrowLeft(): void {
        if (this.selected) {
            this.prevProfile();
        }
    }

    @HostListener('document:keydown.arrowright')
    onArrowRight(): void {
        if (this.selected) {
            this.nextProfile();
        }
    }

    setFilter(id: TeamFilter): void {
        if (this.activeFilter === id) {
            return;
        }
        this.activeFilter = id;
        this.filterKey += 1;
    }

    get browseList(): TeamMember[] {
        if (this.activeFilter === 'all') {
            return this.team;
        }
        if (this.activeFilter === 'direction') {
            return [this.leader];
        }
        return this.team.filter((m) => m.group === this.activeFilter);
    }

    get selectedIndex(): number {
        if (!this.selected) {
            return -1;
        }
        return this.browseList.findIndex((m) => m.name === this.selected!.name);
    }

    get canPrev(): boolean {
        return this.selectedIndex > 0;
    }

    get canNext(): boolean {
        return (
            this.selectedIndex >= 0 &&
            this.selectedIndex < this.browseList.length - 1
        );
    }

    openBio(member: TeamMember): void {
        this.selected = member;
        this.profileKey += 1;
        document.body.classList.add('cgf-modal-open');
    }

    closeBio(): void {
        this.selected = null;
        document.body.classList.remove('cgf-modal-open');
    }

    prevProfile(): void {
        if (!this.canPrev) {
            return;
        }
        this.selected = this.browseList[this.selectedIndex - 1];
        this.profileKey += 1;
    }

    nextProfile(): void {
        if (!this.canNext) {
            return;
        }
        this.selected = this.browseList[this.selectedIndex + 1];
        this.profileKey += 1;
    }

    groupLabel(group: TeamMember['group']): string {
        return this.filters.find((f) => f.id === group)?.label ?? group;
    }
}
