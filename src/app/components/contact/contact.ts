import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-contact',
  imports: [FormsModule,NgIf],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  data:any[]=[];
  tq:boolean=false;
  a1:string='';
  a2:string='';
  a3:string='';
  id:string='';
  newdata:any={};
  url:string='https://cad26fd9d63af1c6a2e4.free.beeceptor.com/api/contact/';
  constructor(public hc:HttpClient){
  }
  onSubmit(e:any,f:any){
    e.preventDefault();
    console.log(f);

  }
  send(){
    this.newdata={
      "name":this.a1,
      "email":this.a2,
      "message":this.a3
    };
    this.hc.post(this.url,this.newdata)
    .subscribe((res:any)=>{
      // this.clear(this.a1,this.a2,this.a3)
      this.tq=true;
    })
    this.clear(this.a1,this.a2,this.a3);
  }
  clear(a1:any,a2:any,a3:any)
  {
    this.a1='';
    this.a2='';
    this.a3='';
    
  }
}
