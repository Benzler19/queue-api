// Services/base/building.Service.js

const { NumQuestService } = require('../../services');

const Task = function (task) {

    this.task = task.task;
}

Task.getNumQuestBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NumQuestService.getNumQuestBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


Task.insertNumQuest = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await NumQuestService.insertNumQuest(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task;
