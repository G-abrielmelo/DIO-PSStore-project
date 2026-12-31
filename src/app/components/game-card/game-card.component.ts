import { Component, Input } from '@angular/core';

@Component({selector:'app-game-card',standalone:true,template:`<article class="card"><span>{{ game.label }}</span><h2>{{ game.title }}</h2><strong>{{ game.price }}</strong><button>Comprar</button></article>`,styles:[`.card{border:1px solid #ddd;border-radius:12px;padding:16px}`]})
export class GameCardComponent { @Input({required:true}) game!: {title:string;price:string;label:string}; }
