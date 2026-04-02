export const validateFarmerData = (data) => {
  const errors = {};
  
  if (!data.name?.trim()) {
    errors.name = 'Name is required';
  }
  
  if (!data.phone?.match(/^\d{10}$/)) {
    errors.phone = 'Valid 10-digit phone number required';
  }
  
  if (!data.location?.trim()) {
    errors.location = 'Location is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateProductData = (data) => {
  const errors = {};
  
  if (!data.name?.trim()) errors.name = 'Product name required';
  if (!data.price || data.price <= 0) errors.price = 'Valid price required';
  if (!data.quantity || data.quantity < 0) errors.quantity = 'Valid quantity required';
  
  return { isValid: Object.keys(errors).length === 0, errors };
};

export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
  }).format(amount);
};
