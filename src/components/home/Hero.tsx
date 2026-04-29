import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Achetez et vendez <br />
            <span>facilement</span> au Bénin
          </h1>
          <p className={styles.subtitle}>
            La première marketplace multi-vendeurs dédiée aux produits physiques, 
            services et ebooks. Paiement sécurisé via Mobile Money.
          </p>
          <div className={styles.actions}>
            <Link href="/boutique" className={styles.primaryBtn}>
              Explorer la boutique
            </Link>
            <Link href="/vendre" className={styles.secondaryBtn}>
              Devenir vendeur
            </Link>
          </div>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <strong>+10k</strong>
              <span>Produits</span>
            </div>
            <div className={styles.statItem}>
              <strong>+500</strong>
              <span>Vendeurs</span>
            </div>
            <div className={styles.statItem}>
              <strong>24/7</strong>
              <span>Support local</span>
            </div>
          </div>
        </div>
        <div className={styles.visual}>
          {/* We'll use a stylized CSS shape for now as a minimalist placeholder */}
          <div className={styles.blob}></div>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.avatar}></div>
              <div>
                <div className={styles.line}></div>
                <div className={styles.lineSmall}></div>
              </div>
            </div>
            <div className={styles.cardBody}></div>
            <div className={styles.cardFooter}>
              <span>5 000 FCFA</span>
              <button>Acheter</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
