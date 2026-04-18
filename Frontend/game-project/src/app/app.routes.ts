import { Routes } from '@angular/router';
import { GameSearchComponent } from './game-search/game-search.component';
import { GameReviewsComponent } from './game-reviews/game-reviews.component';
import { GameNewsComponent } from './game-news/game-news.component';
import { DiscussionComponent } from './discussion/discussion.component';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
  { path: '', redirectTo: '/games', pathMatch: 'full' },
  { path: 'games', component: GameReviewsComponent },
  { path: 'games/:id', component: GameReviewsComponent },
  { path: 'discussion/:id', component: DiscussionComponent },
  { path: 'news', component: GameNewsComponent },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: 'games' }
];