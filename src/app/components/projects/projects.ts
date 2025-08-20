import { Component } from '@angular/core';
// import { Angular } from './angular/angular';
import { RouterLink, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-projects',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  proj:any[]=[
    {
      name:"Characters display",
      url:"https://a3switchchars.netlify.app/",
      src:"https://upload.wikimedia.org/wikipedia/en/thumb/9/96/Pink_Panther.png/250px-Pink_Panther.png"
    },
    {
      name:"",
      url:""
    },
    {
      name:"",
      url:""
    },
    {
      name:"",
      url:""
    },
    {
      name:"",
      url:""
    },
    {
      name:"",
      url:""
    },
  ]
}
