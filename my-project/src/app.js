import express from "express";
import roleRoute from "./routes/RoleRoute.js"
import userRoute from "./routes/UserRoute.js"
import authRoute from "./routes/AuthRoute.js"
import permissionRoute from "./routes/PermissionRoute.js"
import cookieParser from "cookie-parser";
import { swaggerDocs } from "./config/SwaggerConfig.js";
import categoryRoute from "./routes/CategoryRoute.js";
import packageRoute from "./routes/PackageRoute.js"

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("Connect db success");
});

app.use("/api/categories", categoryRoute);
app.use("/api/roles", roleRoute);
app.use("/api/users", userRoute);
app.use("/api/permissions", permissionRoute);
app.use("/api/auth", authRoute);
app.use("/api/packages", packageRoute);

swaggerDocs(app);
export default app;