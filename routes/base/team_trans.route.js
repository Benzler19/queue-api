const { authJwt } = require("../../middlewares");
const { TeamTransController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/team-trans/getTeamTransBy', TeamTransController.getTeamTransBy);
    app.post('/team-trans/getTeamTransById',  TeamTransController.getTeamTransById);
    app.post('/team-trans/insertTeamTrans', TeamTransController.insertTeamTrans);
    app.post('/team-trans/updateTeamTransById',  TeamTransController.updateTeamTransById);
    app.post('/team-trans/deleteTeamTransById',  TeamTransController.deleteTeamTransById);
    // ... Add more routes as needed
};
