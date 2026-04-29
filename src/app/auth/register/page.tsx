'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { registerUser } from '@/lib/actions/auth';
import styles from '../login/Auth.module.css';

export default function RegisterPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setError('');
    setLoading(true);
    
    const result = await registerUser(formData);
    
    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push('/auth/login?registered=true');
    }
  }

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h2>Créer un compte</h2>
        <p>Rejoignez la plus grande marketplace du Bénin</p>

        {error && <div className={styles.errorMessage}>{error}</div>}

        <form action={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Nom complet</label>
            <input name="name" type="text" placeholder="Jean Dupont" required />
          </div>
          
          <div className={styles.field}>
            <label>Email</label>
            <input name="email" type="email" placeholder="votre@email.com" required />
          </div>

          <div className={styles.field}>
            <label>Je souhaite</label>
            <select name="role" className={styles.select} required>
              <option value="CLIENT">Acheter des produits</option>
              <option value="VENDOR">Vendre des produits/services</option>
            </select>
          </div>

          <div className={styles.field}>
            <label>Mot de passe</label>
            <input name="password" type="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? 'Création en cours...' : 'S\'inscrire'}
          </button>
        </form>

        <div className={styles.footer}>
          Déjà un compte ? <Link href="/auth/login">Se connecter</Link>
        </div>
      </div>
    </div>
  );
}
