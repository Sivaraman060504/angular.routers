import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  id!:string|null;
  constructor(private router:Router, private route:ActivatedRoute)
  {

  }
  
ngOnInit()
  {

        this.id =  this.route.snapshot.paramMap.get('id')
  }
  goToHome()
  {
    this.router.navigate(['/home']);
  }
    


}
