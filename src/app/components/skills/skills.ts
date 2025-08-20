import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
arr:any=[
  {
    src:"python.png",
    name:"Python"
  },
  {
    src:"html.png",
    name:"HTML"
  },
  {
    src:"css.png",
    name:"CSS"
  },
  {
    src:"js.png",
    name:"JS"
  },
  {
    src:"ang.jpg",
    name:"Angular"
  },
  {
    src:"mongodb.png",
    name:"Mongo DB"
  },
  {
    src:"linux.png",
    name:"Linux OS"
  },
]
}
