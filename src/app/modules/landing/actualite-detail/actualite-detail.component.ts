import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import {
    NEWS_CATEGORY_LABELS,
    NewsArticle,
    getNewsBySlug,
    getRelatedNews,
} from '../shared/news/news.data';

@Component({
    selector: 'landing-actualite-detail',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './actualite-detail.component.html',
})
export class LandingActualiteDetailComponent {
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);

    readonly article = toSignal(
        this.route.paramMap.pipe(
            map((params) => {
                const slug = params.get('slug') ?? '';
                const found = getNewsBySlug(slug);
                if (!found) {
                    void this.router.navigateByUrl('/actualites');
                    return null;
                }
                return found;
            })
        ),
        { initialValue: null as NewsArticle | null }
    );

    readonly related = toSignal(
        this.route.paramMap.pipe(
            map((params) => getRelatedNews(params.get('slug') ?? '', 3))
        ),
        { initialValue: [] as NewsArticle[] }
    );

    categoryLabel(category: NewsArticle['category']): string {
        return NEWS_CATEGORY_LABELS[category];
    }
}
