const express = require("express");
const http = require("http");
const cors = require("cors");
const log = require("winston");
const morgan = require("morgan");

// create express app
const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));


// routes
app.get("/test", (req, res) => {
  res.json({ test: "hi" });
});

app.post("/test", (req, res) => {
  res.json({ test: "hi" });
});

app.get("/functionList", (req, res) => {
  let list = [
    { label: "Get items", value: "getItems", args: [] },
    {
      label: "Bom Rate", value: "getBomRate", args: [
        { "argName":"percentage", "type": "number" },
        { "argName":"period", "type": "date" }
      ]}
    ,
  ]
  res.send(list)
})

app.post("/getBomRate", (req, res) => {
  let data = req.body
  console.log(data)
  let percentage = req.body.percentage;
  let period = req.body.period;

  let result = [`${percentage}-${period}`, `${percentage}-${period}`, `${percentage}-${period}`, `${percentage}-${period}`, `${percentage}-${period}`]
  res.json(result)
})

app.get("/getItems", (req, res) => {
  let items = ["Ac", "Tv", "Fridge", "Wahsing machine", "Fan"]
  res.send(items)
})
// create server using express app
const server = http.createServer(app);

const port = 3000;

server.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
