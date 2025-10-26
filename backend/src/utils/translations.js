const translations = {
  en: {
    product: {
      created: 'Product created successfully',
      updated: 'Product updated successfully',
      deleted: 'Product deleted successfully'
    },
    order: {
      created: 'Order created successfully',
      updated: 'Order updated successfully'
    },
    auth: {
      login_success: 'Login successful',
      register_success: 'Registration successful'
    }
  },
  hi: {
    product: {
      created: 'उत्पाद सफलतापूर्वक बनाया गया',
      updated: 'उत्पाद सफलतापूर्वक अपडेट किया गया',
      deleted: 'उत्पाद सफलतापूर्वक हटाया गया'
    },
    order: {
      created: 'ऑर्डर सफलतापूर्वक बनाया गया',
      updated: 'ऑर्डर सफलतापूर्वक अपडेट किया गया'
    },
    auth: {
      login_success: 'लॉगिन सफल',
      register_success: 'पंजीकरण सफल'
    }
  }
};

const getTranslation = (lang, key) => {
  const keys = key.split('.');
  let value = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || translations.en[key.split('.')[0]][key.split('.')[1]];
};

module.exports = { getTranslation };