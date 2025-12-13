import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
  standalone: false,
})
export class MenuComponent implements OnInit {
  imageUrl = '';
  pokemonName = '';
  description = '';
 

  constructor() { }

  ngOnInit(): void {
    this.loadPokemon();
  }

  private loadPokemon(): void {
    const pokemonId = 25;
    this.description = 'Kon-tiki (también escrito Kon-Tiki, Kontiki o Kon Tiki) puede referirse a: Kon Tiksi Wiraqucha, un dios de las culturas andinas';
  }
}