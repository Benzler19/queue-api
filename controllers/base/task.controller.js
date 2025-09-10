// Services/base/building.Service.js

const { TaskService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getTaskBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TaskService.getTaskBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getTaskById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await TaskService.getTaskById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTask = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TaskService.insertTask(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateTaskById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TaskService.updateTaskById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteTaskById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TaskService.deleteTaskById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertTaskMulti = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await TaskService.insertTaskMulti(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = Task;
