import app from "./app.js"
import "./database.js"

async function main() {
    app.listen(3000)
    console.log("Server on port 3000")
}

main();