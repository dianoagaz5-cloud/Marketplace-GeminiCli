import prisma from "@/lib/prisma";
import FavoriteButton from "@/components/shared/FavoriteButton";
import styles from "./Products.module.css";

export default async function BoutiquePage() {
  const products = await prisma.product.findMany({
    include: { category: true, store: true },
    where: { isPublished: true }
  });

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <div className={styles.header}>
        <h1>Boutique</h1>
        <p>Découvrez les meilleurs produits physiques au Bénin.</p>
      </div>

      <div className={styles.grid}>
        {products.map((product) => (
          <div key={product.id} className={styles.card}>
            <div className={styles.imageArea}>
              <div className={styles.favBtn}>
                <FavoriteButton targetId={product.id} type="PRODUCT" />
              </div>
            </div>
            <div className={styles.info}>
              <span className={styles.category}>{product.category.name}</span>
              <h3>{product.name}</h3>
              <p className={styles.store}>Vendu par: {product.store.name}</p>
              <div className={styles.footer}>
                <span className={styles.price}>{product.price.toLocaleString()} FCFA</span>
                <button className={styles.buyBtn}>Acheter</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
