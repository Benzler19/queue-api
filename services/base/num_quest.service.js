// services/base/building.service.js
const schedule = require('node-schedule');
const { NumQuestModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getNumQuestBy = (data, connection) => NumQuestModel.getNumQuestBy(data, connection);
Task.insertNumQuest = (data, connection) => NumQuestModel.insertNumQuest(data, connection);

// schedule.scheduleJob("41 10 * * *", () => {
//     console.log("sch work");
//     Task.deleteNumQuest = (data, connection) => NumQuestModel.deleteNumQuest(data, connection);
//   });
  
module.exports = Task;
