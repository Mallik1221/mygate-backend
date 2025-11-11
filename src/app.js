
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import morgan from 'morgan';

const app = express();

// Basic Middleware 
app.use(cors({ origin: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// HTTP Request Logger 
app.use(morgan('dev')); 

// Health Check Endpoint 
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'ok', 
        service: 'MyGate Backend API',
        timestamp: new Date().toDateString()
    });
});


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

export default app;