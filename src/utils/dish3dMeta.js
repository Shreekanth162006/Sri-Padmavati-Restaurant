/**
 * Maps any menu item to a complete 3D food model preset, authentic food colors,
 * vessel type, and true-to-scale metric dimensions.
 */
export function getDish3DMeta(dish) {
  if (!dish) {
    return {
      preset: 'curry-bowl',
      variant: 'rich-gravy',
      vessel: '18 × 18 cm Stoneware Bowl',
      dimensions: '24 × 24 × 10 cm',
      primaryColor: [0.84, 0.42, 0.16],
      secondaryColor: [0.95, 0.91, 0.82],
      garnishColor: [0.18, 0.52, 0.22],
      accentNote: 'Crafted plating with authentic garnishing',
    };
  }

  const name = (dish.name || '').toLowerCase();
  const cat = (dish.category || '').toLowerCase();

  // 1. Thali / Full Meals
  if (
    cat === 'meals' ||
    name.includes('thali') ||
    name.includes('meals') ||
    name.includes('feast') ||
    name.includes('yatri')
  ) {
    return {
      preset: 'thali-feast',
      variant: name.includes('mini') ? 'mini' : 'royal',
      vessel: '32 × 24 cm Royal Banana Leaf Thali',
      dimensions: '32 × 24 × 8 cm',
      primaryColor: [0.96, 0.95, 0.9],
      secondaryColor: [0.82, 0.45, 0.16],
      garnishColor: [0.18, 0.48, 0.22],
      accentNote: 'Complete banana-leaf spread with rice, 5 katoris, papad & sweet',
    };
  }

  // 2. Vada
  if (name.includes('vada') || name.includes('vadai')) {
    return {
      preset: 'vada-plate',
      variant: name.includes('dahi') || name.includes('curd') ? 'curd' : 'crispy',
      vessel: '22 cm Traditional Tiffin Plate',
      dimensions: '22 × 22 × 6 cm',
      primaryColor: name.includes('dahi') || name.includes('curd') ? [0.95, 0.93, 0.87] : [0.74, 0.45, 0.16],
      secondaryColor: [0.78, 0.36, 0.12],
      garnishColor: [0.15, 0.46, 0.2],
      accentNote: 'Crispy golden lentil rings served with coconut chutney & sambar',
    };
  }

  // 3. Idli
  if (name.includes('idli') || name.includes('idly')) {
    const isPodi = name.includes('podi') || name.includes('ghee');
    return {
      preset: 'idli-plate',
      variant: isPodi ? 'podi' : 'steamed',
      vessel: '22 cm Traditional Tiffin Plate',
      dimensions: '22 × 22 × 6 cm',
      primaryColor: isPodi ? [0.86, 0.44, 0.18] : [0.97, 0.96, 0.92],
      secondaryColor: [0.95, 0.94, 0.88],
      garnishColor: [0.18, 0.48, 0.22],
      accentNote: isPodi
        ? 'Steamed pillows tossed in spiced podi & pure cow ghee'
        : 'Soft steamed rice cakes with fresh coconut chutney & hot sambar',
    };
  }

  // 4. Dosa & Uthappam
  if (cat === 'dosa' || name.includes('dosa') || name.includes('dosai') || name.includes('uthappam') || name.includes('roast')) {
    const isUthappam = name.includes('uthappam');
    return {
      preset: 'dosa-platter',
      variant: isUthappam ? 'uthappam' : 'cone',
      vessel: '28 cm Banana Leaf & Steel Platter',
      dimensions: '28 × 28 × 7 cm',
      primaryColor: [0.83, 0.56, 0.21],
      secondaryColor: [0.92, 0.74, 0.26],
      garnishColor: [0.22, 0.54, 0.24],
      accentNote: isUthappam
        ? 'Thick golden-spotted uthappam with fresh vegetable toppings'
        : 'Crisp ghee-roasted dosa served with coconut chutney & sambar',
    };
  }

  // 5. Pasta & Noodles
  if (name.includes('pasta') || name.includes('penne') || name.includes('noodle') || name.includes('macaroni')) {
    const isWhite = name.includes('alfredo') || name.includes('white') || name.includes('cheese');
    const isHakka = name.includes('noodle');
    return {
      preset: 'pasta-noodles',
      variant: isHakka ? 'noodles' : 'penne',
      vessel: '18 × 18 cm Stoneware Bowl',
      dimensions: '24 × 24 × 10 cm',
      primaryColor: isWhite ? [0.94, 0.89, 0.74] : [0.82, 0.26, 0.14],
      secondaryColor: [0.93, 0.78, 0.42],
      garnishColor: [0.16, 0.54, 0.22],
      accentNote: 'Tossed pasta/noodles in stoneware bowl finished with fresh herbs',
    };
  }

  // 6. Biryani, Pulao, Rice, Pongal, Khichdi
  if (
    cat === 'pulao-biryani' ||
    name.includes('biryani') ||
    name.includes('pulao') ||
    name.includes('rice') ||
    name.includes('pongal') ||
    name.includes('bisibele') ||
    name.includes('puliyodarai') ||
    name.includes('khichdi')
  ) {
    let primaryColor = [0.92, 0.74, 0.34];
    if (name.includes('curd')) primaryColor = [0.96, 0.95, 0.91];
    else if (name.includes('puliyodarai') || name.includes('tamarind')) primaryColor = [0.68, 0.42, 0.16];
    else if (name.includes('pongal') || name.includes('khichdi')) primaryColor = [0.91, 0.77, 0.38];
    else if (name.includes('jeera') || name.includes('ghee rice')) primaryColor = [0.95, 0.92, 0.82];

    return {
      preset: 'biryani-bowl',
      variant: name.includes('curd') ? 'curd-rice' : 'biryani',
      vessel: '18 × 18 cm Stoneware Handi Bowl',
      dimensions: '24 × 24 × 10 cm',
      primaryColor,
      secondaryColor: [0.96, 0.94, 0.88],
      garnishColor: [0.16, 0.52, 0.24],
      accentNote: 'Aromatic layered grains garnished with cashews, herbs & side raita',
    };
  }

  // 7. Beverages
  if (cat === 'beverages') {
    const isHotCup =
      name.includes('coffee') ||
      name.includes('kaapi') ||
      name.includes('tea') ||
      name.includes('chai') ||
      (name.includes('milk') && !name.includes('shake') && !name.includes('rose') && !name.includes('badam'));

    if (isHotCup) {
      return {
        preset: 'dabara-cup',
        variant: name.includes('tea') || name.includes('chai') ? 'chai' : 'kaapi',
        vessel: 'Traditional Brass Dabara & Tumbler',
        dimensions: '12 × 12 × 11 cm',
        primaryColor: [0.48, 0.28, 0.14],
        secondaryColor: [0.92, 0.84, 0.72],
        garnishColor: [0.82, 0.64, 0.28],
        accentNote: 'Froth-topped decoction poured in classic brassware',
      };
    }

    let drinkColor = [0.92, 0.68, 0.24];
    if (name.includes('rose')) drinkColor = [0.92, 0.56, 0.64];
    else if (name.includes('mint') || name.includes('lime') || name.includes('tender')) drinkColor = [0.68, 0.86, 0.64];
    else if (name.includes('badam') || name.includes('lassi')) drinkColor = [0.94, 0.88, 0.68];
    else if (name.includes('watermelon') || name.includes('pomegranate')) drinkColor = [0.85, 0.26, 0.3];

    return {
      preset: 'tall-glass',
      variant: 'chilled',
      vessel: '350 ml Tall Studio Glass',
      dimensions: '10 × 10 × 16 cm',
      primaryColor: drinkColor,
      secondaryColor: [0.96, 0.97, 0.95],
      garnishColor: [0.22, 0.58, 0.26],
      accentNote: 'Chilled refreshment served in a studio glass with garnish',
    };
  }

  // 8. Desserts
  if (cat === 'desserts') {
    let dessertColor = [0.93, 0.74, 0.32];
    if (name.includes('payasam') || name.includes('kheer') || name.includes('ice')) dessertColor = [0.96, 0.92, 0.8];
    else if (name.includes('jamun')) dessertColor = [0.52, 0.24, 0.1];
    else if (name.includes('chocolate')) dessertColor = [0.36, 0.2, 0.12];

    return {
      preset: 'dessert-bowl',
      variant: name.includes('jamun') ? 'jamun' : 'payasam',
      vessel: '14 × 14 cm Footed Dessert Coupe',
      dimensions: '15 × 15 × 9 cm',
      primaryColor: dessertColor,
      secondaryColor: [0.94, 0.84, 0.6],
      garnishColor: [0.32, 0.58, 0.26],
      accentNote: 'Traditional sweet garnished with roasted cashews & pistachios',
    };
  }

  // 9. Breads, Poori, Tandoori, Starters, Sandwiches
  if (cat === 'breads' || cat === 'starters' || cat === 'tandoori' || name.includes('poori') || name.includes('sandwich')) {
    const isTikka = cat === 'tandoori' || cat === 'starters' || name.includes('tikka') || name.includes('paneer') || name.includes('corn') || name.includes('gobi');
    return {
      preset: 'bread-platter',
      variant: isTikka ? 'tikka' : 'naan',
      vessel: '26 × 20 cm Artisan Serving Platter',
      dimensions: '26 × 20 × 6 cm',
      primaryColor: isTikka ? [0.84, 0.38, 0.16] : [0.89, 0.78, 0.56],
      secondaryColor: [0.24, 0.56, 0.26],
      garnishColor: [0.92, 0.82, 0.28],
      accentNote: isTikka
        ? 'Char-grilled bites served with mint chutney & fresh lemon wedge'
        : 'Ghee-brushed tandoori bread served warm with mint chutney',
    };
  }

  // 10. Curries, Gravys & Soups
  let gravyColor = [0.82, 0.38, 0.15];
  if (name.includes('palak') || name.includes('coriander') || name.includes('spinach')) gravyColor = [0.22, 0.48, 0.22];
  else if (name.includes('malai') || name.includes('korma') || name.includes('navratan')) gravyColor = [0.9, 0.78, 0.52];
  else if (name.includes('dal') || name.includes('makhani')) gravyColor = [0.56, 0.26, 0.14];
  else if (name.includes('tomato')) gravyColor = [0.82, 0.24, 0.14];

  return {
    preset: 'curry-bowl',
    variant: cat === 'soups' ? 'soup' : 'gravy',
    vessel: '18 × 18 cm Stoneware Bowl',
    dimensions: '24 × 24 × 10 cm',
    primaryColor: gravyColor,
    secondaryColor: [0.97, 0.95, 0.9],
    garnishColor: [0.18, 0.54, 0.22],
    accentNote: 'Velvety gravy with paneer cubes, fresh cream swirl & coriander',
  };
}
