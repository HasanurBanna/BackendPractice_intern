import app from "./app.ts"
import config from "./config/index.ts"



app.listen(config.port, ()=> {
    console.log(`Server is running http://localhost:${config.port}`)
})