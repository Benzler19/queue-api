// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getEmployeeBy = function getEmployeeBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql =
      `
        SELECT * FROM ${db["base"]}.tb_employee AS tb1 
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

Task.getEmployeeById = function getEmployeeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_employee AS tb1 
        WHERE tb1.employee_table_uuid = 
        ${connection.escape(data.employee_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertEmployee = function insertEmployee(data, connection) {
  return new Promise((resolve, reject) => {
    const employee_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_employee 
        (
            employee_table_uuid, employee_name, role
        ) 
        VALUES (
            ${connection.escape(employee_table_uuid)},
            ${connection.escape(data.employee_name)}, 
            ${connection.escape(data.role)}
          
            )`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: res.insertId },
          employee_table_uuid: employee_table_uuid,
          require: true,
        })
      }
    })
  })
}

Task.updateEmployeeById = function updateEmployeeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_employee SET 
    employee_name = ${connection.escape(data.employee_name)}, 
    role = ${connection.escape(data.role)}, 
        WHERE employee_table_uuid = ${connection.escape(data.employee_table_uuid)}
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

// Task.deleteAssetById = function deleteAssetById(data, connection) {
//   return new Promise((resolve, reject) => {
//     let sql = `DELETE FROM ${
//       db["base"]
//     }.tb_employee WHERE employee_table_uuid = ${connection.escape(
//       data.employee_table_uuid
//     )}`
//     connection.query(sql, (err, res) => {
//       if (err) {
//         reject({ data: [], require: false, err: err })
//       } else {
//         resolve({ data: res, require: true })
//       }
//     })
//   })
// }

module.exports = Task
