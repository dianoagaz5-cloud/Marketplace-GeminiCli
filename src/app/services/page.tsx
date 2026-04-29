import prisma from "@/lib/prisma";
import FavoriteButton from "@/components/shared/FavoriteButton";
import styles from "../boutique/Products.module.css";

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    include: { category: true, store: true }
  });

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <div className={styles.header}>
        <h1>Services Professionnels</h1>
        <p>Trouvez des experts pour vos projets au Bénin.</p>
      </div>

      <div className={styles.grid}>
        {services.map((service) => (
          <div key={service.id} className={styles.card}>
            <div className={styles.imageArea}>
              <div className={styles.favBtn}>
                <FavoriteButton targetId={service.id} type="SERVICE" />
              </div>
            </div>
            <div className={styles.info}>
              <span className={styles.category}>{service.category.name}</span>
              <h3>{service.name}</h3>
              <p className={styles.store}>Proposé par: {service.store.name}</p>
              <div className={styles.footer}>
                <span className={styles.price}>À partir de {service.basePrice.toLocaleString()} FCFA</span>
                <button className={styles.buyBtn}>Contacter</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
