import FavoriteButton from "@/components/shared/FavoriteButton";
import styles from "./page.module.css";
import { getFavorites } from "@/lib/actions/favorite";

export default async function FavoritesPage() {
  const favorites = await getFavorites();

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className={styles.header}>
        <h1>Mes Favoris</h1>
        <p>Retrouvez ici tous les produits, services et ebooks que vous avez aimés.</p>
      </div>

      {favorites.length === 0 ? (
        <div className={styles.empty}>
          <h3>Votre liste de favoris est vide</h3>
          <p>Explorez la marketplace pour ajouter des articles à vos coups de cœur.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {favorites.map((fav) => {
            const item = fav.product || fav.service || fav.digitalProduct;
            if (!item) return null;
            
            const type = fav.product ? 'PRODUCT' : fav.service ? 'SERVICE' : 'DIGITAL';

            return (
              <div key={fav.id} className={styles.card}>
                <div className={styles.imageArea}>
                  <div className={styles.favBtn}>
                    <FavoriteButton targetId={item.id} type={type} initialIsFavorite={true} />
                  </div>
                </div>
                <div className={styles.info}>
                  <span className={styles.type}>{type}</span>
                  <h3>{item.name}</h3>
                  <span className={styles.price}>
                    {'basePrice' in item ? item.basePrice : 'price' in item ? item.price : 0} FCFA
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
