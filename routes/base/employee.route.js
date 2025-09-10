const { authJwt } = require("../../middlewares");
const { EmployeeController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/employee/getEmployeeBy', EmployeeController.getEmployeeBy);
    app.post('/employee/getEmployeeById',  EmployeeController.getEmployeeById);
    app.post('/employee/insertEmployee', EmployeeController.insertEmployee);
    app.post('/employee/updateEmployeeById',  EmployeeController.updateEmployeeById);
    // ... Add more routes as needed
};
