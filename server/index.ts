import "dotenv/config";
import express from 'express'
import router from './src/router.js'
import { connectToDB } from './src/models/_loaddatabase.js'
import path from "node:path";
import { fileURLToPath } from 'url';
import cookieParser from "cookie-parser";
import cors from 'cors'



const app = express()


app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin: true,
    credentials: true
}));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));
app.use('/avatar', express.static(path.join(__dirname, 'public/avatar')));


(async () => {
    await connectToDB()
    app.use('/', router)

    app.listen(5200)
})()



