import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            Marketplace<span>.</span>
          </Link>
          <p className={styles.description}>
            La plateforme de confiance pour acheter et vendre au Bénin. 
            Produits physiques, services professionnels et ebooks.
          </p>
        </div>

        <div>
          <h4 className={styles.title}>Navigation</h4>
          <ul className={styles.links}>
            <li><Link href="/boutique">Boutique</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/ebooks">Ebooks</Link></li>
            <li><Link href="/vendeurs">Vendeurs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className={styles.title}>Support</h4>
          <ul className={styles.links}>
            <li><Link href="/aide">Centre d'aide</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/conditions">Conditions d'utilisation</Link></li>
            <li><Link href="/confidentialite">Confidentialité</Link></li>
          </ul>
        </div>

        <div>
          <h4 className={styles.title}>Contact Bénin</h4>
          <ul className={styles.contactInfo}>
            <li>Cotonou, Quartier Haie Vive</li>
            <li>Abomey-Calavi, Zone Zopah</li>
            <li>Email: support@marketbenin.bj</li>
            <li>Tel: +229 01 00 00 00 00</li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomContent}`}>
          <p>&copy; {currentYear} Marketplace d'Abord. Tous droits réservés.</p>
          <div className={styles.payments}>
            <span>MTN MoMo</span>
            <span>Moov Money</span>
            <span>Celtiis Cash</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
