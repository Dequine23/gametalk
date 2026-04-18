import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet } from '@angular/router';
import { HomeComponent } from './app/home/home.component';
import { DiscussionComponent } from './app/discussion/discussion.component';
import { NavComponent } from './app/nav/nav.component';
import { GameNewsComponent } from './app/game-news/game-news.component';
import { GameReviewsComponent } from './app/game-reviews/game-reviews.component';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app/app.routes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavComponent],
  template: `
    <app-nav></app-nav>
    <router-outlet></router-outlet>
  `
})
export class App {
  name = 'GameTalk';
}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient() 
  ]
});