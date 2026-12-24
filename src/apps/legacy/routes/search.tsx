import type { CollectionType } from '@jellyfin/sdk/lib/generated-client/models/collection-type';
import React, { type FC, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDebounceValue } from 'usehooks-ts';

import SearchFields from 'apps/legacy/features/search/components/SearchFields';
import SearchResults from 'apps/legacy/features/search/components/SearchResults';
import SearchSuggestions from 'apps/legacy/features/search/components/SearchSuggestions';
import Page from 'components/Page';
import layoutManager from 'components/layoutManager';
import useSearchParam from 'hooks/useSearchParam';
import globalize from 'lib/globalize';
import browser from 'scripts/browser';

const COLLECTION_TYPE_PARAM = 'collectionType';
const PARENT_ID_PARAM = 'parentId';
const QUERY_PARAM = 'query';
const MIN_SEARCH_LENGTH = 3;
const DEBOUNCE_MS_TV = 1000;
const DEBOUNCE_MS_DEFAULT = 500;

const Search: FC = () => {
    const [searchParams] = useSearchParams();
    const parentIdQuery = searchParams.get(PARENT_ID_PARAM) || undefined;
    const collectionTypeQuery = (searchParams.get(COLLECTION_TYPE_PARAM) || undefined) as CollectionType | undefined;
    const [ query, setQuery ] = useSearchParam(QUERY_PARAM);
    const [ inputQuery, setInputQuery ] = useState(query);
    const debounceMs = layoutManager.tv || browser.tv ? DEBOUNCE_MS_TV : DEBOUNCE_MS_DEFAULT;
    const [debouncedQuery] = useDebounceValue(inputQuery, debounceMs);
    const effectiveQuery = debouncedQuery && debouncedQuery.trim().length >= MIN_SEARCH_LENGTH ? debouncedQuery : '';

    useEffect(() => {
        if (effectiveQuery !== query) {
            setQuery(effectiveQuery);
        }
    }, [effectiveQuery]);

    return (
        <Page
            id='searchPage'
            title={globalize.translate('Search')}
            className='mainAnimatedPage libraryPage allLibraryPage noSecondaryNavPage'
        >
            <SearchFields query={inputQuery} onSearch={setInputQuery} />
            {!effectiveQuery ? (
                <SearchSuggestions
                    parentId={parentIdQuery}
                />
            ) : (
                <SearchResults
                    parentId={parentIdQuery}
                    collectionType={collectionTypeQuery}
                    query={effectiveQuery}
                />
            )}
        </Page>
    );
};

export default Search;
