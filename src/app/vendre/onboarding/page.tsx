'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createStore } from '@/lib/actions/store';
import styles from './Onboarding.module.css';

export default function OnboardingPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setError('');
    setLoading(true);
    
    const result = await createStore(formData);
    
    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push('/dashboard/vendeur');
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Configurez votre boutique</h2>
        <p>Parlez-nous un peu de votre activité pour commencer à vendre.</p>

        {error && <div className={styles.errorMessage}>{error}</div>}

        <form action={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Nom de la boutique</label>
            <input name="name" type="text" placeholder="Ma Boutique Bénin" required />
          </div>
          
          <div className={styles.field}>
            <label>Description</label>
            <textarea name="description" placeholder="Décrivez ce que vous vendez..." required rows={4}></textarea>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>Téléphone professionnel (+229)</label>
              <input name="phone" type="tel" placeholder="01 00 00 00 00" required />
            </div>
            
            <div className={styles.field}>
              <label>Adresse (Ville/Quartier)</label>
              <input name="address" type="text" placeholder="Cotonou, Fidjrossè" required />
            </div>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? 'Création...' : 'Ouvrir ma boutique'}
          </button>
        </form>
      </div>
    </div>
  );
}
