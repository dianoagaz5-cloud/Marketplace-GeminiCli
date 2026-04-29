import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import styles from './Cart.module.css';

export default function CartPage() {
  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h1 className={styles.title}>Mon Panier</h1>

      <div className={styles.empty}>
        <div className={styles.iconBox}>
          <ShoppingBag size={48} />
        </div>
        <h2>Votre panier est vide</h2>
        <p>Il semblerait que vous n'ayez pas encore ajouté d'articles à votre panier.</p>
        <Link href="/boutique" className={styles.btn}>
          <span>Découvrir nos produits</span>
          <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
