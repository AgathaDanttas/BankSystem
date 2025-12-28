//1️⃣ domain/ — o coração do sistema

/* 📌 Aqui ficam apenas regras de negócio
Nada de console, nada de banco, nada de framework. */


/* 📂 domain/account/
Account.ts

classe base

regras genéricas

fluxo de saque e depósito

não sabe onde os dados são salvos

✔️ domínio puro */

/////////////////////////
/* PersonAccount.ts

regras específicas de pessoa física

limite diário

documento */

/////////////////////////
/* CompanyAccount.ts

regras específicas de empresa

crédito

bônus de depósito */
