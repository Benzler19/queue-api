// Services/base/building.Service.js

const { QuestTransService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}



Task.getQuestTransBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await QuestTransService.getQuestTransBy(req.body, connection);
        
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.getQuestTransById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await QuestTransService.getQuestTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.insertQuestTrans = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestTransService.insertQuestTrans(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateQuestTransById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestTransService.updateQuestTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteQuestTransById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestTransService.deleteQuestTransById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

// Task.insertQuestTransAndDelete = (req, res) => req.useTransaction(async (connection, success, error) => {
//     try {
//         const result = await QuestTransService.insertQuestTransAndDelete(req.body, connection);
//         io.emit('addedAndDeletedQueue', result); 
//         success(result);
//     } catch (err) {
//         error(err);
//     }
// });

Task.insertQuestTransAndDelete = (req, res, io) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestTransService.insertQuestTransAndDelete(req.body, connection);
        io.emit('addedAndDeletedQueue', {data:result}); 
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteAllData = (req, res, io) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await QuestTransService.deleteAllData(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
