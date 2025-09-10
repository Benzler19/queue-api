// services/base/building.service.js
const { QuestTransModel, QuestModel, ExamRoomModel, NumQuestModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getQuestTransBy = (data, connection) => QuestTransModel.getQuestTransBy(data, connection)
Task.getQuestTransById = (data, connection) => QuestTransModel.getQuestTransById(data, connection)
Task.insertQuestTrans = (data, connection) => QuestTransModel.insertQuestTrans(data, connection)
Task.updateQuestTransById = (data, connection) => QuestTransModel.updateQuestTransById(data, connection)
Task.deleteQuestTransById = (data, connection) => QuestTransModel.deleteQuestTransById(data, connection)

Task.insertQuestTransAndDelete = async (data, connection) => {
  try {
    const queue = await QuestModel.getQuestById(data, connection)
    const update_queue = await QuestModel.updateQuestStatusById(data, connection)
    const questTrans = await QuestModel.getQuestBy({ exam_room_table_uuid: queue.data[0].exam_room_table_uuid }, connection)
    const questTableUuids = questTrans.data.map((item) => item.quest_table_uuid)
    const QuestTransByExamRoom = await QuestTransModel.getQuestTransBy({ data_questTrans: questTableUuids }, connection)

    if (QuestTransByExamRoom.data[0] != undefined) {
      
      const DeleteQuestTransByExamRoom = await QuestTransModel.deleteQuestTransByQuest(
        { data_delete: QuestTransByExamRoom.data[0].quest_table_uuid },
        connection
      )

      const oldQuestTableUUID = QuestTransByExamRoom.data[0].quest_table_uuid;
      const newQuestTableUUID = data.quest_table_uuid;
      // console.log('newQuestTableUUID :>> ', newQuestTableUUID);
      // console.log('oldQuestTableUUID :>> ', oldQuestTableUUID);

      if (oldQuestTableUUID != newQuestTableUUID) {
        // Delete old data based on conditions
        // const deleteOldQueue = await QuestModel.deleteQuestById(
        //   { quest_table_uuid: oldQuestTableUUID },
        //   connection
        // );
        const queueOld = await QuestModel.getQuestById({quest_table_uuid: oldQuestTableUUID}, connection)
        const updateStatus = await QuestModel.updateQuestById({...queueOld.data[0],status: 2},connection)
    }
    }
    const insert = await QuestTransModel.insertQuestTrans(data, connection)
    const data_queue = await QuestModel.getQuestById({ quest_table_uuid: insert.quest_table_uuid }, connection)
    return data_queue.data[0]
  } catch (error) {
    throw error
  }
}

Task.deleteAllData = async (data, connection) => {
  try {
    const num_quest = await NumQuestModel.deleteAllNumQuest(data, connection)
    const quest = await QuestModel.deleteAllQuest(data, connection)
    const quest_trans = await QuestTransModel.deleteAllQuestTransByQuest(data, connection)
  } catch (error) {
    throw error
  }
}
module.exports = Task
