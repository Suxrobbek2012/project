export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatPricePerNight = (price) => {
  return `${formatPrice(price)} / kecha`;
};

export const calculateTotal = (pricePerNight, nights, guests = 1) => {
  let total = pricePerNight * nights;
  // Extra guest fee (10% for each guest above 2)
  if (guests > 2) {
    total += total * (guests - 2) * 0.1;
  }
  return total;
};

export const calculateDiscount = (originalPrice, currentPrice) => {
  if (!originalPrice || originalPrice <= currentPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};
