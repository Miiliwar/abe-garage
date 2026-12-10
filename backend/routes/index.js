const express = require('express');
const router = express.Router();

const installRouter = require('./install.routes');
const employeeRouter = require('./employee.routes');
const loginRoutes = require("./login.routes");
const customerRoutes = require('./customer.routes');
const vehicleRoutes = require('./vehicle.routes'); 
const serviceRoutes = require('./service.routes'); 
const orderRoutes = require('./order.routes'); // <-- NEW

router.use(installRouter);
router.use(employeeRouter);
router.use(loginRoutes);
router.use(customerRoutes);
router.use(vehicleRoutes); 
router.use(serviceRoutes); 
router.use(orderRoutes); // <-- NEW

module.exports = router;