import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';

interface ArchiveHadithItem {
  book: string;
  no: string;
  text: string;
}

interface ArchivePayload {
  id: string;
  source: string;
  total: number;
  books: Record<string, number>;
  items: ArchiveHadithItem[];
}

interface Props {
  sahabeId: string;
  sahabeShortName: string;
  total: number;
  books: Record<string, number>;
}

const PAGE_SIZE = 10;

export const HadithArchivePanel: React.FC<Props> = ({
  sahabeId,
  sahabeShortName,
  total,
  books,
}) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<ArchivePayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setOpen(false);
    setData(null);
    setLoading(false);
    setError(null);
    setSelectedBook('all');
    setQuery('');
    setPage(1);
  }, [sahabeId]);

  const handleToggle = () => {
    const nextOpen = !open;
    setOpen(nextOpen);

    if (nextOpen && !data && !loading) {
      setLoading(true);
      setError(null);
      fetch(`./hadiths/${sahabeId}.json`)
        .then((res) => {
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }
          return res.json() as Promise<ArchivePayload>;
        })
        .then((payload) => {
          setData(payload);
        })
        .catch(() => {
          setError('Türkçe Kütüb-i Sitte arşivi şu anda yüklenemedi.');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  const bookEntries = useMemo(() => Object.entries(books), [books]);

  const filteredItems = useMemo(() => {
    if (!data) return [];
    const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR');
    return data.items.filter((item) => {
      if (selectedBook !== 'all' && item.book !== selectedBook) return false;
      if (!normalizedQuery) return true;
      return (
        item.text.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
        item.no.toLocaleLowerCase('tr-TR').includes(normalizedQuery)
      );
    });
  }, [data, selectedBook, query]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredItems.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleSelectBook = (book: string) => {
    setSelectedBook(book);
    setPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setPage(1);
  };

  return (
    <div className="archive-panel">
      <button
        type="button"
        className="archive-toggle tabular"
        aria-expanded={open}
        onClick={handleToggle}
      >
        <span>
          {open
            ? `${sahabeShortName} Kütüb-i Sitte arşivini gizle`
            : `Kütüb-i Sitte Türkçe arşivini aç (${total.toLocaleString('tr-TR')} rivayet)`}
        </span>
        {open ? (
          <ChevronUp size={16} aria-hidden="true" />
        ) : (
          <ChevronDown size={16} aria-hidden="true" />
        )}
      </button>

      {open && (
        <div className="archive-body">
          {loading && <p className="archive-status">Hadis arşivi yükleniyor...</p>}
          {error && <p className="archive-status">{error}</p>}

          {data && !loading && !error && (
            <>
              <div className="archive-controls">
                <div className="archive-search-wrap">
                  <Search size={15} aria-hidden="true" className="archive-search-icon" />
                  <input
                    type="search"
                    className="archive-search"
                    value={query}
                    onChange={handleSearchChange}
                    placeholder="Arşiv içinde kelime veya hadis no ara..."
                    aria-label="Türkçe Kütüb-i Sitte arşivi içinde ara"
                  />
                </div>

                <div
                  className="hadith-filter-bar"
                  role="group"
                  aria-label="Kitap filtresi"
                >
                  <button
                    type="button"
                    className="filter-btn tabular"
                    aria-pressed={selectedBook === 'all'}
                    onClick={() => handleSelectBook('all')}
                  >
                    Tümü ({data.total.toLocaleString('tr-TR')})
                  </button>
                  {bookEntries.map(([bookName, count]) => (
                    <button
                      key={bookName}
                      type="button"
                      className="filter-btn tabular"
                      aria-pressed={selectedBook === bookName}
                      onClick={() => handleSelectBook(bookName)}
                    >
                      {bookName} ({count.toLocaleString('tr-TR')})
                    </button>
                  ))}
                </div>
              </div>

              <p className="archive-count-note tabular">
                Eşleşen {filteredItems.length.toLocaleString('tr-TR')} rivayet (Sayfa{' '}
                {safePage} / {totalPages})
              </p>

              {pageItems.length === 0 ? (
                <p className="archive-status">
                  Arama kriterine uygun rivayet bulunamadı.
                </p>
              ) : (
                <div className="archive-list">
                  {pageItems.map((hadith, idx) => (
                    <blockquote
                      key={`${hadith.book}-${hadith.no}-${idx}`}
                      className="archive-hadith-item"
                    >
                      <p>{hadith.text}</p>
                      <footer className="hadith-cite">
                        <cite>
                          {hadith.book}, Hadis No: {hadith.no}
                        </cite>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              )}

              {totalPages > 1 && (
                <div className="archive-pagination">
                  <button
                    type="button"
                    className="visit-btn"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Önceki
                  </button>
                  <span className="tabular archive-page-label">
                    {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    className="visit-btn"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Sonraki
                  </button>
                </div>
              )}

              <p className="archive-source-note">
                Kaynak: fawazahmed0/hadith-api Türkçe Kütüb-i Sitte derlemesi.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};
