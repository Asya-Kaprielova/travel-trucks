'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { getCamperById, getCamperReviews, createBookingRequest } from '@/services/api';
import { CamperDetailsEntity, CamperImageEntity, ReviewEntity } from '@/types/camper';
import styles from './camper-details.module.css';

export default function CamperDetailsPage() {
  const params = useParams();
  const camperId = params?.id as string;

  const [camper, setCamper] = useState<CamperDetailsEntity | null>(null);
  const [reviews, setReviews] = useState<ReviewEntity[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bookingDate: new Date().toISOString().split('T')[0],
  });

  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (camperId) {
      Promise.all([
        getCamperById(camperId),
        getCamperReviews(camperId).catch(() => [])
      ])
        .then(([camperData, reviewsData]) => {
          setCamper(camperData);
          setReviews(reviewsData);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Failed to load camper details or reviews:', err);
          setLoading(false);
        });
    }
  }, [camperId]);

  if (loading) {
    return <div className={styles.container}>Loading camper details...</div>;
  }

  if (!camper) {
    return <div className={styles.container}>Camper not found.</div>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMessage('');

    try {
      await createBookingRequest(camper.id, formData);
      setSuccessMessage(`Thank you, ${formData.name}! Your camper has been successfully booked.`);
      setFormData({ 
        name: '', 
        email: '', 
        bookingDate: new Date().toISOString().split('T')[0] 
      });
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const images = camper.gallery && camper.gallery.length > 0 
    ? camper.gallery.map((img: CamperImageEntity | string) => {
        if (typeof img === 'string') {
          return img;
        }
        return img.original || img.thumb || '';
      })
    : ['/hero-bg.jpg'];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{camper.name}</h1>
      <div className={styles.meta}>
        <span className={styles.rating}>
          ★ {camper.rating} ({reviews.length || camper.totalReviews || 0} Reviews)
        </span>
        <span className={styles.location}>📍 {camper.location}</span>
      </div>
      <div className={styles.price}>€{Number(camper.price).toFixed(2)}</div>

      <div className={styles.layoutGrid}>
        
        <div className={styles.leftColumn}>
          <div className={styles.gallerySection}>
            <div className={styles.mainImageWrapper}>
              <Image 
                src={images[activeImageIndex]} 
                alt={camper.name}
                width={630}
                height={310}
                className={styles.mainImage}
              />
            </div>
            <div className={styles.thumbsGrid}>
              {images.map((imgUrl, index) => (
                <div 
                  key={index} 
                  className={`${styles.thumbWrapper} ${activeImageIndex === index ? styles.thumbWrapperActive : ''}`}
                  onClick={() => setActiveImageIndex(index)}
                >
                  <Image src={imgUrl} alt="thumb" width={140} height={100} className={styles.thumbImage} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className={styles.sectionTitle}>Reviews</h3>
            <div className={styles.reviewsList}>
              {reviews && reviews.length > 0 ? (
                reviews.map((rev, index) => (
                  <div key={rev.id || index} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.avatar}>
                        {rev.reviewer_name?.[0] || 'U'}
                      </div>
                      <div>
                        <h4 className={styles.reviewerName}>{rev.reviewer_name}</h4>
                        <div className={styles.stars}>
                          {'★'.repeat(rev.reviewer_rating)}{'☆'.repeat(5 - rev.reviewer_rating)}
                        </div>
                      </div>
                    </div>
                    <p className={styles.reviewText}>{rev.comment}</p>
                  </div>
                ))
              ) : (
                <p>No reviews available.</p>
              )}
            </div>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <p className={styles.description}>{camper.description}</p>

          <div className={styles.featuresList}>
            {Object.entries(camper)
              .filter(([_, value]) => typeof value === 'boolean' && value === true)
              .map(([key], index) => (
                <span key={index} className={styles.featureTag}>
                  {key}
                </span>
              ))}
          </div>

          <div className={styles.detailsCard}>
            <h3 className={styles.sectionTitle}>Vehicle details</h3>
            <div className={styles.specsList}>
              <div className={styles.specRow}>
                <span className={styles.specLabel}>Form</span>
                <span>{camper.form}</span>
              </div>
              <div className={styles.specRow}>
                <span className={styles.specLabel}>Length</span>
                <span>{camper.length}</span>
              </div>
              <div className={styles.specRow}>
                <span className={styles.specLabel}>Width</span>
                <span>{camper.width}</span>
              </div>
              <div className={styles.specRow}>
                <span className={styles.specLabel}>Height</span>
                <span>{camper.height}</span>
              </div>
              <div className={styles.specRow}>
                <span className={styles.specLabel}>Tank</span>
                <span>{camper.tank}</span>
              </div>
              <div className={styles.specRow}>
                <span className={styles.specLabel}>Consumption</span>
                <span>{camper.consumption}</span>
              </div>
            </div>
          </div>

          <div className={styles.bookingCard}>
            <h3 className={styles.bookingTitle}>Book your campervan now</h3>
            <p className={styles.bookingSubtitle}>Stay connected! We are always ready to help you.</p>

            {successMessage ? (
              <div style={{ 
                padding: '16px', 
                backgroundColor: '#edf7ed', 
                color: '#1e4620', 
                borderRadius: '10px', 
                marginTop: '16px',
                fontSize: '14px',
                border: '1px solid #c8e6c9'
              }}>
                {successMessage}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <input 
                  type="text" 
                  placeholder="Name*" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={styles.input}
                />
                <input 
                  type="email" 
                  placeholder="Email*" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={styles.input}
                />
                <button type="submit" disabled={submitting} className={styles.submitButton}>
                  {submitting ? 'Sending...' : 'Send'}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}