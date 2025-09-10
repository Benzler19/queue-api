// Services/base/building.Service.js

const { QuestService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getQuestBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await QuestService.getQuestBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getQuestById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await QuestService.getQuestById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertQuest = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestService.insertQuest(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertQueue = (req, res, io) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestService.insertQuest(req.body, connection);
        io.emit('insertQueueData', {data:result}); 
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateQuestById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestService.updateQuestById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteQuestById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestService.deleteQuestById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateServiceRecipetTHById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestService.updateServiceRecipetTHById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
