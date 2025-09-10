const { authJwt } = require("../../middlewares");
const { NumQuestController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/num-quest/getNumQuestBy', NumQuestController.getNumQuestBy);
    app.post('/num-quest/insertNumQuest',  NumQuestController.insertNumQuest);
    // ... Add more routes as needed
};
