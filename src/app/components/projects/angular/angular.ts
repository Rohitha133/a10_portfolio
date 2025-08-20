import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-angular',
  imports: [RouterLink],
  templateUrl: './angular.html',
  styleUrl: './angular.css'
})
export class Angular {
  proj:any[]=[
    {
      name:"Characters Display",
      url:"https://a3switchchars.netlify.app/",
      src:"pink.png"
    },
    {
      name:"E-Commerce",
      url:"https://a4-ecommerce.netlify.app/",
      src:"ecom.png"
    },
    {
      name:"To-Do List",
      url:"https://a6-todo.netlify.app/",
      src:"todo.png"
    },
     {
      name:"Pokemon API",
      url:"https://a8pokemonapi.netlify.app/",
      src:"pokemon.png"
    },
  ]
}
