import { toNodeHandler } from 'better-auth/node';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Application, type Request, type Response } from 'express';
import { auth } from './lib/auth';
import globalErrorHandler from './middlewares/globalErrorHandler';
import { CommentRouter } from './modules/comment/comment.route';
import { PostRouter } from './modules/post/post.route';
import { statisticRouter } from './modules/statistic/statistic.route';
import { UserRouter } from './modules/user/user.route';

const app: Application = express();

// Parsers / Middlewares
const corsOptions = {
    origin: 'http://localhost:3000',
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Better Auth Route Handler
app.all('/api/auth/{*any}', toNodeHandler(auth));

// Health Check
app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Prisma Blog App Server is Running!'
    });
});

// Application Routes
app.use('/api', PostRouter);

// Comment Routes
app.use('/api', CommentRouter);

// Statistic Routes
app.use('/api/statistics', statisticRouter);

// User Route
app.use('/api/users', UserRouter);

// 404 Error handler
app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: 'Api Route Not Found!'
    });
});

// Global Error Handler
app.use(globalErrorHandler);

export default app;
