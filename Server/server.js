import 'dotenv/config';
import app from "./src/app.js"
import connectDB from "./config/db.js";
import {createServer} from 'node:http'
const server = createServer(app);
const PORT = process.env.PORT || 5000;
async function startServer() {
    try {
        await connectDB();
        server.listen(PORT, () => {
            console.log(`Server running`);
        });
    } catch (err) {
        console.error(err);
        throw err
    }
}
startServer()
