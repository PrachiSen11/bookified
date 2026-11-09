import HeroSection from '@/components/HeroSection';
import {getAllBooks} from '@/lib/actions/book.actions';
import BookCard from '@/components/BookCard';
import Search from '@/components/Search';

export const dynamic = 'force-dynamic';

type HomePageProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const Page = async ({searchParams}: HomePageProps) => {
    const params = await searchParams;
    const query = typeof params.query === 'string' ? params.query : '';
    const bookResults = await getAllBooks(query || undefined);
    const books =bookResults.success ? bookResults.data ?? []:[];

    return (
        <main className="wrapper container">
            <HeroSection />
            <section className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-2xl font-serif font-bold text-[var(--text-primary)]">Recent Books</h2>
                <Search />
            </section>
            <div className="library-books-grid">
                {books.map((book) => (
                    <BookCard key={book._id} title={book.title} author={book.author} coverURL={book.coverURL} slug={book.slug} />
                ))}
            </div>
            {books.length === 0 && (
                <p className="py-10 text-center text-[var(--text-muted)]">
                    {query ? `No books found for “${query}”.` : 'No books yet. Add a book to get started.'}
                </p>
            )}
        </main>
    );
};

export default Page;
