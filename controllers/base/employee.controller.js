// Services/base/building.Service.js

const { EmployeeService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getEmployeeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EmployeeService.getEmployeeBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getEmployeeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await EmployeeService.getEmployeeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertEmployee = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EmployeeService.insertEmployee(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateEmployeeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await EmployeeService.updateEmployeeById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
