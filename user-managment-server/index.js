import express from "express";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT;

const users = [
  { id: 1, name: "Piyas", email: "apiyas221@gmail.com" },
  { id: 2, name: "ahmed", email: "apiyas761@gmail.com" },
  ,
];

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.listen(PORT, () => {
  console.log("Example app listening on port ", PORT);
});
