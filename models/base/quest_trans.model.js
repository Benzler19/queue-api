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
Task.getQuestTransBy = function getQuestTransBy(data, connection) {
  const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
  let str_data_quest_trans = ""
  if(data.data_questTrans != '' && data.data_questTrans != undefined){
    str_data_quest_trans = `AND tb1.quest_table_uuid IN (
      ${data.data_questTrans.map((id)=> connection.escape(id))
        .join(", ")}
      )`
  }
  return new Promise((resolve, reject) => {
    let sql =
      `
        SELECT tb1.*,tb2.service_recipet,tb3.exam_room_name,tb2.quest,tb2.service_recipet_th FROM ${db["base"]}.quest_trans_table AS tb1 
        LEFT JOIN ${db["base"]}.quest_table AS tb2 ON tb1.quest_table_uuid = tb2.quest_table_uuid
        LEFT JOIN ${db["base"]}.exam_room_table AS tb3 ON tb2.exam_room_table_uuid = tb3.exam_room_table_uuid
        where 1 ${str_data_quest_trans}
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

Task.getQuestTransById = function getQuestTransById(data, connection) {
  return new Promise((resolve, reject) => {
  const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
  let sql = `
        SELECT * FROM ${db["base"]}.quest_trans_table AS tb1 
        WHERE tb1.quest_trans_table_uuid = 
        ${connection.escape(data.quest_trans_table_uuid)}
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

Task.insertQuestTrans = function insertQuestTrans(data, connection) {
  return new Promise((resolve, reject) => {
    const quest_trans_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.quest_trans_table SET
            quest_trans_table_uuid = ${connection.escape(quest_trans_table_uuid)},
            quest_table_uuid = ${connection.escape(data.quest_table_uuid)},
            company_table_uuid = ${connection.escape(data.company_table_uuid)}
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({
          data: { insertId: res.insertId },
          quest_trans_table_uuid: quest_trans_table_uuid,
          quest_table_uuid:data.quest_table_uuid,
          require: true,
        })
      }
    })
  })
}

Task.updateQuestTransById = function updateQuestTransById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.quest_trans_table SET 
    quest_table_uuid = ${connection.escape(data.quest_table_uuid)}, 
        WHERE quest_trans_table_uuid = ${connection.escape(data.quest_trans_table_uuid)}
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

Task.deleteQuestTransById = function deleteQuestTransById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.quest_trans_table WHERE quest_trans_table_uuid = ${connection.escape(
      data.quest_trans_table_uuid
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

Task.deleteQuestTransByQuest = function deleteQuestTransByQuest(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.quest_trans_table WHERE quest_table_uuid = ${connection.escape(
      data.data_delete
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

Task.deleteAllQuestTransByQuest = function deleteAllQuestTransByQuest(data, connection) {
  return new Promise((resolve, reject) => {
    const company_table_uuid = schoolUUIDHelper.getCompanyUUID()
    let sql = `DELETE FROM ${
      db["base"]
    }.quest_trans_table AS tb1 WHERE tb1.quest_table_uuid != '0' ${mTools.getCondition(company_table_uuid)}`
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
