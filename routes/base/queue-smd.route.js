const { QueueSmdController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/queue-smd/getQueueSmdBy', QueueSmdController.getQueueSmdBy);
    app.post('/queue-smd/getQueueSmdById',  QueueSmdController.getQueueSmdById);
    app.post('/queue-smd/insertQueueSmd', QueueSmdController.insertQueueSmd);
    app.post('/queue-smd/updateQueueSmdById',  QueueSmdController.updateQueueSmdById);
    app.post('/queue-smd/deleteQueueSmdById',  QueueSmdController.deleteQueueSmdById);
    // ... Add more routes as needed
};
