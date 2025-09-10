// services/base/building.service.js
const { UserModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}
Task.checkLogin = async (data, connection) => UserModel.checkLogin(data, connection)
Task.getUserBy = (data, connection) => UserModel.getUserBy(data, connection)
Task.getUserById = (data, connection) => UserModel.getUserById(data, connection)
Task.insertUser = (data, connection) => UserModel.insertUser(data, connection)
Task.updateUserById = (data, connection) => UserModel.updateUserById(data, connection)
Task.deleteUserById = (data, connection) => UserModel.deleteUserById(data, connection)

module.exports = Task
