export const STAN_FILE_LIMITS = {
  MAX_SIZE_BYTES: 10 * 1024 * 1024,
}

export const STAN_DOCUMENT = {
  ACCEPT: '.pdf,.jpg,.jpeg,.png',
  MIME_TYPES: ['application/pdf', 'image/jpeg', 'image/png'],
  LABELS: {
    'application/pdf': 'PDF',
    'image/jpeg': 'JPEG',
    'image/png': 'PNG',
  },
}

export const STAN_PDF = {
  ACCEPT: '.pdf',
  MIME_TYPES: ['application/pdf'],
  LABELS: {
    'application/pdf': 'PDF',
  },
}

export const STAN_IMAGE = {
  ACCEPT: '.jpg,.jpeg,.png',
  MIME_TYPES: ['image/jpeg', 'image/png'],
  LABELS: {
    'image/jpeg': 'JPEG',
    'image/png': 'PNG',
  },
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function validateStanFile(file, { mimeTypes, requiredLabel = 'Datoteka' }) {
  if (!file) return `Odaberi ${requiredLabel.toLowerCase()}.`
  if (!mimeTypes.includes(file.type)) {
    const formats =
      mimeTypes.length === 1 && mimeTypes[0] === 'application/pdf'
        ? 'PDF'
        : mimeTypes.includes('application/pdf')
          ? 'PDF, JPG, PNG'
          : 'JPG, PNG'
    return `Dozvoljeni formati: ${formats}.`
  }
  if (file.size > STAN_FILE_LIMITS.MAX_SIZE_BYTES) {
    return `Datoteka je prevelika (max ${STAN_FILE_LIMITS.MAX_SIZE_BYTES / (1024 * 1024)} MB).`
  }
  return null
}

export async function readStanFile(file, options) {
  const error = validateStanFile(file, options)
  if (error) throw new Error(error)

  return {
    name: file.name,
    size: file.size,
    mimeType: file.type,
    uploadedAt: new Date().toISOString(),
    file,
  }
}

export function readOwnershipDocumentFile(file) {
  return readStanFile(file, {
    mimeTypes: STAN_DOCUMENT.MIME_TYPES,
    requiredLabel: 'datoteku vlasničkog lista',
  })
}

export function readFloorPlanFile(file) {
  return readStanFile(file, {
    mimeTypes: STAN_DOCUMENT.MIME_TYPES,
    requiredLabel: 'nacrt stana',
  })
}

export function readRoomPhotoFile(file) {
  return readStanFile(file, {
    mimeTypes: STAN_IMAGE.MIME_TYPES,
    requiredLabel: 'fotografiju prostorije',
  })
}

export function readWarrantyDocumentFile(file) {
  return readStanFile(file, {
    mimeTypes: STAN_DOCUMENT.MIME_TYPES,
    requiredLabel: 'dokument garancije',
  })
}

export function readHouseRulesDocumentFile(file) {
  return readStanFile(file, {
    mimeTypes: STAN_PDF.MIME_TYPES,
    requiredLabel: 'kućni red (PDF)',
  })
}
