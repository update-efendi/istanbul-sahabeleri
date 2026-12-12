import { useEffect, useId, useRef, useState } from 'react';
import L from 'leaflet';
import { ArrowLeft, Check, Copy, ExternalLink } from 'lucide-react';
import type { SahabeEntry } from '../types/sahabe';
import { HADITH_ARCHIVE_META } from '../data/hadithArchiveMeta';
import { HadithArchivePanel } from './HadithArchivePanel';
import { googleMapsUrl, haversineKm } from '../utils/geo';

interface DetailViewProps {
  item: SahabeEntry;
  isVisited: boolean;
  onToggleVisited: (id: string) => void;
  onBack: () => void;
}

const SECTIONS = [
  { id: 'biyografi', label: 'Biyografisi' },
  { id: 'musluman-olusu', label: 'Müslüman Oluşu' },
  { id: 'menkibeler', label: 'Anıları ve Menkıbeleri' },
  { id: 'hadis', label: 'Hadis ve Rivayetler' },
  { id: 'turbe-tarihcesi', label: 'Türbenin Tarihçesi' },
  { id: 'harita', label: 'Kabri ve Doğum Yeri' },
  { id: 'kaynakca', label: 'Kaynakça' },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

export function DetailView({
  item,
  isVisited,
  onToggleVisited,
  onBack,
}: DetailViewProps) {
  const [mapTab, setMapTab] = useState<'tomb' | 'birth'>('tomb');
  const [hadithFilter, setHadithFilter] = useState<'all' | 'ravi' | 'ilgili'>('all');
  const [activeSection, setActiveSection] = useState<SectionId>('biyografi');
  const [copied, setCopied] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.CircleMarker | null>(null);

  const tombTabId = useId();
  const birthTabId = useId();

  const distanceKm = haversineKm(
    item.birthplace.lat,
    item.birthplace.lng,
    item.tombLocation.lat,
    item.tombLocation.lng
  );

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setActiveSection('biyografi');
    setMapTab('tomb');
    setHadithFilter('all');
    setCopied(false);
  }, [item.id]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-90px 0px -65% 0px',
        threshold: 0,
      }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [item.id]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [item.tombLocation.lat, item.tombLocation.lng],
        zoom: 15,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap katkıda bulunanlar',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;
    if (markerRef.current) {
      markerRef.current.remove();
    }

    const activeCoords: [number, number] =
      mapTab === 'tomb'
        ? [item.tombLocation.lat, item.tombLocation.lng]
        : [item.birthplace.lat, item.birthplace.lng];
    const activeZoom = mapTab === 'tomb' ? 16 : 6;

    map.setView(activeCoords, activeZoom);

    const marker = L.circleMarker(activeCoords, {
      radius: 10,
      fillColor: mapTab === 'tomb' ? '#0f5c45' : '#8a6116',
      color: '#fbfaf7',
      weight: 2.5,
      fillOpacity: 0.95,
    }).addTo(map);

    marker.bindPopup(
      mapTab === 'tomb'
        ? `<strong>${item.shortName}</strong><br/>${item.tombLocation.address}`
        : `<strong>Doğum / Menşe Yeri:</strong><br/>${item.birthplace.name}`
    );
    markerRef.current = marker;
  }, [item, mapTab]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const scrollToSection = (id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    setActiveSection(id);
  };

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="container detail-page">
      <div className="detail-topbar">
        <a
          href="#"
          className="back-link"
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              onBack();
            }
          }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Envantere dön
        </a>

        <div className="detail-topbar-actions">
          <button
            type="button"
            className="visit-btn"
            onClick={handleCopyLink}
          >
            {copied ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            {copied ? 'Bağlantı kopyalandı' : 'Bağlantıyı kopyala'}
          </button>

          <button
            type="button"
            className="visit-btn"
            aria-pressed={isVisited}
            onClick={() => onToggleVisited(item.id)}
          >
            <Check size={14} aria-hidden="true" />
            {isVisited ? 'Ziyaret edildi' : 'Ziyaret ettim'}
          </button>
        </div>
      </div>

      <article>
        <div className="monograph-head">
          <h1>{item.name}</h1>
          {item.titleOrKunye && (
            <div className="monograph-kunye">{item.titleOrKunye}</div>
          )}

          <dl className="monograph-meta">
            <div>
              <dt>İlçe</dt>
              <dd>{item.district}</dd>
            </div>
            <div>
              <dt>Mahalle</dt>
              <dd>{item.tombLocation.neighborhood}</dd>
            </div>
            <div>
              <dt>Tarihsel durum</dt>
              <dd className={`status-label status-label--${item.status}`}>
                {item.statusLabel}
              </dd>
            </div>
            {item.deathYear && (
              <div>
                <dt>Vefat</dt>
                <dd>{item.deathYear}</dd>
              </div>
            )}
            <div>
              <dt>Menşe ve mesafe</dt>
              <dd className="tabular">
                {item.birthplace.name}, {distanceKm.toLocaleString('tr-TR')} km
              </dd>
            </div>
          </dl>

          <aside className="historical-note" aria-label="Tarihsel değerlendirme notu">
            <strong>Tarihsel Not:</strong> {item.statusNote}
          </aside>

          {item.tombPhoto && (
            <figure className="tomb-photo-figure">
              <img
                src={item.tombPhoto.src}
                alt={item.tombPhoto.alt}
                className="tomb-photo-img"
                loading="eager"
                decoding="async"
              />
              <figcaption className="tomb-photo-caption">
                <span>{item.tombPhoto.caption}</span>
                <span className="tomb-photo-credit">
                  Kaynak:{' '}
                  <a
                    href={item.tombPhoto.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.tombPhoto.attribution}
                  </a>
                </span>
              </figcaption>
            </figure>
          )}
        </div>

        <div className="detail-layout">
          <nav className="toc-nav" aria-label="Sayfa bölümleri">
            <p className="toc-title">Bölümler</p>
            <ul className="toc-list">
              {SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <button
                    type="button"
                    className="toc-btn"
                    aria-current={activeSection === sec.id ? 'true' : undefined}
                    onClick={() => scrollToSection(sec.id)}
                  >
                    {sec.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="monograph-body">
            <section id="biyografi" className="prose-section">
              <h2>Biyografisi</h2>
              {item.biography.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>

            <section id="musluman-olusu" className="prose-section">
              <h2>Müslüman Oluşu</h2>
              {item.conversionToIslam.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>

            <section id="menkibeler" className="prose-section">
              <h2>Anıları ve Menkıbeleri</h2>
              {item.memoriesAndLegends.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>

            <section id="hadis" className="prose-section">
              <h2>Hadis ve Rivayetlerdeki Yeri</h2>
              {item.hadithSection.totalInSources && (
                <div className="hadith-meta-line">{item.hadithSection.totalInSources}</div>
              )}
              <p>{item.hadithSection.overview}</p>

              {(() => {
                const raviList = item.hadithSection.narrations.filter(
                  (n) => n.relation === 'ravi'
                );
                const ilgiliList = item.hadithSection.narrations.filter(
                  (n) => n.relation === 'ilgili'
                );
                const hasBoth = raviList.length > 0 && ilgiliList.length > 0;
                const showRavi =
                  raviList.length > 0 && (hadithFilter === 'all' || hadithFilter === 'ravi');
                const showIlgili =
                  ilgiliList.length > 0 &&
                  (hadithFilter === 'all' || hadithFilter === 'ilgili');

                return (
                  <>
                    {hasBoth && (
                      <div
                        className="hadith-filter-bar"
                        role="group"
                        aria-label="Hadis türü filtresi"
                      >
                        <button
                          type="button"
                          className="filter-btn tabular"
                          aria-pressed={hadithFilter === 'all'}
                          onClick={() => setHadithFilter('all')}
                        >
                          Tümü ({item.hadithSection.narrations.length})
                        </button>
                        <button
                          type="button"
                          className="filter-btn tabular"
                          aria-pressed={hadithFilter === 'ravi'}
                          onClick={() => setHadithFilter('ravi')}
                        >
                          Râvisi olduğu hadisler ({raviList.length})
                        </button>
                        <button
                          type="button"
                          className="filter-btn tabular"
                          aria-pressed={hadithFilter === 'ilgili'}
                          onClick={() => setHadithFilter('ilgili')}
                        >
                          Hakkında ve ilgili hadisler ({ilgiliList.length})
                        </button>
                      </div>
                    )}

                    {showRavi && (
                      <div className="hadith-group">
                        <h3 className="hadith-subhead">
                          Râvisi olduğu hadisler ({raviList.length})
                        </h3>
                        {raviList.map((nar, idx) => (
                          <blockquote key={`ravi-${idx}`} className="hadith-quote">
                            <div className="hadith-topic">{nar.topic}</div>
                            <p>“{nar.text}”</p>
                            <footer className="hadith-cite">
                              <cite>{nar.source}</cite>
                            </footer>
                          </blockquote>
                        ))}
                      </div>
                    )}

                    {showIlgili && (
                      <div className="hadith-group">
                        <h3 className="hadith-subhead">
                          Hakkında ve konusuyla ilgili hadisler ({ilgiliList.length})
                        </h3>
                        {ilgiliList.map((nar, idx) => (
                          <blockquote key={`ilgili-${idx}`} className="hadith-quote">
                            <div className="hadith-topic">{nar.topic}</div>
                            <p>“{nar.text}”</p>
                            <footer className="hadith-cite">
                              <cite>{nar.source}</cite>
                            </footer>
                          </blockquote>
                        ))}
                      </div>
                    )}
                  </>
                );
              })()}

              {HADITH_ARCHIVE_META[item.id] && (
                <HadithArchivePanel
                  sahabeId={item.id}
                  sahabeShortName={item.shortName}
                  total={HADITH_ARCHIVE_META[item.id].total}
                  books={HADITH_ARCHIVE_META[item.id].books}
                />
              )}

              <p className="hadith-archive-note">
                {item.hadithSection.hadithSearchTerm ? (
                  <>
                    Tüm rivayetleri{' '}
                    <a
                      href="https://hadiskitaplari.com/hadis-arama-motoru"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      hadiskitaplari.com
                    </a>
                    ,{' '}
                    <a
                      href="https://ayethadisbul.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ayethadisbul.com
                    </a>
                    ,{' '}
                    <a
                      href="https://www.hadisveritabani.info/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      hadisveritabani.info
                    </a>{' '}
                    ve{' '}
                    <a
                      href="https://www.hakanaltin.com.tr/din/hadis.asp"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      hakanaltin.com.tr
                    </a>{' '}
                    üzerinden “{item.hadithSection.hadithSearchTerm}” ifadesiyle
                    tarayabilirsiniz.
                  </>
                ) : (
                  <>
                    Kütüb-i Sitte ve temel hadis metinlerini{' '}
                    <a
                      href="https://hadiskitaplari.com/hadis-arama-motoru"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      hadiskitaplari.com
                    </a>
                    ,{' '}
                    <a
                      href="https://ayethadisbul.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ayethadisbul.com
                    </a>
                    ,{' '}
                    <a
                      href="https://www.hadisveritabani.info/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      hadisveritabani.info
                    </a>{' '}
                    ve{' '}
                    <a
                      href="https://www.hakanaltin.com.tr/din/hadis.asp"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      hakanaltin.com.tr
                    </a>{' '}
                    üzerinden ayrıca inceleyebilirsiniz.
                  </>
                )}
              </p>
            </section>

            <section id="turbe-tarihcesi" className="prose-section">
              <h2>Türbenin Tarihçesi</h2>
              {item.tombHistory.summary.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {item.tombHistory.timeline && item.tombHistory.timeline.length > 0 && (
                <dl className="tomb-timeline">
                  {item.tombHistory.timeline.map((step, idx) => (
                    <div key={idx} className="tomb-timeline-row">
                      <dt className="tabular">{step.period}</dt>
                      <dd>{step.event}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {item.tombHistory.inscriptions && item.tombHistory.inscriptions.length > 0 && (
                <div className="tomb-inscriptions">
                  <h3 className="hadith-subhead">Tarihî Kitabeler ve Levhalar</h3>
                  {item.tombHistory.inscriptions.map((ins, idx) => (
                    <figure key={idx} className="inscription-block">
                      <div className="inscription-title">{ins.title}</div>
                      <blockquote className="inscription-verse">
                        {ins.lines.map((line, lineIdx) => (
                          <span key={lineIdx} className="inscription-line">
                            {line}
                          </span>
                        ))}
                      </blockquote>
                      {ins.attribution && (
                        <figcaption className="inscription-cite">{ins.attribution}</figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
            </section>

            <section id="harita" className="prose-section">
              <h2>İstanbul'daki Kabri ve Doğduğu Yer Haritası</h2>

              <div className="tablist" role="tablist" aria-label="Konum haritası seçimi">
                <button
                  type="button"
                  role="tab"
                  id={tombTabId}
                  className="tab-btn"
                  aria-selected={mapTab === 'tomb'}
                  onClick={() => setMapTab('tomb')}
                >
                  İstanbul'daki Kabri veya Makamı
                </button>
                <button
                  type="button"
                  role="tab"
                  id={birthTabId}
                  className="tab-btn"
                  aria-selected={mapTab === 'birth'}
                  onClick={() => setMapTab('birth')}
                >
                  Doğduğu Yer ({item.birthplace.name})
                </button>
              </div>

              <figure className="map-figure">
                <div className="map-frame">
                  <div
                    ref={mapContainerRef}
                    className="leaflet-wrapper-detail"
                    aria-label={
                      mapTab === 'tomb'
                        ? `${item.shortName} İstanbul konum haritası`
                        : `${item.shortName} doğum yeri haritası`
                    }
                  />
                </div>
                <figcaption className="map-meta-row">
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {mapTab === 'tomb' ? (
                      <>
                        <strong>Adres:</strong> {item.tombLocation.address}
                        {item.tombLocation.visitingNote && (
                          <div style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>
                            {item.tombLocation.visitingNote}
                          </div>
                        )}
                        {item.coordinateNote && (
                          <div style={{ marginTop: '0.25rem', color: 'var(--gold)' }}>
                            Koordinat notu: {item.coordinateNote}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <strong>Menşe:</strong> {item.birthplace.name}
                        {item.birthplace.region ? ` (${item.birthplace.region})` : ''}
                        <div style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>
                          İstanbul ile kuş uçuşu mesafe yaklaşık{' '}
                          <strong className="tabular">
                            {distanceKm.toLocaleString('tr-TR')} km
                          </strong>
                          .
                        </div>
                      </>
                    )}
                  </div>

                  <div className="map-actions-row">
                    <a
                      className="primary-btn"
                      href={googleMapsUrl(
                        item.tombLocation.lat,
                        item.tombLocation.lng,
                        item.shortName
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Kabri Google Haritalar'da aç
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    <a
                      className="secondary-btn"
                      href={googleMapsUrl(
                        item.birthplace.lat,
                        item.birthplace.lng,
                        item.birthplace.name
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Doğum yerini aç
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </figcaption>
              </figure>
            </section>

            <section id="kaynakca" className="prose-section">
              <h2>Kaynakça</h2>
              <ul className="sources-list">
                {item.sources.map((src, idx) => (
                  <li key={idx}>
                    <strong>{src.title}</strong>
                    {src.detail ? `, ${src.detail}` : ''}
                    {src.url && (
                      <>
                        {' '}
                        (
                        <a href={src.url} target="_blank" rel="noopener noreferrer">
                          çevrimiçi kaynak
                        </a>
                        )
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
