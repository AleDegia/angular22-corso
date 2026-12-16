import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-greeting',
  imports: [],
  templateUrl: './greeting.html',
  styleUrl: './greeting.css'
})

export class Greeting {
  greeting = 'Good morning';
  @Input() name = '';
  @Output() liked = new EventEmitter<void>();

  onLike() {
    console.log('like button clicked');
    this.liked.emit();
  }
}