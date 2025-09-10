const { CompanyController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/company/getCompanyBy', CompanyController.getCompanyBy);
    app.post('/company/getCompanyById',  CompanyController.getCompanyById);
    app.post('/company/insertCompany', CompanyController.insertCompany);
    app.post('/company/updateCompanyById',  CompanyController.updateCompanyById);
    app.post('/company/deleteCompanyById',  CompanyController.deleteCompanyById);
    // ... Add more routes as needed
};
