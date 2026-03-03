import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ExpenseService } from '../../services/expense-service';
import { Observable, of } from 'rxjs';


interface Expense {
  id: number;
  title: string;
  amount: number;
  date: string;
  category: string;
  description: string
}
interface ChartData {
  name: string;
  value: number;
}

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit{

  expenses$!: Observable<Expense[]>;

    charts = [
    { name: 'Food', amount: 500 },
    { name: 'Rent', amount: 1200 },
    { name: 'Travel', amount: 300 },
    { name: 'Shopping', amount: 700 }
  ];
    getMaxAmount() {
    return Math.max(...this.charts.map(e => e.amount));
  }


    // expenses: Expense[] = [];
    constructor(private expenseService: ExpenseService, private router: Router) {
      this.expenses$ = of([]);
    }

    ngOnInit(): void {
        this.expenses$ = this.expenseService.getExpenses();
    }

// loadExpenses() {
//   this.expenseService.getExpenses().subscribe({
//     next: (res: Expense[]) => {
//       setTimeout(() => {
//         this.expenses = res;
//       });
//     },
//     error: (err) => console.error('Error fetching expenses', err)
//   });
// }

 deleteExpense(id: number) {
    this.expenseService.deleteExpense(id).subscribe({
      next: () => {
        // optionally refetch or update the Observable
        this.expenses$ = this.expenseService.getExpenses();
      },
      error: (err) => console.error('Error deleting expense', err)
    });
  }
  editExpense(id: number) {
    this.router.navigate(['/app/edit-expense', id]);
    
  }

}
