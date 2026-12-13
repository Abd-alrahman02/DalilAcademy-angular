import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EnglishOnly } from '../../directives/english-only';
import { PhoneOnly } from '../../directives/phone-only';  

@Component({
  imports: [FormsModule, EnglishOnly, PhoneOnly],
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
  visitorEmail = '';
  visitorUsername = '';
  phoneNumber = '';
  coursePrice = 0;
  discountPercentage = 15;

  showInformation = false;

  clearName() {
    this.visitorName = '';
    this.visitorEmail = '';
    this.visitorUsername = '';
    this.coursePrice = 0;
    this.phoneNumber = '';
  }

  toggleInformation() {
    this.showInformation = !this.showInformation;
  }

  get discountedPrice(): string {
    return (this.coursePrice - (this.coursePrice * this.discountPercentage) / 100).toFixed(2);
  }



}
