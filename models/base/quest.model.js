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
Task.getQuestBy = function getQuestBy(data, connection) {
  const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
  var str_exam_room = ""
  if(data.exam_room_table_uuid  && data.exam_room_table_uuid != undefined && data.exam_room_table_uuid != "undefined" && data.exam_room_table_uuid != ""){
    str_exam_room = `AND tb1.exam_room_table_uuid = "${data.exam_room_table_uuid}"`
  }
  return new Promise((resolve, reject) => {
    let sql =
      `
        SELECT tb1.*,tb2.exam_room_name FROM ${db["base"]}.quest_table AS tb1 
        LEFT JOIN ${db["base"]}.exam_room_table AS tb2 ON tb1.exam_room_table_uuid = tb2.exam_room_table_uuid
        where 1 ${str_exam_room} 
        ${mTools.getCondition(company_table_uuid)}
        ORDER BY tb1.quest asc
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

Task.getQuestById = function getQuestById(data, connection) {
  return new Promise((resolve, reject) => {
  const company_table_uuid = schoolUUIDHelper.getCompanyUUID()

    let sql = `
        SELECT *,tb2.exam_room_name FROM ${db["base"]}.quest_table AS tb1 
        LEFT JOIN ${db["base"]}.exam_room_table AS tb2 ON tb1.exam_room_table_uuid = tb2.exam_room_table_uuid
        WHERE tb1.quest_table_uuid = 
        ${connection.escape(data.quest_table_uuid)}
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

Task.insertQuest = function insertQuest(data, connection) {
  return new Promise((resolve, reject) => {
    const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
    const quest_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.quest_table SET
            quest_table_uuid = ${connection.escape(quest_table_uuid)},
            exam_room_name= ${connection.escape(data.exam_room_name)},
            service_recipet = ${connection.escape(data.service_recipet)}, 
            exam_room_table_uuid = ${connection.escape(data.exam_room_table_uuid)},
            quest = ${connection.escape(data.quest)}, 
            company_table_uuid = ${connection.escape(data.company_table_uuid)},
            date = now(),
            status = 0 
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: res.insertId },
          quest_table_uuid: quest_table_uuid,
          require: true,
        })
      }
    })
  })
}

Task.updateQuestById = function updateQuestById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.quest_table SET 
    exam_room_name = ${connection.escape(data.exam_room_name)}, 
    service_recipet = ${connection.escape(data.service_recipet)}, 
    exam_room_table_uuid = ${connection.escape(data.exam_room_table_uuid)}, 
    quest = ${connection.escape(data.quest)}, 
    status = ${connection.escape(data.status)}
        WHERE quest_table_uuid = ${connection.escape(data.quest_table_uuid)}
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

Task.updateServiceRecipetTHById = function updateServiceRecipetTHById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.quest_table SET 
    service_recipet_th = ${connection.escape(data.service_recipet_th)}
        WHERE quest_table_uuid = ${connection.escape(data.quest_table_uuid)}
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

Task.updateQuestStatusById = function updateQuestById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.quest_table SET 
        status = 1
        WHERE quest_table_uuid = ${connection.escape(data.quest_table_uuid)}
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

Task.deleteQuestById = function deleteQuestById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.quest_table WHERE quest_table_uuid = ${connection.escape(
      data.quest_table_uuid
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

Task.deleteQuestWithExamRoomById = function deleteQuestWithExamRoomById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = 
    `DELETE FROM ${
      db["base"]
    }.quest_table WHERE quest_table_uuid = ${connection.escape(
      data.quest_table_uuid 
    )};
    
    DELETE FROM ${
      db["base"]
    }.quest_table WHERE quest_table_uuid = ${connection.escape(
      data.quest_table_uuid 
    )};`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteAllQuest = function deleteAllQuest(data, connection) {
  return new Promise((resolve, reject) => {
    const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
    let sql = `DELETE FROM ${
      db["base"]
    }.quest_table AS tb1 WHERE tb1.quest_table_uuid != '0' ${mTools.getCondition(company_table_uuid)}`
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
