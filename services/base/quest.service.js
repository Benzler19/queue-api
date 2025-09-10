// /Quest.service
const { QuestModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getQuestBy = (data, connection) => QuestModel.getQuestBy(data, connection);
Task.getQuestById = (data, connection) => QuestModel.getQuestById(data, connection);
Task.insertQuest = (data, connection) => QuestModel.insertQuest(data, connection);
Task.updateQuestById = (data, connection) => QuestModel.updateQuestById(data, connection);
Task.deleteQuestById = (data, connection) => QuestModel.deleteQuestById(data, connection);
Task.updateServiceRecipetTHById = (data, connection) => QuestModel.updateServiceRecipetTHById(data, connection);

module.exports = Task;
