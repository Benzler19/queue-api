// services/base/building.service.js
const { TaskModel, TeamTransModel } = require("../../models");

const Task = function (task) {
  this.task = task.task;
};

Task.getTaskBy = (data, connection) => TaskModel.getTaskBy(data, connection);
Task.getTaskById = (data, connection) =>TaskModel.getTaskById(data, connection);
Task.insertTask = (data, connection) => TaskModel.insertTask(data, connection);
Task.updateTaskById = (data, connection) =>
  TaskModel.updateTaskById(data, connection);
Task.deleteTaskById = (data, connection) =>
  TaskModel.deleteTaskById(data, connection);

Task.insertTaskMulti = async (data, connection) => {
  try {
    const taskObject = {
      task_name: data.task_name,
      start_date: data.start_date,
      end_date: data.end_date,
    };
    const add_task = await TaskModel.insertTask(taskObject, connection);
    // console.log('arr ',data.employees.length)
    // for(let i = 0;i < data.employees.length;i++){
    //     const teamTransObject = {
    //         task_table_uuid: add_task.task_table_uuid,
    //         employee_table_uuid: data.employees[i],
    //       };

    //     const add_team_trans = await TeamTransModel.insertTeamTrans(teamTransObject, connection);
    // }


    data.employees.map(async (employee) => {
        const teamTransObject = {
          task_table_uuid: add_task.task_table_uuid,
          employee_table_uuid: employee,
        };
      
        const add_team_trans = await TeamTransModel.insertTeamTrans(teamTransObject, connection);
      });

    
  } catch (error) {
    throw error;
  }
};

module.exports = Task;
