const express = require("express");
const {
  putCustomer,
  getCustomer,
  updateCustomer,
} = require("./dynamodb");

const app = express();

app.use(express.json());

app.post("/customer", async (req, res) => {
  try {
    await putCustomer(req.body);
    res.json({
      message: "Customer created",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/customer/:id", async (req, res) => {
  try {
    const customer = await getCustomer(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    res.json(customer);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

app.put("/customer/:id", async (req, res) => {
  try {
    await updateCustomer(
      req.params.id,
      req.body.name,
      req.body.city
    );

    res.json({
      message: "Customer updated",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/", (req, res) => {
  res.send("IRSA DynamoDB Application Running");
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});