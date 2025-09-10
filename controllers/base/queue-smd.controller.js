// Services/base/building.Service.js

const { QueueSmdService } = require('../../services');

const QueueSmd = function (task) {

    this.task = task.task;
}

QueueSmd.getQueueSmdBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await QueueSmdService.getQueueSmdBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


QueueSmd.getQueueSmdById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await QueueSmdService.getQueueSmdById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

QueueSmd.insertQueueSmd = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QueueSmdService.insertQueueSmd(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

QueueSmd.updateQueueSmdById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QueueSmdService.updateQueueSmdById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

QueueSmd.deleteQueueSmdById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QueueSmdService.deleteQueueSmdById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

QueueSmd.insertQueueSmdMulti = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QueueSmdService.insertQueueSmdMulti(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


module.exports = QueueSmd;
