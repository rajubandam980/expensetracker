import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {

    private baseUrl = 'http://localhost:8080/api/expenses';

      constructor(private http: HttpClient) {}

    private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // get JWT
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }


      getExpenses(): Observable<any> {
        return this.http.get(this.baseUrl, { headers: this.getAuthHeaders() });
  
      }
      addExpense(expense: any){
        return this.http.post(this.baseUrl, expense, { headers: this.getAuthHeaders() });
      }

      deleteExpense(id: number){
        return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getAuthHeaders() });
      }

      getExpenseById(id: number) {
         return this.http.get<any>(`${this.baseUrl}/${id}`, { headers: this.getAuthHeaders() });
    }
       updateExpense(id: number, data: any) {
       return this.http.put(`${this.baseUrl}/${id}`, data, { headers: this.getAuthHeaders() });
    }
      
  
}
