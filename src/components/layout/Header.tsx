import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, PlusCircle, Heart } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <Link href="/" className={styles.logo}>
          Marketplace<span>.</span>
        </Link>

        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Rechercher un produit, un service..." />
        </div>

        <nav className={styles.nav}>
          <Link href="/boutique">Boutique</Link>
          <Link href="/services">Services</Link>
          <Link href="/ebooks">Ebooks</Link>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          
          <Link href="/vendre" className={styles.sellButton}>
            <PlusCircle size={18} />
            <span>Vendre</span>
          </Link>

          <Link href="/favoris" className={styles.iconButton}>
            <Heart size={20} />
          </Link>
          
          <Link href="/panier" className={styles.iconButton}>
            <ShoppingCart size={20} />
            <span className={styles.badge}>0</span>
          </Link>
          
          <Link href="/compte" className={styles.iconButton}>
            <User size={20} />
          </Link>
          
          <button className={styles.mobileMenu}>
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
