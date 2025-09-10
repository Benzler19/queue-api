// Services/base/building.Service.js

const { CompanyService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getCompanyBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CompanyService.getCompanyBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getCompanyById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CompanyService.getCompanyById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertCompany = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CompanyService.insertCompany(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateCompanyById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CompanyService.updateCompanyById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteCompanyById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await CompanyService.deleteCompanyById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
