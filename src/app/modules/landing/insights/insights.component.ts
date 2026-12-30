import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
    NEWS_ARTICLES,
    NEWS_CATEGORY_LABELS,
    NewsArticle,
    NewsCategory,
} from '../shared/news/news.data';

type NewsFilter = 'all' | NewsCategory;

@Component({
    selector: 'landing-insights',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './insights.component.html',
})
export class LandingInsightsComponent {
    activeFilter: NewsFilter = 'all';

    readonly filters: { id: NewsFilter; label: string }[] = [
        { id: 'all', label: NEWS_CATEGORY_LABELS.all },
        { id: 'evenements', label: NEWS_CATEGORY_LABELS.evenements },
        { id: 'webinaires', label: NEWS_CATEGORY_LABELS.webinaires },
        { id: 'marche', label: NEWS_CATEGORY_LABELS.marche },
    ];

    readonly news = NEWS_ARTICLES;

    get featured(): NewsArticle | null {
        return this.filtered[0] ?? null;
    }

    get rail(): NewsArticle[] {
        return this.filtered.slice(1, 3);
    }

    get more(): NewsArticle[] {
        return this.filtered.slice(3);
    }

    get filtered(): NewsArticle[] {
        if (this.activeFilter === 'all') {
            return this.news;
        }
        return this.news.filter((n) => n.category === this.activeFilter);
    }

    setFilter(id: NewsFilter): void {
        this.activeFilter = id;
    }

    categoryLabel(category: NewsCategory): string {
        return NEWS_CATEGORY_LABELS[category];
    }
}
