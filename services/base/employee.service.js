// services/base/building.service.js
const { EmployeeModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getEmployeeBy = (data, connection) => EmployeeModel.getEmployeeBy(data, connection);
Task.getEmployeeById = (data, connection) => EmployeeModel.getEmployeeById(data, connection);
Task.insertEmployee = (data, connection) => EmployeeModel.insertEmployee(data, connection);
Task.updateEmployeeById = (data, connection) => EmployeeModel.updateEmployeeById(data, connection);

module.exports = Task;
