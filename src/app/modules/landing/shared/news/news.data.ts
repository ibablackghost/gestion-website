export type NewsCategory = 'evenements' | 'webinaires' | 'marche';

export interface NewsArticle {
    slug: string;
    date: string;
    title: string;
    excerpt: string;
    image: string;
    category: NewsCategory;
    body: string[];
    source?: string;
}

export const NEWS_CATEGORY_LABELS: Record<NewsCategory | 'all', string> = {
    all: 'À la une',
    evenements: 'Événements',
    webinaires: 'Webinaires',
    marche: 'Marché',
};

export const NEWS_ARTICLES: NewsArticle[] = [
    {
        slug: 'rencontres-marche-titres-publics-6e-edition',
        date: '12 mars 2024',
        title: 'La 6e édition des Rencontres du Marché des Titres Publics atteint de nouveaux sommets',
        excerpt:
            'Participation distinguée de CGF GESTION, incarnée par Monsieur Kalidou Diallo, sur le développement du marché obligataire en zone UEMOA.',
        image: 'images/cgf/news-cotonou.jpeg',
        category: 'evenements',
        source: 'CADRECO',
        body: [
            'Sous la houlette du secrétaire général du ministère des Finances du Bénin, Alban Bessan, représentant le ministre d’État en charge de l’Économie et des Finances, Romuald Wadagni, la sixième édition des Rencontres du Marché des Titres Publics (REMTP) s’est ouverte le 23 janvier 2024 à Cotonou, au Bénin.',
            'Depuis plusieurs années, les Rencontres du Marché des Titres Publics constituent pour les acteurs de l’écosystème financier de l’Union Monétaire Ouest Africaine un moment privilégié d’échange autour du développement de ce marché. Pour une première fois au Bénin, environ 150 acteurs se sont rassemblés à Cotonou autour du thème : « Développement du marché obligataire en zone UEMOA : quels axes de réformes ? ».',
            'Cette rencontre, qui intervient après dix ans d’existence d’UMOA-Titres, a permis de dresser l’état des lieux du marché et d’échanger sur les actions indispensables à son développement. En dix ans, les volumes émis annuellement sont passés de 2 272 milliards de francs CFA en 2013 à 7 194 milliards en 2023.',
            'Des panels ont abordé la diversification des produits (obligations durables, sociales et islamiques), la dynamisation du marché secondaire et la fiscalité sur les valeurs mobilières. Des master class ont également été organisées sur la courbe de taux émetteur et les produits à taux flottants.',
            'CGF GESTION y était représentée, incarnée notamment par Monsieur Kalidou Diallo, affirmant ainsi son engagement aux côtés des acteurs du marché des titres publics en zone UEMOA.',
        ],
    },
    {
        slug: 'forum-patrimoine-investissement-1re-edition',
        date: '7 mars 2024',
        title: '1ʳᵉ édition du Forum du Patrimoine et de l’Investissement',
        excerpt:
            'Revivez les moments marquants organisés par CGF Bourse, CGF GESTION et l’AGENCE DIMENSIONS.',
        image: 'images/cgf/news-forum.jpeg',
        category: 'evenements',
        body: [
            'La 1ʳᵉ édition du Forum du Patrimoine et de l’Investissement, organisée par CGF Bourse, CGF GESTION et l’AGENCE DIMENSIONS, a réuni de nombreux experts, personnalités et acteurs du marché financier régional de l’UEMOA.',
            'La présence du Premier Ministre du Sénégal, M. Amadou Ba, a témoigné de l’importance de cet événement dans l’écosystème financier du Sénégal et de l’UEMOA.',
            'Le forum a abordé des thèmes essentiels : financement des entreprises, gestion collective, exploitation du pétrole et du gaz, ainsi que transmission des entreprises familiales.',
            'Les participants ont salué la qualité des échanges. Les espaces BtoB et de networking ont permis aux partenaires de promouvoir efficacement leurs services.',
        ],
    },
    {
        slug: 'webinaire-epargne-ethique-halal',
        date: '16 février 2024',
        title: 'Concilier rentabilité de l’épargne et placement éthique Halal',
        excerpt:
            'Webinaire dédié aux épargnants souhaitant investir selon les règles de la finance islamique.',
        image: 'images/cgf/news-webinaire.jpeg',
        category: 'webinaires',
        body: [
            'Vous souhaitez concilier la rentabilité de votre épargne avec un placement éthique et Halal ? CGF GESTION a organisé un webinaire dédié aux placements gérés selon les règles de la finance islamique.',
            'Au programme : qu’est-ce qu’un placement éthique géré selon les règles de la finance islamique ? Comment les investissements sont-ils sélectionnés ? Quelles performances attendre de ces placements ?',
            'La session s’est tenue le 18 janvier 2024, de 10h à 12h, en ligne, permettant aux participants de poser leurs questions aux équipes de CGF GESTION.',
            'Pour aller plus loin, découvrez également nos fonds conformes à la finance islamique, dont le FCP Salam CI.',
        ],
    },
    {
        slug: 'fcp-al-baraka-devenu-salam-ci',
        date: '21 février 2024',
        title: 'Votre FCP Al Baraka devenu Salam CI',
        excerpt:
            'Le FCP Salam CI succède à Al Baraka pour les épargnants en quête d’un placement éthique.',
        image: 'images/cgf/news-baraka.png',
        category: 'marche',
        body: [
            'Le FCP Salam CI est agréé par l’Autorité des Marchés Financiers de l’Union Monétaire Ouest Africaine (AMF-UMOA) sous le numéro FCP /2016-06.',
            'Ce fonds commun de placement est un panier de titres composé d’actions et de sukuks rigoureusement sélectionnés selon les règles de la finance islamique.',
            'Il succède au FCP Al Baraka pour accompagner les épargnants souhaitant concilier performance et principes éthiques Halal.',
            'Pour en savoir plus sur la gamme et les modalités de souscription, contactez nos équipes ou consultez la page Nos FCP.',
        ],
    },
];

export function getNewsBySlug(slug: string): NewsArticle | undefined {
    return NEWS_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedNews(
    slug: string,
    limit = 3
): NewsArticle[] {
    const current = getNewsBySlug(slug);
    const others = NEWS_ARTICLES.filter((a) => a.slug !== slug);
    if (!current) {
        return others.slice(0, limit);
    }
    const same = others.filter((a) => a.category === current.category);
    const rest = others.filter((a) => a.category !== current.category);
    return [...same, ...rest].slice(0, limit);
}
