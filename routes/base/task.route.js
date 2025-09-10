const { authJwt } = require("../../middlewares");
const { TaskController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/task/getTaskBy', TaskController.getTaskBy);
    app.post('/task/getTaskById',  TaskController.getTaskById);
    app.post('/task/insertTask', TaskController.insertTask);
    app.post('/task/updateTaskById',  TaskController.updateTaskById);
    app.post('/task/deleteTaskById',  TaskController.deleteTaskById);
    app.post('/task/insertTaskMulti',  TaskController.insertTaskMulti);
    // ... Add more routes as needed
};
