'use client'

import type { LucideIcon } from 'lucide-react'
import { X } from 'lucide-react'
import type { Control, FieldPath } from 'react-hook-form'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import type { BookUploadFormValues } from '@/types'

function FileUploader({ control, name, label, acceptTypes, icon: Icon, placeholder, hint, disabled }: { control: Control<BookUploadFormValues>; name: FieldPath<BookUploadFormValues>; label: string; acceptTypes: string[]; icon: LucideIcon; placeholder: string; hint: string; disabled?: boolean }) {
  return <FormField control={control} name={name} render={({ field }) => {
    const file = field.value as File | undefined
    const inputId = `upload-${name}`
    return <FormItem><FormLabel className="form-label">{label}</FormLabel><FormControl><div className={`upload-dropzone ${file ? 'upload-dropzone-uploaded' : ''}`}><input id={inputId} type="file" accept={acceptTypes.join(',')} className="sr-only" disabled={disabled} onChange={(event) => field.onChange(event.target.files?.[0])} />{file ? <div className="flex max-w-full items-center gap-3 px-5"><Icon className="upload-dropzone-icon mb-0 size-10 shrink-0" aria-hidden="true" /><span className="upload-dropzone-text truncate" title={file.name}>{file.name}</span><button type="button" className="upload-dropzone-remove shrink-0" aria-label={`Remove ${file.name}`} disabled={disabled} onClick={() => field.onChange(undefined)}><X className="size-5" aria-hidden="true" /></button></div> : <label htmlFor={inputId} className="flex h-full w-full cursor-pointer flex-col items-center justify-center"><Icon className="upload-dropzone-icon" aria-hidden="true" /><span className="upload-dropzone-text">{placeholder}</span><span className="upload-dropzone-hint">{hint}</span></label>}</div></FormControl><FormMessage /></FormItem>
  }} />
}

export default FileUploader