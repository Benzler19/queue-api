// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")
Task.getExamRoomBy = function getExamRoomBy(data, connection) {
  return new Promise((resolve, reject) => {
    const company_table_uuid = schoolUUIDHelper.getCompanyUUID()

    let sql = `
        SELECT * FROM ${db["base"]}.exam_room_table AS tb1 
        where 1
        ${mTools.getCondition(company_table_uuid)} 
        ORDER BY tb1.exam_room_name asc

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

Task.getExamRoomById = function getExamRoomById(data, connection) {
  return new Promise((resolve, reject) => {
    const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
    let sql = `
        SELECT * FROM ${db["base"]}.exam_room_table AS tb1 
        WHERE tb1.exam_room_table_uuid = 
        ${connection.escape(data.exam_room_table_uuid)}
        ${mTools.getCondition(company_table_uuid)} 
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

Task.insertExamRoom = function insertExamRoom(data, connection) {
  return new Promise((resolve, reject) => {
    const exam_room_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.exam_room_table SET 
            exam_room_table_uuid = ${connection.escape(exam_room_table_uuid)},
            exam_room_name = ${connection.escape(data.exam_room_name)},
            company_table_uuid = ${connection.escape(data.company_table_uuid)}`

    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: res.insertId },
          exam_room_table_uuid: exam_room_table_uuid,
          require: true,
        })
      }
    })
  })
}

Task.updateExamRoomById = function updateExamRoomById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.exam_room_table SET 
                exam_room_name = ${connection.escape(data.exam_room_name)}
                WHERE exam_room_table_uuid = ${connection.escape(data.exam_room_table_uuid)}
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

Task.deleteExamRoomById = function deleteExamRoomById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.exam_room_table WHERE exam_room_table_uuid = ${connection.escape(data.exam_room_table_uuid)}`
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
