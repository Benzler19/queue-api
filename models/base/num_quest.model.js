// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const schedule = require('node-schedule');
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")
Task.getNumQuestBy = function getNumQuestBy(data, connection) {
  str_company = ""
  if(data.company_table_uuid){
    str_company = `AND num.company_table_uuid = '${data.company_table_uuid}'`
  }

  return new Promise((resolve, reject) => {
    const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
    let sql =
      `
        SELECT * FROM ${db["base"]}.num_quest AS tb1 
        where 1 ${mTools.getCondition(company_table_uuid)}  order by num_quest desc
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


Task.insertNumQuest= function insertNumQuest(data, connection) {
  return new Promise((resolve, reject) => {
    const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
    let sql = `INSERT INTO ${db["base"]}.num_quest 
        (
            num_quest, 
            company_table_uuid
        ) 
        VALUES (
            ${connection.escape(data.num_quest)},
            ${company_table_uuid}
          
            )`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: res.insertId },
          require: true,
        })
      }
    })
  })
}

Task.updateEmployeeById = function updateEmployeeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_nuum_qust SET 
    num_quest = ${connection.escape(data.num_quest)}, 
    role = ${connection.escape(data.role)}, 
        WHERE id = ${connection.escape(data.id)}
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

Task.deleteAllNumQuest = function deleteAllNumQuest(data, connection) {
  return new Promise((resolve, reject) => {
    const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
    let sql = `DELETE FROM ${db["base"]}.num_quest AS tb1 where tb1.id != 0  ${mTools.getCondition(company_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

// schedule.scheduleJob("44 10 * * *", () => {
//   console.log("sch work");
//   Task.deleteNumQuest = function deleteNumQuest(data, connection) {
//     return new Promise((resolve, reject) => {
//       let sql = `DELETE FROM ${
//         db["base"]
//       }.num_quest WHERE id != 0`
//       connection.query(sql, (err, res) => {
//         if (err) {
//           reject({ data: [], require: false, err: err })
//         } else {
//           resolve({ data: res, require: true })
//         }
//       })
//     })
//   }
// });


module.exports = Task
