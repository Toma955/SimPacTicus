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

export async function prepareConditionSnapshotForApi(snapshot) {
  const meterReadings = await Promise.all(
    (snapshot.meterReadings || []).map(async (m) => ({
      ...m,
      photo: await uploadIfNeeded(m.photo, 'photo'),
    }))
  )

  const roomNotes = await Promise.all(
    (snapshot.roomNotes || []).map(async (r) => ({
      ...r,
      photo: await uploadIfNeeded(r.photo, 'photo'),
    }))
  )

  const equipmentNotes = await Promise.all(
    (snapshot.equipmentNotes || []).map(async (e) => ({
      ...e,
      photo: await uploadIfNeeded(e.photo, 'photo'),
    }))
  )

  const conditionPhotos = await Promise.all(
    (snapshot.conditionPhotos || []).map(async (p) => uploadIfNeeded(p, 'photo'))
  )

  return {
    ...snapshot,
    meterReadings,
    roomNotes,
    equipmentNotes,
    conditionPhotos: conditionPhotos.filter(Boolean),
  }
}
