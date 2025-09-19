const express = require("express");
const cors = require("cors");
const busRouter = require("./routes/bus.routes");
// const driverRouter = require("./driver/driver.routes");
// const contractorRouter = require("./contractor/contractor.routes");
// const revenueRouter = require("./revenue/revenue.routes");
// const maintenanceRouter = require("./maintenance/maintenance.routes");
// const paymentRouter = require("./payment/payment.routes");
const userRouter = require("./routes/user.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hey The Api's Are working");
});

app.use("/buses", busRouter);
// app.use("/drivers", driverRouter);
// app.use("/contractors", contractorRouter);
// app.use("/revenues", revenueRouter);
// app.use("/maintenances", maintenanceRouter);
// app.use("/payments", paymentRouter);
app.use("/user", userRouter);

const PORT = process.env.PORT || 5173;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
