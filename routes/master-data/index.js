// routes/base/index.js

module.exports = (app,io) => {
    require("./user.route")(app)
}
