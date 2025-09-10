// services/base/building.service.js
const { QueueSmdModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getQueueSmdBy = (data, connection) => QueueSmdModel.getQueueSmdBy(data, connection);
Task.getQueueSmdById = (data, connection) => QueueSmdModel.getQueueSmdById(data, connection);
Task.insertQueueSmd = (data, connection) => QueueSmdModel.insertQueueSmd(data, connection);
Task.updateQueueSmdById = (data, connection) => QueueSmdModel.updateQueueSmdById(data, connection);
Task.deleteQueueSmdById = (data, connection) => QueueSmdModel.deleteQueueSmdById(data, connection);

module.exports = Task;
