import { z } from 'zod'
import { ACCEPTED_IMAGE_TYPES, ACCEPTED_PDF_TYPES, MAX_FILE_SIZE, MAX_IMAGE_SIZE } from '@/lib/constants'

const fileOfType = (message: string, types: string[]) => z.custom<File>((file) => file instanceof File && types.includes(file.type), message)

export const UploadSchema = z.object({
  title: z.string().trim().min(1, 'Please enter a title.'),
  author: z.string().trim().min(1, 'Please enter an author name.'),
  persona: z.string().min(1, 'Please choose an assistant voice.'),
  pdfFile: fileOfType('Only PDF files are accepted.', ACCEPTED_PDF_TYPES).refine((file) => file.size <= MAX_FILE_SIZE, 'PDF must be smaller than 50MB.'),
  coverImage: z.union([
    fileOfType('Use a JPG, PNG, or WebP image.', ACCEPTED_IMAGE_TYPES).refine((file) => file.size <= MAX_IMAGE_SIZE, 'Cover image must be smaller than 10MB.'),
    z.undefined(),
  ]),
})