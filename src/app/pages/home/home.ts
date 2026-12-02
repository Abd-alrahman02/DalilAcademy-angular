import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  welcomeMessage = 'Welcome to Dalil Academy';

  titleLineOne = 'Learn Today,';
  titleLineTwo = 'Lead Tomorrow.';

  description =
    'Discover your potential through quality courses, expert instructors, and a learning experience designed for your success.';

  cardTitle = 'Your Learning Journey';

  cardDescription =
    'Build skills, explore new opportunities, and achieve your goals.';

  cardFooter = 'Start learning with confidence';

  showMessage() {
  this.welcomeMessage = 'You clicked the button!';
  
  }

  visitorName = '';
  
  clearName() {
  this.visitorName = '';
  }

}
