import "dotenv/config.js"
import app from "./app.js"

const PORT = process.env.PORT;
app.listen(PORT, async ()=>{
    console.log(`corriendo en puerto ${PORT}`)
}) 