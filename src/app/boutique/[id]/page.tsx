import prisma from "@/lib/prisma";
import FavoriteButton from "@/components/shared/FavoriteButton";
import { ShoppingCart, Phone, MapPin, Check } from "lucide-react";
import styles from "./ProductDetail.module.css";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
    include: { store: true, category: true }
  });

  if (!product) notFound();

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className={styles.grid}>
        <div className={styles.imageGallery}>
          <div className={styles.mainImage}>
            <div className={styles.favBtn}>
              <FavoriteButton targetId={product.id} type="PRODUCT" />
            </div>
          </div>
        </div>

        <div className={styles.details}>
          <div className={styles.badge}>{product.category.name}</div>
          <h1 className={styles.title}>{product.name}</h1>
          
          <div className={styles.priceRow}>
            <span className={styles.price}>{product.price.toLocaleString()} FCFA</span>
            <span className={styles.stock}>
              {product.stock > 0 ? (
                <><Check size={16} /> En stock ({product.stock})</>
              ) : "Rupture de stock"}
            </span>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.actions}>
            <button className={styles.cartBtn}>
              <ShoppingCart size={20} />
              <span>Ajouter au panier</span>
            </button>
          </div>

          <div className={styles.storeCard}>
            <h3>Vendu par</h3>
            <div className={styles.storeInfo}>
              <div className={styles.storeAvatar}>{product.store.name[0]}</div>
              <div>
                <h4>{product.store.name}</h4>
                <div className={styles.storeMeta}>
                  <span><MapPin size={14} /> {product.store.address}</span>
                  <span><Phone size={14} /> {product.store.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
