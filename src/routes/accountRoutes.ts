import { Router } from 'express';
import { getAccountById, getAccounts, createAccount, getBalance } from '../services/accountServices.js';
import { depositFunds } from '../services/paymentService.js';

const router = Router();

//POST /accounts

router.post("/accounts", (req, res) => {
    try {
        const { holderName, bankName, balance } = req.body;
        const account = createAccount(
            holderName,
            bankName,
            balance
        )

        return res.status(201).json(account);
    } catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message : "Unknown Error"
        })
    }
});

router.post("/accounts/:id/deposit", (req, res) => {
    try {
        const accountId = Number(req.params.id);
        const amount = Number(req.body.amount);

        if (isNaN(accountId)) {
            return res.status(400).json({
                error: 'Invalid ID'
            })
        }

        const updatedAccount = depositFunds(
            accountId,
            amount
        );


        return res.status(200).json(updatedAccount);
    } catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Unknown Error'
        })
    }
})


router.get('/accounts/:id/balance', (req, res) => {
    try {
        const accountId = Number(req.params.id);

        if (isNaN(accountId)) {
            return res.status(400).json({
                error: 'Invalid ID'
            })
        }
        const account = getBalance(accountId);

        if (!account) {
            return res.status(404).json({
                error: 'Account not found'
            });
        }

        return res.status(200).json({
            balance: account
        })
    } catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Invalid Id'
        })
    }
})

router.get('/accounts', (req, res) => {
    try {
        const accounts = getAccounts();

        return res.status(200).json(accounts)

    } catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Unknown Error'
        })
    }
})

router.get('/accounts/:id', (req, res) => {
    try {
        const accountId = Number(req.params.id);

        if (isNaN(accountId)) {
            return res.status(400).json({
                error: 'Your account does not exist.'
            })
        }
        const accounts = getAccountById(accountId);

        return res.status(200).json(accounts)

    } catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Unknown Error'
        })
    }
})

export default router;
