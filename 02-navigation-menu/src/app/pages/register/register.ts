import { Component, Inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
    constructor(private router: Router) {}                //constructor injection of Router service

    onRegister() {
    this.router.navigate(['/pages/register']);
    }

    onCancel() {
    this.router.navigate(['/pages/login']);
    }
}
