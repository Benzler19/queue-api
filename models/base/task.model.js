// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getTaskBy = function getTaskBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql =
      `
        SELECT task.*,GROUP_CONCAT (emp.employee_name) AS employee_name,GROUP_CONCAT (emp.employee_table_uuid) AS employee_table_uuid  FROM ${db["base"]}.tb_task AS task 
        LEFT JOIN ${db["base"]}.tb_team_trans AS team ON (task.task_table_uuid = team.task_table_uuid) 
        LEFT JOIN ${db["base"]}.tb_employee AS emp ON (team.employee_table_uuid = emp.employee_table_uuid)
        where 1 
        GROUP BY task.task_table_uuid
        `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getTaskById = function getTaskById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
    SELECT task.*,GROUP_CONCAT (emp.employee_name) AS employee_name,GROUP_CONCAT (emp.employee_table_uuid) AS employee_table_uuid  FROM ${db["base"]}.tb_task AS task 
    LEFT JOIN ${db["base"]}.tb_team_trans AS team ON (task.task_table_uuid = team.task_table_uuid) 
    LEFT JOIN ${db["base"]}.tb_employee AS emp ON (team.employee_table_uuid = emp.employee_table_uuid)
        WHERE task.task_table_uuid = 
        ${connection.escape(data.task_table_uuid)}
        GROUP BY task.task_table_uuid`
        
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertTask = function insertTask(data, connection) {
  return new Promise((resolve, reject) => {
    const task_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_task 
        (
            task_table_uuid, task_name, start_date, end_date
        ) 
        VALUES (
            ${connection.escape(task_table_uuid)},
            ${connection.escape(data.task_name)}, 
            ${connection.escape(data.start_date)}, 
            ${connection.escape(data.end_date)}
          
            )`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: res.insertId },
          task_table_uuid: task_table_uuid,
          require: true,
        })
      }
    })
  })
}

Task.updateTaskById = function updateTaskById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_task SET 
    task_name = ${connection.escape(data.task_name)}, 
    start_date = ${connection.escape(data.start_date)}, 
    end_date = ${connection.escape(data.end_date)}, 
        WHERE task_table_uuid = ${connection.escape(data.task_table_uuid)}
        `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteTaskById = function deleteTaskById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_employee WHERE task_table_uuid = ${connection.escape(
      data.task_table_uuid
    )}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

module.exports = Task
