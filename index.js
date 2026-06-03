const express = require('express'); //backend framework for nodejs
//Routing in express is the process of defining how an application responds to a client request to a particular endpoint, which is a URI (or path) and a specific HTTP request method (GET, POST, etc.). Each route can have one or more handler functions, which are executed when the route is matched. The handler functions can perform various tasks such as processing data, interacting with databases, and sending responses back to the client.
const {userRouter} = require("./Routes/user");

const {courseRouter} = require("./Routes/courses");

const { adminRouter } = require("./Routes/admin");
const app = express();
app.use(express.json());
app.use("/api/v1/user", userRouter);
app.use("/api/v1/courses", courseRouter);
app.use("/api/v1/admin", adminRouter);

console.log("Server is running on port 3001");
app.listen(3001 );