import express from 'express';
import accountRoutes from './routes/accountRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';

const app = express();

app.use(express.json());

app.use(accountRoutes);
app.use(paymentRoutes);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});