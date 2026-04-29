import Link from 'next/link';
import { LayoutDashboard, Package, Briefcase, FileText, MessageSquare, BarChart3, Settings } from 'lucide-react';
import styles from './DashboardSidebar.module.css';

const menuItems = [
  { icon: LayoutDashboard, label: 'Tableau de bord', href: '/dashboard/vendeur' },
  { icon: Package, label: 'Produits', href: '/dashboard/vendeur/produits' },
  { icon: Briefcase, label: 'Services', href: '/dashboard/vendeur/services' },
  { icon: FileText, label: 'Ebooks', href: '/dashboard/vendeur/ebooks' },
  { icon: MessageSquare, label: 'Messages', href: '/dashboard/vendeur/messages' },
  { icon: BarChart3, label: 'Statistiques', href: '/dashboard/vendeur/stats' },
  { icon: Settings, label: 'Paramètres', href: '/dashboard/vendeur/parametres' },
];

export default function DashboardSidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.top}>
        <div className={styles.storeInfo}>
          <div className={styles.avatar}>M</div>
          <div>
            <h4>Ma Boutique</h4>
            <span>Vendeur Pro</span>
          </div>
        </div>
      </div>

      <nav className={styles.nav}>
        {menuItems.map((item, i) => (
          <Link key={i} href={item.href} className={styles.navLink}>
            <item.icon size={20} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className={styles.footer}>
        <Link href="/">Retour au site</Link>
      </div>
    </aside>
  );
}
