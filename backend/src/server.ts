import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import morgan from 'morgan';
import { rateLimit, ipKeyGenerator } from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import swaggerSpec from './config/swagger';
import swaggerUi from 'swagger-ui-express';
import { errorMiddleware } from '../packages/error-handler/error-middleware';
import authRouter from './routes/auth.routes';

const app: express.Application = express();
const port = process.env.PORT || 4000;

app.use(cors({
  origin: ['http://localhost:3000'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));
app.use(morgan('dev'));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: (req: any) => req.user ? 1000 : 100, // limit each IP to 100 requests per windowMs
  legacyHeaders: true,
  standardHeaders: true,
  keyGenerator: (req: any) => ipKeyGenerator(req),
}))
app.use(cookieParser());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.get("/", (req, res) => res.status(200).send("API is working"));

app.use("/api/v1/auth", authRouter);

app.use(errorMiddleware);

const server = app.listen(port, () => console.log(`Server is running on port ${port}`));
server.on("error", (error) => console.log(error));