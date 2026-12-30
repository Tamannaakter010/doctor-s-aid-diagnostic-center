'use client';
import { useCart } from '@/hooks/useCart';

export default function AddToCart({ test }) {
  const { items, addItem } = useCart();
  const id = test._id ?? test.id;
  const added = items.some((i) => i._id === id);

  return (
    <button
      type="button"
      onClick={() => addItem({ ...test, _id: id })}
      disabled={added}
      className="rounded bg-red-600 px-3 py-1 text-white disabled:opacity-60"
    >
      {added ? 'Added' : 'Add to cart'}
    </button>
  );
}