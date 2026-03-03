import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import { ExpenseService } from '../../../services/expense-service';

@Component({
  selector: 'app-edit-expense',
  imports: [],
  templateUrl: './edit-expense.html',
  styleUrl: './edit-expense.scss',
})
export class EditExpense implements OnInit  {
  title = '';
  amount!: number;
  date = '';
  category = '';
  description = '';
  categoryId!: number;

  isEditMode = false;
  expenseId!: number;

  constructor(private route:ActivatedRoute, private expenseService: ExpenseService){}

  ngOnInit(): void {
    this.expenseId = this.route.snapshot.params['id'];

    if(this.expenseId) {
      this.isEditMode = true;
      this.loadExpense();
    
    }
  }

  loadExpense(){
    this.expenseService.getExpenseById(this.expenseId).subscribe({
      next:((res: any) =>{
        this.amount = res.amount;
        this.title = res.title;
        this.category = res.category;
        this.date = res.date;
        this.description = res.description;
        
      })

  })

  }
  updateExpense() {
  const payload = {
    amount: this.amount,
    description: this.description,
    date: this.date,
    user: { id: 1 },
    category: { id: this.categoryId }
  };
  this.expenseService.updateExpense(this.expenseId, payload).subscribe(()=>
    {
      alert('Expense updated successfully!');
  });
}
}
