const schoolUUIDHelper = require("../shared/tools/schoolUUIDHelper")

module.exports = {
  setCompany: (req, res, next) => {
    if (
      req.headers["company_table_uuid"] === "" ||
      req.headers["company_table_uuid"] === undefined ||
      req.headers["company_table_uuid"] === "undefined" ||
      req.headers["company_table_uuid"] === null ||
      req.headers["company_table_uuid"] === "null"
      
    ) {
      schoolUUIDHelper.setCompanyUUID()
    } else if (req.headers["company_table_uuid"] !== "null") {
      const company_table_uuid = req.headers["company_table_uuid"]
      schoolUUIDHelper.setCompanyUUID(`'${company_table_uuid}'`)
    }
       next();
  },
}
