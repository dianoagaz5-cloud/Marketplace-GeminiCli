import Link from 'next/link';
import { Plus, MoreVertical, Edit, Trash2, ExternalLink } from 'lucide-react';
import { auth } from '@/auth';
import { getStoreByUserId } from '@/lib/actions/store';
import { getProductsByStoreId } from '@/lib/actions/product';
import styles from './Products.module.css';

export default async function ProductsPage() {
  const session = await auth();
  const store = await getStoreByUserId(session?.user?.id as string);
  const products = store ? await getProductsByStoreId(store.id) : [];

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1>Mes produits</h1>
          <p>Gérez votre inventaire et vos publications.</p>
        </div>
        <Link href="/dashboard/vendeur/produits/nouveau" className={styles.addBtn}>
          <Plus size={20} />
          <span>Ajouter un produit</span>
        </Link>
      </div>

      <div className={styles.card}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Produit</th>
                <th>Catégorie</th>
                <th>Prix</th>
                <th>Stock</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className={styles.empty}>
                    Aucun produit trouvé. Commencez par en ajouter un !
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className={styles.productCell}>
                        <div className={styles.imgPlaceholder}></div>
                        <span>{p.name}</span>
                      </div>
                    </td>
                    <td>{p.category.name}</td>
                    <td>{p.price.toLocaleString()} FCFA</td>
                    <td>{p.stock}</td>
                    <td>
                      <span className={p.isPublished ? styles.badgeActive : styles.badgeDraft}>
                        {p.isPublished ? 'En ligne' : 'Brouillon'}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actions}>
                        <button className={styles.iconBtn}><Edit size={16} /></button>
                        <button className={styles.iconBtn}><Trash2 size={16} /></button>
                        <button className={styles.iconBtn}><ExternalLink size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
