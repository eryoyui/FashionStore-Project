import React, { useState } from 'react';
import { addItem } from '../../stores/cart';

interface Props {
  productId: string;
  name: string;
  price: number; // cents
  image?: string;
}

export default function AddToCartButton({ productId, name, price, image }: Props) {
  const [size, setSize] = useState<string>('M');
  const onAdd = () => {
    addItem({ id: productId, name, price, image, size }, 1);
  };
  return (
    <div className="flex items-center gap-2">
      <select
        value={size}
        onChange={(e) => setSize(e.target.value)}
        className="border border-brand-gray/20 rounded px-2 py-1 text-sm"
        aria-label="Selecciona talla"
      >
        {['S','M','L','XL'].map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <button onClick={onAdd} className="bg-brand-navy text-white rounded px-3 py-1.5 text-sm hover:bg-brand-navy/90">
        Añadir al Carrito
      </button>
    </div>
  );
}
