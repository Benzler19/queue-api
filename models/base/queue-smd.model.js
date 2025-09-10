// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
Task.getQueueSmdBy = function getQueueSmdBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.queue_smd_table AS tb1 
        where 1 ORDER BY tb1.queue_smd_name asc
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

Task.getQueueSmdById = function getQueueSmdById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.queue_smd_table AS tb1 
        WHERE tb1.queue_smd_table_uuid = 
        ${connection.escape(data.queue_smd_table_uuid)}`
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.insertQueueSmd = function insertQueueSmd(data, connection) {
    return new Promise((resolve, reject) => {
        const queue_smd_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.queue_smd_table 
                SET
                queue_smd_table_uuid = ${connection.escape(queue_smd_table_uuid)},
                service_reciept = ${connection.escape(data.service_reciept)},
                queue = ${connection.escape(data.queue)},
                date = ${connection.escape(data.date)},
                company_table_uuid = ${connection.escape(data.company_table_uuid)}
                    `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ "success": true, "message": "succeed" })
            }
        })
    })
}

Task.updateQueueSmdById = function updateQueueSmdById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.queue_smd_table SET 
                service_reciept = ${connection.escape(data.service_reciept)},
                queue = ${connection.escape(data.queue)},
                date = ${connection.escape(data.date)},
                WHERE queue_smd_table_uuid = ${connection.escape(data.queue_smd_table_uuid)}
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

Task.deleteQueueSmdById = function deleteQueueSmdById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.queue_smd_table WHERE queue_smd_table_uuid = ${connection.escape(data.queue_smd_table_uuid)}`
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
