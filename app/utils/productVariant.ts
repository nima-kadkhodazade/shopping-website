export function toGram(weight: ProductVariant): number | null {
  if (weight.weight_value === null || weight.weight_value <= 0) {
    return null;
  }

  if (weight.weight_unit === "g") {
    return weight.weight_value;
  }

  if (weight.weight_unit === "kg") {
    return weight.weight_value * 1000;
  }

  return null;
}

export function findLightWeight(
  variants: ProductVariant[],
): ProductVariant | null {
  if (variants.length === 0) {
    return null;
  }

  let lightestVariant: ProductVariant | null = null;
  let minWeight = Infinity;

  for (const variant of variants) {
    const weightInGram = toGram(variant);

    if (weightInGram === null) {
      continue;
    }

    if (weightInGram < minWeight) {
      minWeight = weightInGram;
      lightestVariant = variant;
    }
  }

  return lightestVariant;
}

export function getDefaultVariant(
  variants: ProductVariant[],
): ProductVariant | null {
  const availableVariants = variants.filter(
    (variant) => variant.is_active && variant.stock > 0,
  );

  return findLightWeight(availableVariants);
}
