import { UserProfile, ProteinPlan, ProteinProduct } from '../types';
import { proteinPerKg, estimatedFoodProtein } from '../data/proteinConfig';
import { seedContent } from '../data/seedContent';
import { roundToHalf } from '../utils/rounding';

/**
 * デフォルトのプロテイン商品（iHerb seedから取得）
 */
export function getDefaultProteinProduct(): ProteinProduct {
  const p = seedContent.iherb.products.find((p) => p.useForScoops);
  if (!p) {
    return {
      id: 'default',
      title: 'プロテイン（1杯27g）',
      url: '',
      proteinPerServingG: 27,
      servingSizeG: 31,
    };
  }
  return {
    id: p.id,
    title: p.title,
    url: p.url,
    proteinPerServingG: p.proteinPerServingG!,
    servingSizeG: p.servingSizeG!,
  };
}

/**
 * プロテイン計算エンジン
 */
export function calculateProteinPlan(
  profile: UserProfile,
  product?: ProteinProduct
): ProteinPlan {
  const usedProduct = product || getDefaultProteinProduct();

  const gPerKg = proteinPerKg[profile.activityLevel];
  const targetProteinG = Math.round(profile.weightKg * gPerKg);

  const estimatedFoodG = estimatedFoodProtein[profile.dietTendency];
  const supplementG = Math.max(0, targetProteinG - estimatedFoodG);

  const rawScoops = supplementG / usedProduct.proteinPerServingG;
  const scoopsNeeded = roundToHalf(rawScoops);

  return {
    targetProteinG,
    estimatedFoodProteinG: estimatedFoodG,
    supplementProteinG: supplementG,
    scoopsNeeded,
    productUsed: usedProduct,
  };
}
