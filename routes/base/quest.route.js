const { authCompany } = require("../../middlewares");
const { QuestController } = require('../../controllers');

module.exports = function (app,io) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/quest/getQuestBy', authCompany.setCompany ,QuestController.getQuestBy);
    app.post('/quest/getQuestById',authCompany.setCompany,  QuestController.getQuestById);
    app.post('/quest/insertQuest',authCompany.setCompany, QuestController.insertQuest);
    // app.post('/queue/insertQueue',authCompany.setCompany, QuestController.insertQueue);
    app.post("/queue/insertQueue", authCompany.setCompany, (req, res) => {
        QuestController.insertQueue(req, res, io)
      })
    
    app.post('/quest/updateQuestById',authCompany.setCompany,  QuestController.updateQuestById);
    app.post('/quest/deleteQuestById',authCompany.setCompany,  QuestController.deleteQuestById);
    app.post('/quest/updateServiceRecipetTHById',authCompany.setCompany,  QuestController.updateServiceRecipetTHById);
    // ... Add more routes as needed
};
