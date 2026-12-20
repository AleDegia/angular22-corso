import { Component } from '@angular/core';
import { UserCard } from './user-card/user-card';

@Component({
  imports: [UserCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  name = 'Brusco';
  likeCount = 0;
  user1 = { name: 'Mario Rossi', role: 'Frontend Developer', bio: 'Ama Angular.' };
  user2 = { name: 'Giulia Bianchi', role: 'Designer', bio: 'Ama i colori.' };
  message = '';
  typed='';

  onLikePadre() {
    this.likeCount++;
  }

  onFollowed(name: string) {
    this.message = 'You are now following ' + name;
  }

  onInput(event: Event) {
    const campo = event.target as HTMLInputElement;
    this.typed = campo.value;
  }

  onClear()
  {
    this.typed = '';
  }

  onFill() {
    this.typed = 'Sarah';
  }
}
