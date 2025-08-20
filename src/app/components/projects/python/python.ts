import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-python',
  imports: [RouterLink],
  templateUrl: './python.html',
  styleUrl: './python.css'
})
export class Python {
proj:any[]=[
  {
  name:"ATM Console Based",
  src:"atm.jpg",
  url:"https://github.com/Rohitha133/ATM_Console_Project"
  },
  {
  name:"OTP Generation",
  src:"otp.png",
  url:"https://github.com/Rohitha133/OTP_generation_Python"
  },
  {
  name:"Tkinter based GUI",
  src:"acu.png",
  url:"https://github.com/Rohitha133/tkinter_project"
  },
  {
  name:"Basic calculator GUI",
  src:"calc.png",
  url:"https://github.com/Rohitha133/calculator_gui_python"
  },
]

}
