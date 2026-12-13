import "dotenv/config.js"
import app from "./app.js"
import { seedAdminUser } from "./services/auth.service.js";

const PORT = process.env.PORT;
app.listen(PORT, async ()=>{
    console.log(`corriendo en puerto ${PORT}`)
     try {
    await seedAdminUser();
  } catch (err) {
    console.error(" Error al crear usuario admin:", err.message);
  }
}) 

