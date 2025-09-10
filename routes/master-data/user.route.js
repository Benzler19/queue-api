const { UserController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/user/checkLogin', UserController.checkLogin);
    app.post('/user/getUserBy', UserController.getUserBy);
    app.post('/user/getUserById',  UserController.getUserById);
    app.post('/user/insertUser', UserController.insertUser);
    app.post('/user/updateUserById',  UserController.updateUserById);
    app.post('/user/deleteUserById',  UserController.deleteUserById);
    // ... Add more routes as needed
};
