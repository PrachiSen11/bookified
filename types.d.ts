export interface BookCardProps {
    title: string;
    slug: string;
    coverURL: string;
    author: string;
}

export interface BookUploadFormValues {
    title: string;
    author: string;
    persona: string;
    pdfFile: File;
    coverImage: File | undefined;
}