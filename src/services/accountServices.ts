import type { Account } from '../types/account.js';
import type { Transaction } from '../types/transaction.js';
import fs from 'fs'


export const getAccounts = () => {
    const content = fs.readFileSync('src/data/accounts.json', 'utf8');
    const data = JSON.parse(content);
    return data;
}

export const createAccount = (
    holderName: string,
    bankName: string,
    balance: number
) => {
    const content = fs.readFileSync('src/data/accounts.json', 'utf8');
    const accounts: Account[] = JSON.parse(content);
    const newId = accounts.length === 0 ? 1 :
        Math.max(...accounts.map(account => account.id)) + 1;
    const newAcct = {
        id: newId,
        holderName,
        bankName,
        balance
    }

    accounts.push(newAcct);

    fs.writeFileSync('src/data/accounts.json', JSON.stringify(accounts, null, 2));

    return newAcct;
}

export const getAccountById = (id: number) => {
    const content = fs.readFileSync('src/data/accounts.json', 'utf8');
    const accounts: Account[] = JSON.parse(content);
    return accounts.find(account => account.id === id);

}

export const getBalance = (
    accountId: number
) => {
    const content = fs.readFileSync('src/data/accounts.json', 'utf8');
    const accounts: Account[] = JSON.parse(content);
    const account = accounts.find(account => account.id === accountId);
    if (!account) {
        throw new Error("Account does not exist");
    }

    return account.balance;

}

export const getTransactionHistory = (
    accountId?: number
) => {
    const content = fs.readFileSync('src/data/transactions.json', 'utf8');
    const transactions: Transaction[] = JSON.parse(content);

    if (accountId === undefined) {
        return transactions;
    }

    const data = transactions.filter(transaction => transaction.senderId === accountId ||
        transaction.receiverId === accountId)

    return data;
}




