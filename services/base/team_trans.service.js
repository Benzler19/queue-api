// services/base/building.service.js
const { TeamTransModel } = require('../../models');

const Task = function (task) {
    this.task = task.task
}

Task.getTeamTransBy = (data, connection) => TeamTransModel.getTeamTransBy(data, connection);
Task.getTeamTransById = (data, connection) => TeamTransModel.getTeamTransById(data, connection);
Task.insertTeamTrans = (data, connection) => TeamTransModel.insertTeamTrans(data, connection);
Task.updateTeamTransById = (data, connection) => TeamTransModel.updateTeamTransById(data, connection);
Task.deleteTeamTransById = (data, connection) => TeamTransModel.deleteTeamTransById(data, connection);

module.exports = Task;
