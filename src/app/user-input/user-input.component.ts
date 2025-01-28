import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentInput } from '../investment-input.model';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  initialInvestment = '0';
  annualInvestment ='0';
  expectedReturn= '5';
  duration = '10';

  constructor (public investmentService:InvestmentService){}


  onSubmit(){
    this.investmentService.calculateInvestmentResults({
      initialInvestment : +this.initialInvestment,
      duration: +this.duration,
      expectedReturn: +this.expectedReturn,
      annualInvestment: +this.annualInvestment
    });
    // this.calculate.emit({
    //   //use any of the parsing technique since input is in string have to convret into number 
    //   initialInvestment : Number.parseFloat(this.initialInvestment),
    //   duration: +this.duration,
    //   expectedReturn: +this.expectedReturn,
    //   annualInvestment: +this.annualInvestment
    // // });
    // this.initialInvestment = '0';
    // this.annualInvestment ='0';
    // this.expectedReturn= '5';
    // this.duration = '10';
  }
}
