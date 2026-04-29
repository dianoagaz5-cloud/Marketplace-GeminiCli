'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { toggleFavorite } from '@/lib/actions/favorite';
import styles from './FavoriteButton.module.css';

interface FavoriteButtonProps {
  targetId: string;
  type: 'PRODUCT' | 'SERVICE' | 'DIGITAL';
  initialIsFavorite?: boolean;
}

export default function FavoriteButton({ targetId, type, initialIsFavorite = false }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [loading, setLoading] = useState(false);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (loading) return;
    
    setLoading(true);
    const result = await toggleFavorite(targetId, type);
    
    if (result.success) {
      setIsFavorite(result.action === 'added');
    }
    setLoading(false);
  };

  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      className={`${styles.button} ${isFavorite ? styles.active : ''}`}
      onClick={handleToggle}
      disabled={loading}
    >
      <Heart 
        size={20} 
        fill={isFavorite ? 'currentColor' : 'none'} 
        className={isFavorite ? styles.heartActive : ''}
      />
    </motion.button>
  );
}
