import { Component } from '@angular/core';
import { user } from './app-interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

 name: string = "Hamed";
 isEnabled: boolean = false;
 isCorrect: boolean = true;

 public onInputChanged(e: Event){
  console.log(e); 
  this.name = (<HTMLInputElement>e.target).value;
 }

  users: string[] = ["Hamed" , "Saber" , "Rasuol" , "Maryam" , "Hadi"]

  usersObj: any = [

  {
    id: 1,
    name: "Hamed"
  },

  {
    id: 2,
    name: "ُSaber"
  },

  {
    id: 3,
    name: "Rasuol"
  },

  {
    id: 4,
    name: "Maryam"
  },

  {
    id: 5,
    name: "Hadi"
  },

  ];


  public addNewUser() {
    this.usersObj = [

      {
        id: 1,
        name: "Hamed"
      },
    
      {
        id: 2,
        name: "ُSaber"
      },
    
      {
        id: 3,
        name: "Rasuol"
      },
    
      {
        id: 4,
        name: "Maryam"
      },
    
      {
        id: 5,
        name: "Hadi"
      },

      {
        id: 6,
        name: "Kiz"
      },

      {
        id: 7,
        name: "Masoud"
      },
    ];
  }

  public trackByFunc(index: number, el: any){
    return el.id;
  }

  switchProperty: string = "d";


  ratings: number[] = [3.5, 4, 1.5, 2, 4.5];

  users2: user[] = [
    {
      email: 'hjalilimajdi@gmail.com',
      password: '12345',
      address: 'tbz'
    },

    {
      email: 'a@agmail.com',
      password: '741258',
      address: 'teharan'
    },

    {
      email: 'b@gmail.com',
      password: '987456',
      address: 'esfehan'
    }

  ];

}
