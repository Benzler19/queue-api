// services/base/building.service.js
const { ExamRoomModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getExamRoomBy = (data, connection) => ExamRoomModel.getExamRoomBy(data, connection);
Task.getExamRoomById = (data, connection) => ExamRoomModel.getExamRoomById(data, connection);
Task.insertExamRoom = (data, connection) => ExamRoomModel.insertExamRoom(data, connection);
Task.updateExamRoomById = (data, connection) => ExamRoomModel.updateExamRoomById(data, connection);
Task.deleteExamRoomById = (data, connection) => ExamRoomModel.deleteExamRoomById(data, connection);

module.exports = Task;
