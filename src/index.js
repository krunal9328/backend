import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env"
});

const { app } = await import("./utils/app.js");

connectDB()
.then(() => {
    app.listen(process.env.PORT || 3000, () => {
        console.log(`Server is running at port ${process.env.PORT || 3000}`);
    });
})
.catch((error) => {
    console.log("Server startup failed:", error);
});