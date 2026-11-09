'use client';

import React, {useEffect, useState} from 'react';
import {Input} from "@/components/ui/input";
import {Search as SearchIcon} from "lucide-react";
import {usePathname, useRouter, useSearchParams} from "next/navigation";

const Search = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const [query, setQuery] = useState(searchParams.get('query') || '');

    useEffect(() => {
        const syncQueryFromUrl = () => {
            setQuery(new URLSearchParams(window.location.search).get('query') || '');
        };

        window.addEventListener('popstate', syncQueryFromUrl);
        return () => window.removeEventListener('popstate', syncQueryFromUrl);
    }, []);

    const handleQueryChange = (value: string) => {
        setQuery(value);

        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set('query', value);
        } else {
            params.delete('query');
        }

        const queryString = params.toString();
        router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    };

    return (
        <div className="library-search-wrapper">
            <div className="pl-4">
                <SearchIcon
                    size={20}
                    className="text-[var(--text-muted)]"
                />
            </div>
            <Input
                type="text"
                placeholder="Search books by title or author"
                aria-label="Search books by title or author"
                className="library-search-input border-none shadow-none focus-visible:ring-0"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
            />
        </div>
    );
};

export default Search;