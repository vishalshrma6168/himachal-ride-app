exports.calculatePrice = (distance, hill = true, surge = 1.0) => {
  let price = distance * 12;
  if (hill) price += 40;
  price *= surge;
  return Number(price.toFixed(2));
};
