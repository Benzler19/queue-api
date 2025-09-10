// controllers/base/index.js

module.exports = {
    EmployeeController: require("./employee.controller"),
    TaskController: require("./task.controller"),
    TeamTransController: require("./team_trans.controller"),

    QuestController: require("./quest.controller"),
    QuestTransController: require("./quest_trans.controller"),
    ExamRoomController: require("./exam_room.controller"),
    CompanyController: require("./company.controller"),
    NumQuestController: require("./num_quest.controller"),
    QueueSmdController: require("./queue-smd.controller")
}
