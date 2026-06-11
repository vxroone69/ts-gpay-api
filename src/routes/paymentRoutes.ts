import { Router } from 'express';
import { makePayment } from '../services/paymentService.js';
import { getTransactionHistory } from '../services/accountServices.js';


const router = Router();

router.post('/payments', (req, res) => {
    try {
        const {
            senderId,
            receiverId,
            amount
        } = req.body

        const transaction = makePayment(
            senderId,
            receiverId,
            amount
        )

        return res.status(201).json(transaction)
    } catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Payment Failed'
        })

    }
})

router.get('/transactions', (req, res) => {
    try {
        const transactions = getTransactionHistory();
        return res.status(200).json(transactions);
    } catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Payment Failed'
        })

    }
})

router.get('/transactions/:id', (req, res) => {
    try {
        const accountId = Number(req.params.id);

        if (isNaN(accountId)) {
            return res.status(400).json({
                error: 'Invalid ID'
            })
        }

        const transactions = getTransactionHistory(accountId);

        return res.status(200).json(transactions)
    } catch (error) {
        return res.status(400).json({
            error: error instanceof Error
                ? error.message
                : 'Payment Failed'
        })

    }
})

export default router;