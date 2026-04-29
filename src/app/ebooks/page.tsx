import prisma from "@/lib/prisma";
import FavoriteButton from "@/components/shared/FavoriteButton";
import styles from "../boutique/Products.module.css";

export default async function EbooksPage() {
  const ebooks = await prisma.digitalProduct.findMany({
    include: { category: true, store: true }
  });

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <div className={styles.header}>
        <h1>Ebooks & Formations</h1>
        <p>Apprenez et progressez avec nos contenus numériques.</p>
      </div>

      <div className={styles.grid}>
        {ebooks.map((ebook) => (
          <div key={ebook.id} className={styles.card}>
            <div className={styles.imageArea}>
              <div className={styles.favBtn}>
                <FavoriteButton targetId={ebook.id} type="DIGITAL" />
              </div>
            </div>
            <div className={styles.info}>
              <span className={styles.category}>{ebook.category.name}</span>
              <h3>{ebook.name}</h3>
              <p className={styles.store}>Auteur: {ebook.store.name}</p>
              <div className={styles.footer}>
                <span className={styles.price}>{ebook.price.toLocaleString()} FCFA</span>
                <button className={styles.buyBtn}>Télécharger</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
