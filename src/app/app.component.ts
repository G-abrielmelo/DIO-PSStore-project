import { Component } from '@angular/core';
import { GameCardComponent } from './components/game-card/game-card.component';

@Component({selector:'app-root',standalone:true,imports:[GameCardComponent],template:`<main class="store"><h1>PS Store</h1><section class="grid">@for (game of games; track game.title) {<app-game-card [game]="game" />}</section></main>`,styles:[`.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px}`]})
export class AppComponent { games=[{title:'Astro Bot',price:'R$ 299,90',label:'Novo'},{title:'God of War Ragnarök',price:'R$ 349,90',label:'Oferta'},{title:'Spider-Man 2',price:'R$ 349,90',label:'Destaque'}]; }
