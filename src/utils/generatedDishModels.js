// Dish keys backed by procedural models generated with the img2threejs skill.
// Kept dependency-free so callers can decide whether to load the 3D viewer.
export function getGeneratedModelKey(dish) {
  const name = String(dish?.name || '').toLowerCase();
  if (name.includes('vada')) return 'vada';
  if (name.includes('dosa')) return 'dosa';
  if (name.includes('biryani')) return 'biryani';
  return null;
}
