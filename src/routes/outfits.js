import { Router } from 'express';
import { v4 as uuid } from 'uuid';

const router = Router();

// Demo in-memory items
const demoOutfits = [
  { id: uuid(), title: 'Casual - Sunny Day', items: ['T-shirt', 'Jeans', 'Sneakers'] },
  { id: uuid(), title: 'Office - Mild', items: ['Shirt', 'Chinos', 'Loafers'] }
];

router.get('/', (_req, res) => {
  res.json({ outfits: demoOutfits });
});

router.post('/suggest', (req, res) => {
  const { weather = 'mild', occasion = 'casual', colors = [] } = req.body || {};

  const suggestion = {
    id: uuid(),
    title: `${occasion} - ${String(weather).toUpperCase()}`,
    items: occasion === 'formal'
      ? ['Blazer', 'Dress Shirt', 'Trousers', 'Oxfords']
      : ['T-shirt', 'Light Jacket', 'Jeans', 'Sneakers'],
    colors: Array.isArray(colors) ? colors : []
  };

  res.json({ suggestion });
});

export default router;
