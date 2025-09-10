// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getCompanyBy = function getCompanyBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.company_table AS tb1 
        where 1 ORDER BY tb1.company_name asc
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

Task.getCompanyById = function getCompanyById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.company_table AS tb1 
        WHERE tb1.company_table_uuid = 
        ${connection.escape(data.company_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertCompany = function insertCompany(data, connection) {
  return new Promise((resolve, reject) => {
    const company_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.company_table 
                SET
                company_table_uuid = ${connection.escape(company_table_uuid)},
                company_name = ${connection.escape(data.company_name)}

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

Task.updateCompanyById = function updateCompanyById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.company_table SET 
                company_name = ${connection.escape(data.company_name)}
                WHERE company_table_uuid = ${connection.escape(data.company_table_uuid)}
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

Task.deleteCompanyById = function deleteCompanyById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.company_table WHERE company_table_uuid = ${connection.escape(data.company_table_uuid)}`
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
