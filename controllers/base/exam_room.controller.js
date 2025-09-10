// Services/base/building.Service.js

const { ExamRoomService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getExamRoomBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExamRoomService.getExamRoomBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getExamRoomById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ExamRoomService.getExamRoomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertExamRoom = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ExamRoomService.insertExamRoom(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateExamRoomById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ExamRoomService.updateExamRoomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteExamRoomById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ExamRoomService.deleteExamRoomById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
