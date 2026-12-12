import { useEffect, useMemo, useState } from 'react';
import { Check, ExternalLink, Moon, Route, Search, Sun } from 'lucide-react';
import { SAHABELER } from './data/sahabeler';
import type { District, TombStatus } from './types/sahabe';
import { useTheme } from './hooks/useTheme';
import { useVisited } from './hooks/useVisited';
import { OverviewMap } from './components/OverviewMap';
import { DetailView } from './components/DetailView';
import { googleMapsUrl } from './utils/geo';

function readHashId(): string | null {
  if (typeof window === 'undefined') return null;
  const h = window.location.hash.replace(/^#/, '');
  return h || null;
}

const DEFAULT_TITLE =
  "İstanbul'da Medfun Sahabeler | Biyografi, Hadis ve Ziyaret Rehberi";

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const { visitedIds, isVisited, toggleVisited } = useVisited();

  const [selectedId, setSelectedId] = useState<string | null>(readHashId);
  const [query, setQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState<'Tümü' | District>('Tümü');
  const [statusFilter, setStatusFilter] = useState<'Tümü' | TombStatus>('Tümü');
  const [routeMode, setRouteMode] = useState(false);

  useEffect(() => {
    const onHashChange = () => setSelectedId(readHashId());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeItem = useMemo(
    () => SAHABELER.find((s) => s.id === selectedId) ?? null,
    [selectedId]
  );

  useEffect(() => {
    document.title = activeItem
      ? `${activeItem.shortName} | İstanbul'da Medfun Sahabeler`
      : DEFAULT_TITLE;
  }, [activeItem]);

  const openDetail = (id: string) => {
    window.location.hash = id;
    setSelectedId(id);
  };

  const closeDetail = () => {
    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setSelectedId(null);
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    const list = SAHABELER.filter((item) => {
      if (districtFilter !== 'Tümü' && item.district !== districtFilter) return false;
      if (statusFilter !== 'Tümü' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLocaleLowerCase('tr-TR').includes(q) ||
        item.shortName.toLocaleLowerCase('tr-TR').includes(q) ||
        item.tombLocation.neighborhood.toLocaleLowerCase('tr-TR').includes(q) ||
        item.shortSummary.toLocaleLowerCase('tr-TR').includes(q)
      );
    });

    if (routeMode) {
      return [...list].sort((a, b) => a.routeOrder - b.routeOrder);
    }
    return list;
  }, [query, districtFilter, statusFilter, routeMode]);

  const ListTag = routeMode ? 'ol' : 'ul';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="site-header">
        <div className="container site-header-inner">
          <a
            href="#"
            className="brand-link"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                closeDetail();
              }
            }}
          >
            <span className="brand-title">İstanbul'da Medfun Sahabeler</span>
            <span className="brand-subtitle">
              Eyüpsultan, Fatih ve Beyoğlu envanteri
            </span>
          </a>

          <div className="header-actions">
            <span
              className="progress-counter tabular"
              title="Ziyaret işaretleri tarayıcınızda yerel olarak saklanır"
            >
              Ziyaret: <strong>{visitedIds.length}</strong> / {SAHABELER.length}
            </span>

            <button
              type="button"
              className="theme-btn"
              onClick={toggleTheme}
              aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
              title={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
            >
              {isDark ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {activeItem ? (
          <DetailView
            item={activeItem}
            isVisited={isVisited(activeItem.id)}
            onToggleVisited={toggleVisited}
            onBack={closeDetail}
          />
        ) : (
          <>
            <section className="editorial-intro">
              <div className="container">
                <h1>İstanbul'da medfun sahabe kabir ve makamları</h1>
                <p className="editorial-lead">
                  Eyüpsultan, Fatih ve Beyoğlu sınırları içinde kabri veya makamı bulunan{' '}
                  {SAHABELER.length} mübarek zatın biyografileri, hadis rivayetleri ve
                  kaynaklı ziyaret rehberi.
                </p>

                <div className="toolbar">
                  <div className="search-box">
                    <label htmlFor="sahabe-search" className="sr-only">
                      Sahabe adı veya mahalle ara
                    </label>
                    <Search size={17} aria-hidden="true" />
                    <input
                      id="sahabe-search"
                      type="search"
                      className="search-input"
                      placeholder="Sahabe adı, mahalle veya anahtar kelime ara..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>

                  <div className="filter-row">
                    <div className="filter-group" role="group" aria-label="İlçe filtresi">
                      {(['Tümü', 'Eyüpsultan', 'Fatih', 'Beyoğlu'] as const).map((d) => (
                        <button
                          key={d}
                          type="button"
                          className="filter-btn"
                          aria-pressed={districtFilter === d}
                          onClick={() => setDistrictFilter(d)}
                        >
                          {d}
                        </button>
                      ))}
                    </div>

                    <div
                      className="filter-group"
                      role="group"
                      aria-label="Tarihsel durum filtresi"
                    >
                      {(
                        [
                          ['Tümü', 'Tüm türler'],
                          ['kabir', 'Sahih kabir'],
                          ['makam', 'Makam'],
                          ['rivayet', 'Tarihsel rivayet'],
                        ] as const
                      ).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          className="filter-btn"
                          aria-pressed={statusFilter === val}
                          onClick={() => setStatusFilter(val)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="filter-btn route-toggle-btn"
                      aria-pressed={routeMode}
                      onClick={() => setRouteMode((v) => !v)}
                    >
                      <Route size={15} aria-hidden="true" />
                      {routeMode ? 'Ziyaret rotası açık' : 'Ziyaret rotası'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="map-section">
              <div className="container">
                <OverviewMap
                  items={filteredItems}
                  onSelect={openDetail}
                  visitedIds={visitedIds}
                  showRoute={routeMode}
                />
              </div>
            </section>

            <section className="catalog-section">
              <div className="container">
                <div className="catalog-header">
                  <h2>Sahabe ve Makam Dizini</h2>
                  <span className="catalog-count tabular">
                    {filteredItems.length} kayıt listeleniyor
                  </span>
                </div>

                {routeMode && (
                  <div className="route-notice">
                    Duraklar yürüyüş sırasına göre (Eyüpsultan, Fatih suriçi,
                    Beyoğlu) sıralandı ve haritada rota çizgisiyle birleştirildi.
                  </div>
                )}

                {filteredItems.length === 0 ? (
                  <p style={{ paddingBlock: '2rem', color: 'var(--text-secondary)' }}>
                    Arama veya filtre ölçütlerinize uyan bir kayıt bulunamadı.
                  </p>
                ) : (
                  <ListTag className="catalog-list">
                    {filteredItems.map((item, idx) => {
                      const visited = isVisited(item.id);
                      const orderLabel = String(idx + 1).padStart(2, '0');

                      return (
                        <li key={item.id} className="catalog-row">
                          <div className="catalog-row-main">
                            <div className="catalog-title-line">
                              {routeMode && (
                                <span className="route-index tabular">
                                  {orderLabel}
                                </span>
                              )}
                              <a
                                href={`#${item.id}`}
                                className="catalog-title"
                                onClick={(e) => {
                                  if (
                                    !e.metaKey &&
                                    !e.ctrlKey &&
                                    !e.shiftKey &&
                                    !e.altKey
                                  ) {
                                    e.preventDefault();
                                    openDetail(item.id);
                                  }
                                }}
                              >
                                {item.shortName}
                              </a>
                            </div>

                            <div className="catalog-meta">
                              <span>{item.district}</span>
                              <span>{item.tombLocation.neighborhood}</span>
                              <span
                                className={`status-label status-label--${item.status}`}
                              >
                                {item.statusLabel}
                              </span>
                            </div>

                            <p className="catalog-summary">{item.shortSummary}</p>
                          </div>

                          <div className="catalog-actions">
                            <button
                              type="button"
                              className="visit-btn"
                              aria-pressed={visited}
                              onClick={() => toggleVisited(item.id)}
                            >
                              <Check size={14} aria-hidden="true" />
                              {visited ? 'Ziyaret edildi' : 'Ziyaret ettim'}
                            </button>

                            <a
                              className="external-link"
                              href={googleMapsUrl(
                                item.tombLocation.lat,
                                item.tombLocation.lng,
                                item.shortName
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Haritada aç
                              <ExternalLink size={13} aria-hidden="true" />
                            </a>
                          </div>
                        </li>
                      );
                    })}
                  </ListTag>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>İstanbul'da Medfun Sahabeler</strong> kültür envanteri. Başlıca
            kaynaklar: TDV İslam Ansiklopedisi, Hadîkatü'l-Cevâmi, İstanbul Türbeler
            Müzesi Müdürlüğü, İstanbul Sahabeleri, Tarihi Yarımada Envanteri ve Kütüb-i
            Sitte.
          </div>
          <a
            href="mailto:?subject=İstanbul%20Sahabeleri%20-%20Bilgi%20Düzeltme%20%2F%20Katkı"
          >
            Bilgi düzeltme bildir
          </a>
        </div>
      </footer>
    </div>
  );
}
