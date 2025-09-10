// services/base/building.service.js
const { CompanyModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getCompanyBy = (data, connection) => CompanyModel.getCompanyBy(data, connection);
Task.getCompanyById = (data, connection) => CompanyModel.getCompanyById(data, connection);
Task.insertCompany = (data, connection) => CompanyModel.insertCompany(data, connection);
Task.updateCompanyById = (data, connection) => CompanyModel.updateCompanyById(data, connection);
Task.deleteCompanyById = (data, connection) => CompanyModel.deleteCompanyById(data, connection);

module.exports = Task;
