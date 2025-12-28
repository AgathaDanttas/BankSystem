export type TransactionType = 'deposit' | 'withdraw';

export class Transaction {
    constructor(
        public readonly type:TransactionType,
        public readonly amount:number,
        public readonly date:Date = new Date()
    ){}
}