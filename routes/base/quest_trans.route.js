const { authCompany } = require("../../middlewares")
const { QuestTransController } = require("../../controllers")
const { default: axios } = require("axios")
module.exports = function (app, io) {
  // Define your routes here, mapping URL paths to controller functions

  app.post("/quest-trans/getQuestTransBy", authCompany.setCompany, QuestTransController.getQuestTransBy)
  app.post("/quest-trans/getQuestTransById", authCompany.setCompany, QuestTransController.getQuestTransById)
  app.post("/quest-trans/insertQuestTrans", authCompany.setCompany, QuestTransController.insertQuestTrans)
  app.post("/quest-trans/updateQuestTransById", authCompany.setCompany, QuestTransController.updateQuestTransById)
  app.post("/quest-trans/deleteQuestTransById", authCompany.setCompany, QuestTransController.deleteQuestTransById)
  // app.post('/quest-trans/insertQuestTransAndDelete',  QuestTransController.insertQuestTransAndDelete);
  app.post("/quest-trans/insertQuestTransAndDelete", authCompany.setCompany, (req, res) => {
    QuestTransController.insertQuestTransAndDelete(req, res, io)
  })

  app.post("/quest-trans/getQuestTrans-real-time", authCompany.setCompany, (req, res) => {
    try {
      const data = QuestTransController.getQuestTransBy(req)
     
    } catch (error) {
      console.error(error)
      res.status(500).json({ error: "An error occurred" })
    }
  })
  app.post("/quest-trans/deleteAllData", authCompany.setCompany, QuestTransController.deleteAllData)


  app.post("/quest-trans/synthesize", async (req, res) => {
    const text = req.body.text
    const apiKey = "AIzaSyBTI-ZV7bgfD-1HNASph8PrH8cy2Kq4ElE"
    const endpiont = `https://us-central1-texttospeech.googleapis.com/v1beta1/text:synthesize?key=${apiKey}`
    const payload = {
      "audioConfig": {
        "audioEncoding": "MP3",
        "effectsProfileId": [
          "small-bluetooth-speaker-class-device"
        ],
        "pitch": 0,
        "speakingRate": 1
      },
      "input": {
        "text": text
      },
      "voice": {
        "languageCode": "th-TH",
        "name": "th-TH-Neural2-C"
      }
    }

    const response = await axios.post(endpiont, payload)
    res.json(response.data)
  })
}
