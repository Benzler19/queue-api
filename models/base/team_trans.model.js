// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getTeamTransBy = function getTeamTransBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql =
      `
        SELECT * FROM ${db["base"]}.tb_team_trans AS tb1 
        where 1 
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

Task.getTeamTransById = function getTeamTransById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_team_trans AS tb1 
        WHERE tb1.team_trans_table_uuid = 
        ${connection.escape(data.team_trans_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertTeamTrans = function insertTeamTrans(data, connection) {
  return new Promise((resolve, reject) => {
    const team_trans_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_team_trans 
        (
            team_trans_table_uuid, task_table_uuid, employee_table_uuid
        ) 
        VALUES (
            ${connection.escape(team_trans_table_uuid)},
            ${connection.escape(data.task_table_uuid)}, 
            ${connection.escape(data.employee_table_uuid)}
            )`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: res.insertId },
          team_trans_table_uuid: team_trans_table_uuid,
          require: true,
        })
      }
    })
  })
}

Task.updateTeamTransById = function updateTeamTransById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_team_trans SET 
    task_table_uuid = ${connection.escape(data.task_table_uuid)}, 
    employee_table_uuid = ${connection.escape(data.employee_table_uuid)}, 
    WHERE team_trans_table_uuid = ${connection.escape(data.team_trans_table_uuid)}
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

Task.deleteTeamTransById = function deleteTeamTransById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_team_trans WHERE team_trans_table_uuid = ${connection.escape(
      data.team_trans_table_uuid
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
