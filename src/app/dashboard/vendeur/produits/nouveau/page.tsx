'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createProduct, getCategories } from '@/lib/actions/product';
import styles from './NewProduct.module.css';

export default function NewProductPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function load() {
      const cats = await getCategories();
      setCategories(cats);
    }
    load();
  }, []);

  async function handleSubmit(formData: FormData) {
    setError('');
    setLoading(true);
    
    const result = await createProduct(formData);
    
    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push('/dashboard/vendeur/produits');
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Ajouter un produit</h1>
        <p>Remplissez les informations ci-dessous pour publier un nouveau produit.</p>
      </div>

      {error && <div className={styles.errorMessage}>{error}</div>}

      <form action={handleSubmit} className={styles.form}>
        <div className={styles.mainGrid}>
          <div className={styles.leftCol}>
            <div className={styles.card}>
              <div className={styles.field}>
                <label>Nom du produit</label>
                <input name="name" type="text" placeholder="Ex: iPhone 15 Pro" required />
              </div>
              
              <div className={styles.field}>
                <label>Description détaillée</label>
                <textarea name="description" placeholder="Caractéristiques, état, garantie..." required rows={8}></textarea>
              </div>
            </div>

            <div className={styles.card}>
              <h3>Images du produit</h3>
              <p>Ajoutez jusqu'à 5 images de haute qualité.</p>
              <div className={styles.uploadPlaceholder}>
                <span>Cliquez pour uploader (Simulé)</span>
              </div>
            </div>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.card}>
              <div className={styles.field}>
                <label>Prix (FCFA)</label>
                <input name="price" type="number" placeholder="500 000" required />
              </div>

              <div className={styles.field}>
                <label>Stock disponible</label>
                <input name="stock" type="number" placeholder="10" required />
              </div>

              <div className={styles.field}>
                <label>Catégorie</label>
                <select name="categoryId" required className={styles.select}>
                  <option value="">Sélectionnez une catégorie</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.actions}>
              <button type="button" onClick={() => router.back()} className={styles.cancelBtn}>Annuler</button>
              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? 'Publication...' : 'Publier le produit'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
