import { Transaction } from "./Transaction";

export abstract class Account {
    private name: string;
    private accountNumber: number;
    protected balance: number = 0;
    protected status: boolean = true;
    
    protected statement:Transaction[] = [];

    constructor(name: string, accountNumber: number) {
        this.name = name;
        this.accountNumber = accountNumber;
    }

    getName ():string {
        return this.name;
    }

    getBalance():number {
        return this.balance;
    }

    deposit (amount: number):void {
        if (!this.checkAmount(amount)) return;
        if (!this.checkStatus()) return; 

         this.balance += amount;
    }

    withdraw(amount: number) {
        if (!this.checkAmount(amount)) return;
        if (!this.checkStatus()) return;
        if (!this.canWithDraw(amount)) return;


        this.balance -= amount;
    }

   protected checkAmount (amount: number):boolean {
        return amount > 0;
    }

   protected checkStatus (): boolean{
        return this.status;
    }
    //quantia menor ou igual a saldo? return falso ou verdadeiro
    protected canWithDraw (amount: number): boolean {
        return amount <= this.balance;
    }

    protected disableAccount () {
        this.status = false;
    }
    protected activeAccount ()  {
        this.status = true;
    }

    protected getStatement () {
       return this.statement;
    }
}