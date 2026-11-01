import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { getBookBySlug } from "@/lib/actions/book.actions";
import VapiControls from "@/components/VapiControls";


interface BookPageProps {
    params: Promise<{ slug: string }>;
}

export default async function BookPage({ params }: BookPageProps) {
    await auth.protect();

    const { slug } = await params;
    const bookResult = await getBookBySlug(slug);

    if (!bookResult.success || !bookResult.data) {
        redirect("/");
    }

    const book = bookResult.data;

    return (
        <main className="book-page-container">
            <Link href="/" className="back-btn-floating" aria-label="Back to library">
                <ArrowLeft className="size-5" aria-hidden="true" />
            </Link>

            <div className="vapi-main-container gap-6">
              

                <VapiControls book={book} />
            </div>
        </main>
    );
}
