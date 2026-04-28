import app from ".";
import { env } from "./config/env";

async function startServer() {
    try {
        app.listen(env.PORT, () => {
            console.log(`App listening on PORT: ${env.PORT}`)
        })
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}

startServer()