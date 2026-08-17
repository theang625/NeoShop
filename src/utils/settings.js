// Store settings utility using localStorage

const DEFAULT_SETTINGS = {
  announcement: 'FREE EXPRESS WORLDWIDE SHIPPING ON ORDERS OVER $200 | USE CODE "NEO10" FOR 10% OFF',
  freeShippingThreshold: 200,
  taxRate: 8, // 8% tax
  currencySymbol: '$',
  supportEmail: 'support@neoshop.io',
  maintenanceMode: false,
};

export const getSettings = () => {
  try {
    const stored = localStorage.getItem('neoshop_settings');
    if (!stored) {
      localStorage.setItem('neoshop_settings', JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch (err) {
    console.error('Error reading settings:', err);
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = (newSettings) => {
  try {
    const updated = { ...getSettings(), ...newSettings };
    localStorage.setItem('neoshop_settings', JSON.stringify(updated));
    window.dispatchEvent(new Event('settingsUpdated'));
    return updated;
  } catch (err) {
    console.error('Error saving settings:', err);
    return DEFAULT_SETTINGS;
  }
};
