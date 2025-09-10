const { authCompany } = require("../../middlewares");
const { ExamRoomController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/exam-room/getExamRoomBy',authCompany.setCompany,ExamRoomController.getExamRoomBy);
    app.post('/exam-room/getExamRoomById', authCompany.setCompany, ExamRoomController.getExamRoomById);
    app.post('/exam-room/insertExamRoom', ExamRoomController.insertExamRoom);
    app.post('/exam-room/updateExamRoomById', ExamRoomController.updateExamRoomById);
    app.post('/exam-room/deleteExamRoomById',authCompany.setCompany,  ExamRoomController.deleteExamRoomById);
    // ... Add more routes as needed
};
