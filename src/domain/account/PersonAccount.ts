import {Account} from "./Account"

export class PersonAccount extends Account {
    private document:string;
    private dailyLimit: number = 1500;

    constructor(name:string, accountNumber:number, document:string,){
        super(name,accountNumber);

        this.document = document;
    }

    protected getDocument ():string {
        return this.document;
    }

    protected canWithDraw  (amount: number):boolean {
        return (amount <= this.balance) && (amount <= this.dailyLimit);
    };
}