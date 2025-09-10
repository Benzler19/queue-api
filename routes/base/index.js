// routes/base/index.js

module.exports = (app,io) => {
    require("./employee.route")(app)
    require("./task.route")(app)
    require("./team_trans.route")(app)

    require("./quest.route")(app,io)
    require("./quest_trans.route")(app,io)
    require("./exam_room.route")(app)
    require("./company.route")(app)
    require("./num_quest.route")(app)
    require("./queue-smd.route")(app)
}
