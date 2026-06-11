import type { Account } from '../types/account.js';
import type { Transaction } from '../types/transaction.js';
import fs from 'fs'

export const depositFunds = (
    accountId: number,
    amount: number
) => {
    if (amount <= 0) {
        throw new Error("Deposit amount must be greater than 0");
    }
    const content = fs.readFileSync('src/data/accounts.json', 'utf8');
    const accounts: Account[] = JSON.parse(content);
    const index = accounts.findIndex(account => account.id === accountId);
    if (index === -1) {
        throw new Error("Account not found")
    }
    accounts[index]!.balance += amount;
    fs.writeFileSync('src/data/accounts.json', JSON.stringify(accounts, null, 2));
    return accounts[index]!;
}

export const makePayment = (
    senderId: number,
    receiverId: number,
    amount: number
) => {
    const content = fs.readFileSync('src/data/accounts.json', 'utf8');
    const accounts: Account[] = JSON.parse(content);
    //rule1: positive amount
    if (amount <= 0) {
        throw new Error("Deposit amount must be greater than 0");
    }
    //rule2: sender account must exist
    const senderAccount = accounts.find(account => account.id === senderId);
    if (!senderAccount) {
        throw new Error("You cannot make a payment. Your account does not exist")
    }
    //rule3: receiver account must exist
    const receiverAccount = accounts.find(account => account.id === receiverId);
    if (!receiverAccount) {
        throw new Error("You cannot make a payment to this account. Receiver does not exist")
    }
    //rule4: sender id != receiver id
    if (senderAccount.id === receiverAccount.id) {
        throw new Error("Invalid transaction attempt")
    }
    //rule5: if sender.balance is lesser than payment amount, reject payment
    if (senderAccount.balance < amount) {
        throw new Error("Insufficient balance. Cannot make transaction")
    }
    //rule6: if all good, update both sender and receivers balance.

    senderAccount.balance -= amount;
    receiverAccount.balance += amount;
    fs.writeFileSync('src/data/accounts.json', JSON.stringify(accounts, null, 2));


    //rule7: update transactions record

    const contents = fs.readFileSync('src/data/transactions.json', 'utf8');
    const transactions: Transaction[] = JSON.parse(contents);
    const newId = transactions.length === 0 ? 1 :
        Math.max(...transactions.map(transaction => transaction.id)) + 1;
    const transaction = {
        id: newId,
        senderId: senderId,
        receiverId: receiverId,
        amount: amount,
        timestamp: new Date().toISOString()
    }
    transactions.push(transaction);
    fs.writeFileSync("src/data/transactions.json", JSON.stringify(transactions, null, 2));

    return transaction;



    //money deducted, but no transaction recorded? what to do.
}



