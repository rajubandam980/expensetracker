import { ChangeDetectorRef, Component } from '@angular/core';
import { ExpenseService } from '../../../services/expense-service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.scss',
})
export class AddExpense {

  isEditMode = false;
  expenseId!: number;

  description: string = '';
  amount: number | null = null;
  date: string = '';
  userId: number = 1; // you can get from logged-in user
  categoryId: number | null = null;
  categories: any[] = [
    { id: 1, name: 'Food' },
    { id: 2, name: 'Rent' },
    { id: 3, name: 'Travel' },
    { id: 4, name: 'Shopping' },
    { id: 5, name: 'Bills' },
    { id: 6, name: 'Other' }
  ];

  constructor(private expenseService: ExpenseService, private router: Router,
    private route: ActivatedRoute,  private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {
      this.expenseId = this.route.snapshot.params['id'];

  if (this.expenseId) {
    this.isEditMode = true;
    this.loadExpense();
  }
  }

  onAddExpense() {
    const expenseData = {
      description: this.description,
      amount: this.amount,
      date: this.date,
      user: { id: this.userId },
      category: { id: this.categoryId }
    };

    this.expenseService.addExpense(expenseData).subscribe({
      next: (res) => {
        console.log('Expense added:', res);
        this.router.navigate(['/app/dashboard']);
      },
      error: (err) => {
        console.error('Error adding expense:', err);
      }
    });
  }

loadExpense() {
  this.expenseService.getExpenseById(this.expenseId).subscribe(res => {
    setTimeout(() => {
      this.amount = res.amount;
      this.description = res.description;
      this.date = res.date;
      this.categoryId = res.category.id;
    });
  });
}
updateExpense() {
  const payload = {
    amount: this.amount,
    description: this.description,
    date: this.date,
    user: { id: 1 },
    category: { id: this.categoryId }
  };

  this.expenseService.updateExpense(this.expenseId, payload)
    .subscribe(() => {
      alert('Expense updated successfully');
      this.router.navigate(['/app/dashboard']); // ✅ important
    });
}
onSubmit() {
  if (this.isEditMode) {
    this.updateExpense();
  } else {
    this.onAddExpense();
  }
}



}
