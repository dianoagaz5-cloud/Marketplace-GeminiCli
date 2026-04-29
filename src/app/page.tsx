import Hero from "@/components/home/Hero";
import prisma from "@/lib/prisma";
import FavoriteButton from "@/components/shared/FavoriteButton";
import styles from "./page.module.css";

export default async function Home() {
  const categories = await prisma.category.findMany({ take: 6 });
  const products = await prisma.product.findMany({ 
    take: 4, 
    include: { category: true },
    where: { isPublished: true }
  });

  return (
    <div className={styles.main}>
      <Hero />
      
      <section className={styles.categories}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Explorez par catégorie</h2>
            <p className={styles.sectionSubtitle}>Trouvez ce dont vous avez besoin parmi nos sélections</p>
          </div>
          
          <div className={styles.categoryGrid}>
            {categories.map((cat, i) => (
              <div key={i} className={styles.categoryCard}>
                <h3>{cat.name}</h3>
                <span>{cat.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.featured}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Ventes Flash</h2>
            <div className={styles.timer}>Finit dans: <span>12h 45m 30s</span></div>
          </div>
          
          <div className={styles.productGrid}>
            {products.map((p) => (
              <div key={p.id} className={styles.productCard}>
                <div className={styles.productImage}>
                  <div className={styles.favBtn}>
                    <FavoriteButton targetId={p.id} type="PRODUCT" />
                  </div>
                </div>
                <div className={styles.productInfo}>
                  <span className={styles.brand}>{p.category.name}</span>
                  <h3>{p.name}</h3>
                  <div className={styles.priceRow}>
                    <span className={styles.price}>{p.price.toLocaleString()} FCFA</span>
                    <span className={styles.oldPrice}>{(p.price * 1.2).toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
            ))}
            
            {products.length === 0 && [1,2,3,4].map(i => (
              <div key={i} className={styles.productCard}>
                <div className={styles.productImage}></div>
                <div className={styles.productInfo}>
                  <span className={styles.brand}>Catégorie</span>
                  <h3>Produit Exemple</h3>
                  <div className={styles.priceRow}>
                    <span className={styles.price}>10 000 FCFA</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
