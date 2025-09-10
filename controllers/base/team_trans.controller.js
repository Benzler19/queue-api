// Services/base/building.Service.js

const { TeamTransService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getTeamTransBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeamTransService.getTeamTransBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTeamTransById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TeamTransService.getTeamTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTeamTrans = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeamTransService.insertTeamTrans(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTeamTransById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeamTransService.updateTeamTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTeamTransById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TeamTransService.deleteTeamTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = Task;
