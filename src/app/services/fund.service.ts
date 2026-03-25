import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { Fund } from '../models/fund.model';
import { Transaction } from '../models/transaction.model';

@Injectable({
    providedIn: 'root'
})
export class FundService {
    private initialBalance = 500000;
    private availableFunds: Fund[] = [
        { id: 1, name: 'BTG Pactual Recaudadora', minimumAmount: 75000, category: 'FPV' },
        { id: 2, name: 'BTG Pactual Ecopetrol', minimumAmount: 125000, category: 'FPV' },
        { id: 3, name: 'Deuda Privada', minimumAmount: 50000, category: 'FIC' },
        { id: 4, name: 'Fondo de Acciones', minimumAmount: 250000, category: 'FIC' },
        { id: 5, name: 'BTG Pactual Dinámica', minimumAmount: 100000, category: 'FPV' }
    ];

    private balanceSubject = new BehaviorSubject<number>(this.initialBalance);
    private fundsSubject = new BehaviorSubject<Fund[]>(this.availableFunds.map(f => ({ ...f, subscribed: false })));
    private transactionsSubject = new BehaviorSubject<Transaction[]>([]);

    public balance$ = this.balanceSubject.asObservable();
    public funds$ = this.fundsSubject.asObservable();
    public transactions$ = this.transactionsSubject.asObservable();

    constructor() { }

    /**
     * Subscribes the user to a specific fund, deducting the minimum amount and recording the transaction.
     */
    subscribeToFund(fundId: number, notificationType: 'Email' | 'SMS'): Observable<void> {
        const currentFunds = this.fundsSubject.value;
        const fund = currentFunds.find(f => f.id === fundId);
        const currentBalance = this.balanceSubject.value;

        if (!fund) return throwError(() => new Error('Fund not found'));
        if (fund.subscribed) return throwError(() => new Error('You are already subscribed to this fund'));
        if (currentBalance < fund.minimumAmount) {
            return throwError(() => new Error(`Insufficient balance to join the ${fund.name} fund.`));
        }

        const newBalance = currentBalance - fund.minimumAmount;
        const updatedFunds = currentFunds.map(f => f.id === fundId ? { ...f, subscribed: true } : f);

        const newTransaction: Transaction = {
            id: Math.random().toString(36).substring(2, 9),
            fundId: fund.id,
            fundName: fund.name,
            type: 'SUBSCRIPTION',
            amount: fund.minimumAmount,
            date: new Date()
        };

        this.balanceSubject.next(newBalance);
        this.fundsSubject.next(updatedFunds);
        this.transactionsSubject.next([newTransaction, ...this.transactionsSubject.value]);

        return of(undefined);
    }

    /**
     * Unsubscribes the user from a fund, returning the investment to their balance and recording a cancellation.
     */
    unsubscribeFromFund(fundId: number): Observable<void> {
        const currentFunds = this.fundsSubject.value;
        const fund = currentFunds.find(f => f.id === fundId);
        if (!fund || !fund.subscribed) return throwError(() => new Error('You are not subscribed to this fund'));

        const newBalance = this.balanceSubject.value + fund.minimumAmount;
        const updatedFunds = currentFunds.map(f => f.id === fundId ? { ...f, subscribed: false } : f);

        const newTransaction: Transaction = {
            id: Math.random().toString(36).substring(2, 9),
            fundId: fund.id,
            fundName: fund.name,
            type: 'CANCELLATION',
            amount: fund.minimumAmount,
            date: new Date()
        };

        this.balanceSubject.next(newBalance);
        this.fundsSubject.next(updatedFunds);
        this.transactionsSubject.next([newTransaction, ...this.transactionsSubject.value]);

        return of(undefined);
    }
}
