import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Common
      welcome: "Welcome to Millets Platform",
      loading: "Loading",
      submit: "Submit",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      view: "View",
      search: "Search",
      filter: "Filter",
      sort: "Sort",
      price: "Price",
      quantity: "Quantity",
      status: "Status",
      actions: "Actions",
      description: "Description",
      location: "Location",
      phone: "Phone",
      email: "Email",
      password: "Password",
      name: "Full Name",
      role: "Role",
      
      // Auth
      login: "Login",
      signup: "Sign Up",
      logout: "Logout",
      welcomeBack: "Welcome Back!",
      createAccount: "Create Account",
      loginToContinue: "Login to continue",
      noAccount: "Don't have an account?",
      hasAccount: "Already have an account?",
      
      // Roles
      farmer: "Farmer",
      processor: "Processor",
      customer: "Customer",
      admin: "Admin",
      
      // Dashboard
      farmerDashboard: "Farmer Dashboard",
      processorDashboard: "Processor Dashboard", 
      customerDashboard: "Customer Dashboard",
      productsUploaded: "Products Uploaded",
      totalOrders: "Total Orders",
      totalEarnings: "Total Earnings",
      notifications: "Notifications",
      quickActions: "Quick Actions",
      addProduct: "Add Product",
      viewOrders: "View Orders",
      exploreProducts: "Explore Products",
      recentActivity: "Recent Activity",
      
      // Products
      products: "Products",
      productName: "Product Name",
      productDescription: "Product Description",
      milletType: "Millet Type",
      unit: "Unit",
      kg: "kg",
      gram: "gram",
      verified: "Verified",
      unverified: "Unverified",
      addNewProduct: "Add New Product",
      manageProducts: "Manage Products",
      stock: "Stock",
      outOfStock: "Out of Stock",
      inStock: "In Stock",
      
      // Millet Types
      milletTypes: {
        ragi: "Finger Millet (Ragi)",
        jowar: "Sorghum (Jowar)",
        bajra: "Pearl Millet (Bajra)",
        foxtail: "Foxtail Millet",
        other: "Other Millet"
      },
      
      // Marketplace
      marketplace: "Marketplace",
      allProducts: "All Products",
      filters: "Filters",
      sortBy: "Sort By",
      priceLowHigh: "Price: Low to High",
      priceHighLow: "Price: High to Low",
      rating: "Rating",
      newest: "Newest",
      searchProducts: "Search products...",
      
      // Orders
      orders: "Orders",
      orderId: "Order ID",
      orderDate: "Order Date",
      totalAmount: "Total Amount",
      orderStatus: "Order Status",
      paymentStatus: "Payment Status",
      pending: "Pending",
      confirmed: "Confirmed",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
      
      // Profile
      profile: "Profile",
      myProfile: "My Profile",
      updateProfile: "Update Profile",
      changePassword: "Change Password",
      
      // Navigation
      home: "Home",
      dashboard: "Dashboard",
      myProducts: "My Products",
      myOrders: "My Orders",
      
      // Messages
      productAdded: "Product added successfully",
      productUpdated: "Product updated successfully",
      orderPlaced: "Order placed successfully",
      profileUpdated: "Profile updated successfully",
      
      // Errors
      error: "Error",
      somethingWentWrong: "Something went wrong",
      tryAgain: "Please try again",
      requiredField: "This field is required",
      invalidEmail: "Invalid email address"
    }
  },
  hi: {
    translation: {
      // Common
      welcome: "मिलेट्स प्लेटफॉर्म में आपका स्वागत है",
      loading: "लोड हो रहा है",
      submit: "जमा करें",
      save: "सहेजें",
      cancel: "रद्द करें",
      delete: "हटाएं",
      edit: "संपादित करें",
      view: "देखें",
      search: "खोजें",
      filter: "फिल्टर",
      sort: "क्रमबद्ध करें",
      price: "कीमत",
      quantity: "मात्रा",
      status: "स्थिति",
      actions: "कार्य",
      description: "विवरण",
      location: "स्थान",
      phone: "फोन",
      email: "ईमेल",
      password: "पासवर्ड",
      name: "पूरा नाम",
      role: "भूमिका",
      
      // Auth
      login: "लॉगिन",
      signup: "साइन अप",
      logout: "लॉगआउट",
      welcomeBack: "वापसी पर स्वागत है!",
      createAccount: "खाता बनाएं",
      loginToContinue: "जारी रखने के लिए लॉगिन करें",
      noAccount: "खाता नहीं है?",
      hasAccount: "पहले से ही खाता है?",
      
      // Roles
      farmer: "किसान",
      processor: "प्रोसेसर",
      customer: "ग्राहक",
      admin: "व्यवस्थापक",
      
      // Dashboard
      farmerDashboard: "किसान डैशबोर्ड",
      processorDashboard: "प्रोसेसर डैशबोर्ड",
      customerDashboard: "ग्राहक डैशबोर्ड",
      productsUploaded: "अपलोड किए गए उत्पाद",
      totalOrders: "कुल ऑर्डर",
      totalEarnings: "कुल कमाई",
      notifications: "सूचनाएं",
      quickActions: "त्वरित कार्य",
      addProduct: "उत्पाद जोड़ें",
      viewOrders: "ऑर्डर देखें",
      exploreProducts: "उत्पादों को एक्सप्लोर करें",
      recentActivity: "हाल की गतिविधि",
      
      // Products
      products: "उत्पाद",
      productName: "उत्पाद का नाम",
      productDescription: "उत्पाद का विवरण",
      milletType: "मिलेट का प्रकार",
      unit: "इकाई",
      kg: "किलो",
      gram: "ग्राम",
      verified: "सत्यापित",
      unverified: "असत्यापित",
      addNewProduct: "नया उत्पाद जोड़ें",
      manageProducts: "उत्पाद प्रबंधित करें",
      stock: "स्टॉक",
      outOfStock: "स्टॉक खत्म",
      inStock: "स्टॉक में",
      
      // Millet Types
      milletTypes: {
        ragi: "फिंगर मिलेट (रागी)",
        jowar: "सोरघम (ज्वार)",
        bajra: "पर्ल मिलेट (बाजरा)",
        foxtail: "फॉक्सटेल मिलेट",
        other: "अन्य मिलेट"
      },
      
      // Marketplace
      marketplace: "मार्केटप्लेस",
      allProducts: "सभी उत्पाद",
      filters: "फिल्टर",
      sortBy: "क्रमबद्ध करें",
      priceLowHigh: "कीमत: कम से ज्यादा",
      priceHighLow: "कीमत: ज्यादा से कम",
      rating: "रेटिंग",
      newest: "नवीनतम",
      searchProducts: "उत्पाद खोजें...",
      
      // Orders
      orders: "ऑर्डर",
      orderId: "ऑर्डर आईडी",
      orderDate: "ऑर्डर की तारीख",
      totalAmount: "कुल राशि",
      orderStatus: "ऑर्डर की स्थिति",
      paymentStatus: "भुगतान की स्थिति",
      pending: "लंबित",
      confirmed: "पुष्टि हुई",
      shipped: "भेज दिया गया",
      delivered: "वितरित",
      cancelled: "रद्द",
      
      // Profile
      profile: "प्रोफाइल",
      myProfile: "मेरी प्रोफाइल",
      updateProfile: "प्रोफाइल अपडेट करें",
      changePassword: "पासवर्ड बदलें",
      
      // Navigation
      home: "होम",
      dashboard: "डैशबोर्ड",
      myProducts: "मेरे उत्पाद",
      myOrders: "मेरे ऑर्डर",
      
      // Messages
      productAdded: "उत्पाद सफलतापूर्वक जोड़ा गया",
      productUpdated: "उत्पाद सफलतापूर्वक अपडेट किया गया",
      orderPlaced: "ऑर्डर सफलतापूर्वक दिया गया",
      profileUpdated: "प्रोफाइल सफलतापूर्वक अपडेट की गई",
      
      // Errors
      error: "त्रुटि",
      somethingWentWrong: "कुछ गलत हो गया",
      tryAgain: "कृपया पुनः प्रयास करें",
      requiredField: "यह फ़ील्ड आवश्यक है",
      invalidEmail: "अमान्य ईमेल पता"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;