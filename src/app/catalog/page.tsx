'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getCampers, GetCampersParams } from '@/services/api';
import { CamperListItemDto, CamperImageEntity } from '@/types/camper';
import styles from './catalog.module.css';

export default function CatalogPage() {
  const [allCampers, setAllCampers] = useState<CamperListItemDto[]>([]);
  const [page, setPage] = useState(1);
  const [visibleCount, setVisibleCount] = useState(4); // Скільки штук показуємо на екрані зараз
  const [loading, setLoading] = useState(true);
  const [hasMoreServerData, setHasMoreServerData] = useState(true);
  
  const [location, setLocation] = useState('');
  const [form, setForm] = useState('');
  const [engine, setEngine] = useState('');
  const [transmission, setTransmission] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadInitial() {
      try {
        const response = await getCampers({ page: 1 });
        const items = Array.isArray(response) 
          ? response 
          : (response as unknown as { campers?: CamperListItemDto[] }).campers || [];
        
        if (isMounted) {
          setAllCampers(items);
          if (items.length === 0) {
            setHasMoreServerData(false);
          }
        }
      } catch (err) {
        console.error('Failed to load catalog:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadInitial();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setPage(1);
    setVisibleCount(4);
    
    const params: GetCampersParams = { page: 1 };
    if (location) params.location = location;
    if (form) params.form = form;
    if (engine) params.engine = engine;
    if (transmission) params.transmission = transmission;

    try {
      const response = await getCampers(params);
      const items = Array.isArray(response) 
        ? response 
        : (response as unknown as { campers?: CamperListItemDto[] }).campers || [];
      
      setAllCampers(items);
      setHasMoreServerData(items.length > 0);
    } catch (err) {
      console.error('Failed to filter catalog:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = async () => {
    setLocation('');
    setForm('');
    setEngine('');
    setTransmission('');
    setLoading(true);
    setPage(1);
    setVisibleCount(4);

    try {
      const response = await getCampers({ page: 1 });
      const items = Array.isArray(response) 
        ? response 
        : (response as unknown as { campers?: CamperListItemDto[] }).campers || [];
      
      setAllCampers(items);
      setHasMoreServerData(items.length > 0);
    } catch (err) {
      console.error('Failed to reset filters:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    const nextVisibleCount = visibleCount + 4;

    if (nextVisibleCount > allCampers.length && hasMoreServerData) {
      const nextPage = page + 1;
      const params: GetCampersParams = { page: nextPage };
      if (location) params.location = location;
      if (form) params.form = form;
      if (engine) params.engine = engine;
      if (transmission) params.transmission = transmission;

      try {
        const response = await getCampers(params);
        const items = Array.isArray(response) 
          ? response 
          : (response as unknown as { campers?: CamperListItemDto[] }).campers || [];

        if (items.length === 0) {
          setHasMoreServerData(false);
        } else {
          setAllCampers((prev) => [...prev, ...items]);
          setPage(nextPage);
        }
      } catch (err) {
        console.error('Failed to fetch next page:', err);
      }
    }

    setVisibleCount(nextVisibleCount);
  };

  const displayedCampers = allCampers.slice(0, visibleCount);
  
  const hasMore = visibleCount < allCampers.length || hasMoreServerData;

  return (
    <div className={styles.container}>
      <div className={styles.catalogLayout}>
        
        <aside className={styles.filtersSidebar}>
          <form onSubmit={handleSearch} className={styles.filterForm}>
            
            <div className={styles.filterGroup}>
              <label className={styles.locationLabel}>Location</label>
              <input 
                type="text" 
                placeholder="Kyiv" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={styles.locationInput}
              />
            </div>

            <div className={styles.filterGroup} style={{ gap: '24px' }}>
              <span className={styles.filtersTitle}>Filters</span>

              <div className={styles.filterGroup}>
                <label className={styles.filterSectionTitle}>Camper form</label>
                <div className={styles.radioList}>
                  {[
                    { id: 'alcove', label: 'Alcove' },
                    { id: 'panel_van', label: 'Panel Van' },
                    { id: 'integrated', label: 'Integrated' },
                    { id: 'semi_integrated', label: 'Semi Integrated' },
                  ].map((item) => (
                    <label key={item.id} className={styles.radioLabel}>
                      <input 
                        type="radio" 
                        name="form"
                        checked={form === item.id}
                        onChange={() => setForm(item.id)}
                        className={styles.radioInput}
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.filterSectionTitle}>Engine</label>
                <div className={styles.radioList}>
                  {[
                    { id: 'diesel', label: 'Diesel' },
                    { id: 'petrol', label: 'Petrol' },
                    { id: 'hybrid', label: 'Hybrid' },
                    { id: 'electric', label: 'Electric' },
                  ].map((item) => (
                    <label key={item.id} className={styles.radioLabel}>
                      <input 
                        type="radio" 
                        name="engine"
                        checked={engine === item.id}
                        onChange={() => setEngine(item.id)}
                        className={styles.radioInput}
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.filterSectionTitle}>Transmission</label>
                <div className={styles.radioList}>
                  {[
                    { id: 'automatic', label: 'Automatic' },
                    { id: 'manual', label: 'Manual' },
                  ].map((item) => (
                    <label key={item.id} className={styles.radioLabel}>
                      <input 
                        type="radio" 
                        name="transmission"
                        checked={transmission === item.id}
                        onChange={() => setTransmission(item.id)}
                        className={styles.radioInput}
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.buttonsGroup}>
              <button type="submit" className={styles.searchButton}>
                Search
              </button>
              <button type="button" onClick={handleClearFilters} className={styles.clearButton}>
                ✕ Clear filters
              </button>
            </div>
          </form>
        </aside>

        <main className={styles.mainContent}>
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '20px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                border: '4px solid #E44848',
                borderTop: '4px solid transparent',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#101828', marginBottom: '8px' }}>Loading tracks...</h3>
                <p style={{ fontSize: '14px', color: '#475467' }}>Please wait while we fetch the best travel trucks for you</p>
              </div>
              <style jsx>{`
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}</style>
            </div>
          ) : displayedCampers.length === 0 ? (
            <div className={styles.statusText}>No campers found matching your criteria.</div>
          ) : (
            <>
              <div className={styles.grid}>
                {displayedCampers.map((camper) => {
                  const rawImg = camper.coverImage || '/hero-bg.jpg';
                  const imageUrl = typeof rawImg === 'string' 
                    ? rawImg 
                    : (rawImg as CamperImageEntity)?.original || (rawImg as CamperImageEntity)?.thumb || '/hero-bg.jpg';

                  return (
                    <div key={camper.id} className={styles.card}>
                      <div className={styles.imageWrapper}>
                        <Image 
                          src={imageUrl} 
                          alt={camper.name} 
                          fill
                          className={styles.cardImage}
                        />
                      </div>

                      <div className={styles.cardContent}>
                        <div>
                          <div className={styles.cardHeader}>
                            <h2 className={styles.cardTitle}>{camper.name}</h2>
                            <span className={styles.cardPrice}>€{Number(camper.price).toFixed(2)}</span>
                          </div>

                          <div className={styles.cardMeta}>
                            <span>★ {camper.rating}</span>
                            <span>📍 {camper.location}</span>
                          </div>

                          <p className={styles.cardDescription}>
                            {camper.description}
                          </p>
                        </div>

                        <Link href={`/catalog/${camper.id}`} className={styles.detailsButton}>
                          Show more
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

              {hasMore && (
                <div className={styles.loadMoreContainer}>
                  <button type="button" onClick={handleLoadMore} className={styles.loadMoreButton}>
                    Load more
                  </button>
                </div>
              )}
            </>
          )}
        </main>

      </div>
    </div>
  );
}