import { ShoppingBag, Users, Star, Wallet } from 'lucide-react';
import styles from './Dashboard.module.css';

export default function VendorDashboard() {
  const stats = [
    { label: 'Ventes totales', value: '125 000 FCFA', icon: Wallet, color: '#f0fdf4', iconColor: '#15803d' },
    { label: 'Commandes', value: '12', icon: ShoppingBag, color: '#eff6ff', iconColor: '#1d4ed8' },
    { label: 'Visiteurs', value: '450', icon: Users, color: '#faf5ff', iconColor: '#7e22ce' },
    { label: 'Note moyenne', value: '4.8/5', icon: Star, color: '#fffbeb', iconColor: '#b45309' },
  ];

  return (
    <div>
      <div className={styles.header}>
        <h1>Tableau de bord</h1>
        <p>Bienvenue sur votre espace vendeur Marketplace.</p>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat, i) => (
          <div key={i} className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: stat.color, color: stat.iconColor }}>
              <stat.icon size={24} />
            </div>
            <div className={styles.statInfo}>
              <span>{stat.label}</span>
              <h3>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.recentOrders}>
        <div className={styles.cardHeader}>
          <h2>Commandes récentes</h2>
          <button>Voir tout</button>
        </div>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Client</th>
                <th>Date</th>
                <th>Montant</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#1234</td>
                <td>Koffi Mensah</td>
                <td>29 Avril 2026</td>
                <td>15 000 FCFA</td>
                <td><span className={styles.badge}>Livré</span></td>
              </tr>
              <tr>
                <td>#1233</td>
                <td>Awa Traoré</td>
                <td>28 Avril 2026</td>
                <td>45 000 FCFA</td>
                <td><span className={`${styles.badge} ${styles.pending}`}>En cours</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
