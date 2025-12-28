import {PersonAccount} from './src/domain/account/PersonAccount';
import {CompanyAccount} from './src/domain/account/CompanyAccount';

const personAccount: PersonAccount = new PersonAccount("Agatha",56928,"56568"); 

const companyAccount: CompanyAccount = new CompanyAccount("Refakt", 81906020,"102030");

companyAccount.deposit(100);
companyAccount.withdraw(20);

