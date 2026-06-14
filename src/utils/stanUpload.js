import { uploadMediaFile } from '../api/media.api'

function stripFileRef(doc) {
  if (!doc) return null
  const { file, ...rest } = doc
  return rest
}

async function uploadIfNeeded(doc, category) {
  if (!doc) return null
  if (!doc.file) return stripFileRef(doc)
  const { file: uploaded } = await uploadMediaFile(doc.file, category)
  return uploaded
}

export async function prepareStanPayloadForApi(payload) {
  const ownershipDocument = await uploadIfNeeded(payload.ownershipDocument, 'document')
  const floorPlanDocument = await uploadIfNeeded(payload.floorPlanDocument, 'document')

  const roomDetails = await Promise.all(
    (payload.roomDetails || []).map(async (room) => ({
      ...room,
      photo: await uploadIfNeeded(room.photo, 'photo'),
    }))
  )

  const equipmentItems = await Promise.all(
    (payload.equipmentItems || []).map(async (item) => ({
      ...item,
      warrantyDocument: await uploadIfNeeded(item.warrantyDocument, 'document'),
    }))
  )

  let houseRules = payload.houseRules
  if (payload.houseRules?.document?.file) {
    houseRules = {
      ...payload.houseRules,
      document: await uploadIfNeeded(payload.houseRules.document, 'document'),
    }
  } else if (payload.houseRules?.document) {
    houseRules = {
      ...payload.houseRules,
      document: stripFileRef(payload.houseRules.document),
    }
  }

  return {
    ...payload,
    ownershipDocument,
    floorPlanDocument,
    roomDetails,
    equipmentItems,
    houseRules,
  }
}
