export interface Transaction {
    id: string;
    fundId: number;
    fundName: string;
    type: 'SUBSCRIPTION' | 'CANCELLATION';
    amount: number;
    date: Date;
}
