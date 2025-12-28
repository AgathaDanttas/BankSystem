import { Account } from "./Account";

export class CompanyAccount extends Account{
    private cnpj:string;
    private credit:number = 10000;

    constructor(name:string, accounNumber:number,cnpj:string){
        super(name,accounNumber);
        this.cnpj = cnpj;  
    }

    deposit(amount: number) {
        super.deposit(amount);

        this.balance += amount * 0.03;
    };

    protected canWithDraw(amount: number):boolean {
        super.canWithDraw(amount);
         return amount <= this.credit;
    }

    withdraw(amount: number): void {
        super.withdraw(amount);

        if(amount <= this.balance || amount <= this.credit){
            const rest = amount -  this.balance;

            this.credit -= rest;
        }
    }

    
    getLoan (loan:number) {
        if(!this.checkStatus) return;
        this.balance += loan;
    }
}