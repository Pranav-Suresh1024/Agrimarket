// Core bilingual copy deck and dynamic marketplace logic
const translations = {
  en: {
    'nav.logo': 'AgriMarket',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.products': 'Products',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.faq': 'FAQ',
    'nav.export': 'Export',
    'nav.seller': 'Seller Hub',
    'nav.buyer': 'Buyer Hub',
    'nav.cart': 'Cart',
    'hero.title': 'Farm Fresh Organics, Anywhere.',
    'hero.subtitle': 'Connect with regenerative farmers, discover export-ready harvests, and fulfill healthy orders with full traceability.',
    'hero.ctaMarket': 'Explore Marketplace',
    'hero.ctaLearn': 'Become a Partner',
    'about.title': 'Building an equitable agri marketplace',
    'about.lead': 'We blend technology, agronomy, and trade facilitation to simplify sourcing.',
    'about.missionTitle': 'Mission',
    'about.missionText': 'Empower farmers with data, finance, and premium buyers.',
    'about.visionTitle': 'Vision',
    'about.visionText': 'Healthy food on every plate through transparent organic trade.',
    'about.benefitsTitle': 'Platform Benefits',
    'about.benefitsLead': 'Everything you need to manage organic procurement end-to-end.',
    'about.benefit1': 'Traceability dashboard with satellite and soil insights.',
    'about.benefit2': 'Preferred logistics partners across cold and dry chains.',
    'about.benefit3': 'Capacity-building programs for young agri entrepreneurs.',
    'about.valuesTitle': 'Values',
    'about.valuesText': 'Regeneration, transparency, and fair farmer incomes.',
    'home.featuredTitle': 'Featured Organic Harvests',
    'home.featuredSubtitle': 'Handpicked consignments ready for domestic and international buyers.',
    'home.whyTitle': 'Why Choose Organic?',
    'home.whyLead': 'Chemical-free farming protects soil biology, nourishes families, and rewards farmers fairly.',
    'home.testimonialTitle': 'Trusted by growers and buyers worldwide',
    'home.ctaTitle': 'Ready to trade sustainably?',
    'home.ctaText': 'Join 2,000+ producers and purchasing teams building a clean food supply chain.',
    'home.ctaBtn': 'Start Your First Order',
    'products.title': 'Marketplace Catalog',
    'products.lead': 'Browse certified organic produce, filter by category, or search by crop name.',
    'products.searchPlaceholder': 'Search produce (e.g., turmeric)',
    'products.filterAll': 'All',
    'products.filterFruits': 'Fruits',
    'products.filterVegetables': 'Vegetables',
    'products.filterGrains': 'Grains & Pulses',
    'products.filterSpices': 'Spices & Others',
    'products.empty': 'No produce matches your filters yet.',
    'products.addCart': 'Add to Cart',
    'products.addWishlist': 'Save to Wishlist',
    'products.removeWishlist': 'Remove Wishlist',
    'productDetails.originLabel': 'Origin Farm',
    'productDetails.certLabel': 'Certification',
    'productDetails.quantityLabel': 'Quantity (kg)',
    'productDetails.addCart': 'Add to Cart',
    'productDetails.addWishlist': 'Save to Wishlist',
    'seller.title': 'Register as a Seller',
    'seller.lead': 'Share your farm profile to receive verified inquiries for your harvest.',
    'seller.nameLabel': 'Full Name',
    'seller.locationLabel': 'Farm Location',
    'seller.productLabel': 'Primary Produce',
    'seller.contactLabel': 'Contact Number / Email',
    'seller.submit': 'Submit Seller Profile',
    'seller.success': 'Thank you! Our agronomist team will verify your farm within 48 hours.',
    'seller.heroEyebrow': 'Certified harvest onboarding',
    'seller.heroTitle': 'Register as a Seller',
    'seller.heroSubtitle': 'Share your farm profile, showcase traceability records, and access transparent buyer demand.',
    'seller.highlight1': 'Dedicated agronomists to review your soil and residue data.',
    'seller.highlight2': 'Verified inquiries from domestic and export procurement teams.',
    'seller.highlight3': 'WhatsApp and email updates across every trade milestone.',
    'seller.metricsFarmers': 'Registered farmer partners',
    'seller.metricsStates': 'District clusters supported',
    'seller.metricsBuyers': 'Active wholesale buyers',
    'seller.visualTitle': 'Weekly Quality Clinics',
    'seller.visualText': 'Upload lab reports, irrigation logs, and harvest photos to fast-track approvals.',
    'seller.visualCta': 'See export desk',
    'seller.benefitsTitle': 'Why sell through AgriMarket?',
    'seller.benefitsLead': 'Get predictable demand, transparent pricing, and agronomy support from day one.',
    'seller.benefit1Title': 'Traceability kits',
    'seller.benefit1Text': 'Digital field diaries, QR tags, and lab workflows to prove organic compliance.',
    'seller.benefit2Title': 'Harvest financing',
    'seller.benefit2Text': 'Bridge crop cycle costs with low-interest inputs and pay-later logistics.',
    'seller.benefit3Title': 'Market intelligence',
    'seller.benefit3Text': 'Price discovery dashboards and buyer grade expectations in real time.',
    'seller.processTitle': 'Onboarding in four simple steps',
    'seller.processLead': 'Our agronomists stay connected with you across each milestone.',
    'seller.step1Title': 'Submit farm dossier',
    'seller.step1Text': 'Share land records, certification IDs, and preferred harvest windows.',
    'seller.step2Title': 'Virtual audit & sampling',
    'seller.step2Text': 'We guide residue sampling and verify crop condition over video.',
    'seller.step3Title': 'Match with buyers',
    'seller.step3Text': 'Access a shortlist of buyers with demand that fits your acreage.',
    'seller.step4Title': 'Dispatch & payments',
    'seller.step4Text': 'We coordinate cold-chain slots, documents, and milestone-based payouts.',
    'seller.supportTitle': 'Resources to keep you export-ready',
    'seller.supportLead': 'Download templates and get help from our farmer experience desk.',
    'seller.supportPoint1': 'Residue testing checklist with sample courier partners.',
    'seller.supportPoint2': 'Moisture control guide for spices, grains, and tender greens.',
    'seller.supportPoint3': 'WhatsApp alerts on grade premiums, logistics windows, and payments.',
    'seller.ctaTitle': 'Need help with bulk or export orders?',
    'seller.ctaText': 'Work with our export desk to bundle produce across farmer groups and secure better rates.',
    'seller.ctaButton': 'Talk to export desk',
    'buyer.title': 'Join as a Buyer',
    'buyer.lead': 'Request access to traceable organic suppliers for retail, wholesale, or export programs.',
    'buyer.nameLabel': 'Contact Name',
    'buyer.addressLabel': 'Business Address',
    'buyer.phoneLabel': 'Phone Number',
    'buyer.emailLabel': 'Official Email',
    'buyer.submit': 'Create Buyer Profile',
    'buyer.success': 'Profile received. We will activate your dashboard shortly.',
    'cart.title': 'Your Cart',
    'cart.lead': 'Review selected produce, adjust volumes, and proceed to checkout.',
    'cart.empty': 'Your cart is empty. Discover seasonal harvests in the products page.',
    'cart.quantity': 'Quantity',
    'cart.remove': 'Remove',
    'cart.total': 'Order Total',
    'cart.checkout': 'Proceed to Checkout',
    'checkout.title': 'Checkout',
    'checkout.lead': 'Confirm delivery preferences and finish the guided payment.',
    'checkout.summaryTitle': 'Order Summary',
    'checkout.paymentTitle': 'Payment Details',
    'checkout.nameLabel': 'Cardholder Name',
    'checkout.cardLabel': 'Card Number',
    'checkout.expiryLabel': 'Expiry (MM/YY)',
    'checkout.cvvLabel': 'Security Code',
    'checkout.submit': 'Place Order Securely',
    'checkout.success': 'Success! Your organic order is confirmed and will be scheduled within 24 hours.',
    'blog.title': 'Insights & Stories',
    'blog.lead': 'Deep dives into soil health, export readiness, and farmer success journeys.',
    'blog.readMore': 'Read Article',
    'contact.title': 'Contact & Support',
    'contact.lead': 'We are here to help with sourcing, logistics, and certification queries.',
    'contact.nameLabel': 'Your Name',
    'contact.emailLabel': 'Email Address',
    'contact.phoneLabel': 'Phone Number',
    'contact.messageLabel': 'How can we help?',
    'contact.button': 'Send Message',
    'contact.success': 'Message sent! Our support team will reply within one business day.',
    'contact.infoEmail': 'Email: hello@agrimarket.org',
    'contact.infoPhone': 'Phone: +91 99126 XXXXX',
    'contact.infoLocation': 'Bengaluru, India',
    'contact.map': 'Interactive map placeholder',
    'faq.title': 'Frequently Asked Questions',
    'faq.lead': 'Quick answers about pricing, logistics, and certifications.',
    'export.title': 'Bulk & Export Desk',
    'export.lead': 'Dedicated support for international buyers with end-to-end logistics.',
    'export.stepsTitle': 'How bulk orders work',
    'export.inquiryTitle': 'Send a bulk inquiry',
    'export.nameLabel': 'Contact Name',
    'export.companyLabel': 'Company',
    'export.volumeLabel': 'Required Volume',
    'export.messageLabel': 'Message',
    'export.button': 'Submit Request',
    'export.success': 'Thanks! Our export desk will share quotes and schedules shortly.',
    'footer.aboutTitle': 'About AgriMarket',
    'footer.aboutText': 'We connect organic farmers with transparent buyers to build resilient food systems.',
    'footer.quickLinks': 'Quick Links',
    'footer.contactTitle': 'Contact',
    'footer.contactText': 'email: hello@agrimarket.org | +91 99126 XXXXX',
    'footer.socialTitle': 'Social',
    'footer.socialText': 'Follow us for crop updates and trade stories.',
    'footer.copy': '© 2026 AgriMarket Cooperative. All rights reserved.',
    'forms.required': 'Please fill in all required fields.',
    'forms.email': 'Please enter a valid email address.',
    'forms.phone': 'Please enter a valid phone number.',
    'wishlist.added': 'Item saved to wishlist.',
    'wishlist.removed': 'Item removed from wishlist.',
    'cart.added': 'Added to cart.',
    'checkout.empty': 'Add produce to cart before checking out.',
    'contact.infoTitle': 'Reach us'
  },
  kn: {
    'nav.logo': 'ಅಗ್ರಿಮಾರ್ಕೆಟ್',
    'nav.home': 'ಮುಖಪುಟ',
    'nav.about': 'ನಮ್ಮ ಬಗ್ಗೆ',
    'nav.products': 'ಉತ್ಪನ್ನಗಳು',
    'nav.blog': 'ಬ್ಲಾಗ್',
    'nav.contact': 'ಸಂಪರ್ಕ',
    'nav.faq': 'ಪದೇ ಪದೇ ಪ್ರಶ್ನೆಗಳು',
    'nav.export': 'ರಫ್ತು',
    'nav.seller': 'ವಿಕ್ರೇತರ ಕೇಂದ್ರ',
    'nav.buyer': 'ಖರೀದಿದಾರರ ಕೇಂದ್ರ',
    'nav.cart': 'ಕಾರ್ಟ್',
    'hero.title': 'ಜೈವಿಕ ಬೆಳೆಗಳು, ಎಲ್ಲೆಡೆ ತಲುಪಲಿ.',
    'hero.subtitle': 'ಮಣ್ಣನ್ನು ಕಾಪಾಡುವ ರೈತರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ, ರಫ್ತುಗೆ ಸಿದ್ಧವಾದ ಬೆಳೆಗಳನ್ನು ಖರೀದಿಸಿ, ಪೂರ್ಣ ಹಾದಾ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.',
    'hero.ctaMarket': 'ಮಾರುಕಟ್ಟೆ ನೋಡಿ',
    'hero.ctaLearn': 'ಭಾಗಿಯಾಗಿರಿ',
    'about.title': 'ಸಮಾನ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ನಿರ್ಮಾಣ',
    'about.lead': 'ತಂತ್ರಜ್ಞಾನ, ಕೃಷಿಶಾಸ್ತ್ರ ಮತ್ತು ವ್ಯಾಪಾರ ಸಹಕಾರವನ್ನು ಜೋಡಿಸುತ್ತೇವೆ.',
    'about.missionTitle': 'ಮಿಷನ್',
    'about.missionText': 'ಮಾಹಿತಿ, ಹಣಕಾಸು, ಪ್ರೀಮಿಯಂ ಖರೀದಿದಾರರ ಮೂಲಕ ರೈತರಿಗೆ ಶಕ್ತಿ.',
    'about.visionTitle': 'ದೃಷ್ಟಿ',
    'about.visionText': 'ಪಾರದರ್ಶಕ ಜೈವಿಕ ವ್ಯಾಪಾರದ ಮೂಲಕ ಪ್ರತಿಯೊಬ್ಬರ ಪಾಳೆಯಲ್ಲಿ ಆರೋಗ್ಯಕರ ಆಹಾರ.',
    'about.benefitsTitle': 'ವೇದಿಕೆಯ ಪ್ರಯೋಜನಗಳು',
    'about.benefitsLead': 'ಜೈವಿಕ ಖರೀದಿ-ಮಾರಾಟವನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ನಿರ್ವಹಿಸಲು ಬೇಕಾದ ಎಲ್ಲವೂ.',
    'about.benefit1': 'ಉಪಗ್ರಹ ಮತ್ತು ಮಣ್ಣಿನ ವರದಿಗಳಿರುವ ಹಾದಾಬದ್ಧತೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್.',
    'about.benefit2': 'ಶೀತ ಹಾಗೂ ಒಣ ಸರಪಳಿಗೆ ಪ್ರಮುಖ ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಪಾಲುದಾರರು.',
    'about.benefit3': 'ಯುವ ಕೃಷಿ ಉದ್ಯಮಿಗಳಿಗೆ ಸಾಮರ್ಥ್ಯ ವೃದ್ಧಿ ಕಾರ್ಯಕ್ರಮಗಳು.',
    'about.valuesTitle': 'ಮೌಲ್ಯಗಳು',
    'about.valuesText': 'ಪುನರುಜ್ಜೀವ, ಪಾರದರ್ಶಕತೆ, ನ್ಯಾಯಯುತ ರೈತರ ಆದಾಯ.',
    'home.featuredTitle': 'ಪ್ರಮುಖ ಜೈವಿಕ ಬೆಳೆಗಳು',
    'home.featuredSubtitle': 'ದೇಶೀಯ ಹಾಗೂ ಅಂತರರಾಷ್ಟ್ರೀಯ ಖರೀದಿಗೆ ಆಯ್ಕೆ ಮಾಡಿದ ಲಾಟ್‌ಗಳು.',
    'home.whyTitle': 'ಏಕೆ ಜೈವಿಕ?',
    'home.whyLead': 'ರಸಾಯನ ರಹಿತ ಕೃಷಿ ಮಣ್ಣಿನ ಜೀವಶಾಸ್ತ್ರವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ, ಕುಟುಂಬಗಳನ್ನು ಪೋಷಿಸುತ್ತದೆ, ರೈತರಿಗೆ ನ್ಯಾಯ ಬೆಲೆ ನೀಡುತ್ತದೆ.',
    'home.testimonialTitle': 'ವಿಶ್ವದ ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರ ವಿಶ್ವಾಸ',
    'home.ctaTitle': 'ಸಾಸ್ತ್ಯ ವಹಿವಾಟಿಗೆ ಸಿದ್ದವೇ?',
    'home.ctaText': '2,000+ ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರು ಹೊಂದಾಣಿಕೆ ಮಾಡಿಕೊಂಡಿರುವ ಸ್ವಚ್ಛ ಆಹಾರ ಸರಪಳಿ.',
    'home.ctaBtn': 'ಮೊದಲ ಆರ್ಡರ್ ಪ್ರಾರಂಭಿಸಿ',
    'products.title': 'ಮಾರುಕಟ್ಟೆ ಕ್ಯಾಟಲಾಗ್',
    'products.lead': 'ಪ್ರಮಾಣಿತ ಜೈವಿಕ ಉತ್ಪನ್ನಗಳನ್ನು ವೀಕ್ಷಿಸಿ, ವರ್ಗದಂತೆ ಫಿಲ್ಟರ್ ಮಾಡಿ ಅಥವಾ ಬೆಳೆ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ.',
    'products.searchPlaceholder': 'ಉತ್ಪನ್ನ ಹುಡುಕಿ (ಉದಾ: ಅರಿಶಿನ)',
    'products.filterAll': 'ಎಲ್ಲ',
    'products.filterFruits': 'ಹಣ್ಣುಗಳು',
    'products.filterVegetables': 'ತರಕಾರಿಗಳು',
    'products.filterGrains': 'ಧಾನ್ಯಗಳು',
    'products.filterSpices': 'ಮಸಾಲೆ & ಇತರೆ',
    'products.empty': 'ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಸರಿಹೊಂದುತ್ತಾದ ಉತ್ಪನ್ನಗಳಿಲ್ಲ.',
    'products.addCart': 'ಕಾರ್ಟ್‌ಗೆ ಸೇರ್ಸಿ',
    'products.addWishlist': 'ಇಷ್ಟಪಟ್ಟಿಗೆ ಉಳಿಸಿ',
    'products.removeWishlist': 'ಇಷ್ಟಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಿ',
    'productDetails.originLabel': 'ಮೂಲ ಹಳ್ಳ',
    'productDetails.certLabel': 'ಪ್ರಮಾಣಪತ್ರ',
    'productDetails.quantityLabel': 'ಪ್ರಮಾಣ (ಕಿ.ಗ್ರಾಂ)',
    'productDetails.addCart': 'ಕಾರ್ಟ್‌ಗೆ ಸೇರ್ಸಿ',
    'productDetails.addWishlist': 'ಇಷ್ಟಪಟ್ಟಿಗೆ ಉಳಿಸಿ',
    'seller.title': 'ವಿಕ್ರೇತ ದಾಖಲಾತಿ',
    'seller.lead': 'ನಿಮ್ಮ ತೋಟದ ವಿವರ ಹಂಚಿಕೊಳ್ಳಿ; ಪರಿಶೀಲನೆ ನಂತರ ಬೇಡಿಕೆಗಳನ್ನು ಪಡೆಯಿರಿ.',
    'seller.nameLabel': 'ಸಂಪೂರ್ಣ ಹೆಸರು',
    'seller.locationLabel': 'ತೋಟದ ಸ್ಥಳ',
    'seller.productLabel': 'ಮುಖ್ಯ ಬೆಳೆ',
    'seller.contactLabel': 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆ / ಇಮೇಲ್',
    'seller.submit': 'ವಿಕ್ರೇತ ವಿವರ ಕಳುಹಿಸಿ',
    'seller.success': 'ಧನ್ಯವಾದಗಳು! ನಮ್ಮ ತಂಡ 48 ಗಂಟೆಯೊಳಗೆ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
    'seller.heroEyebrow': 'ಪ್ರಮಾಣಿತ ಬೆಳೆ ಸೇರಿಕೆ',
    'seller.heroTitle': 'ವಿಕ್ರೇತ ರೂಪದಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿ',
    'seller.heroSubtitle': 'ನಿಮ್ಮ ತೋಟದ ಪ್ರೊಫೈಲ್, ಹಾದಾ ಮಾಹಿತಿ ಮತ್ತು ಖರೀದಿದಾರರ ಬೇಡಿಕೆಗಳನ್ನು ಜೋಡಿಸಿ.',
    'seller.highlight1': 'ಮಣ್ಣು ಮತ್ತು ಅವಶೇಷ ವರದಿ ಪರಿಶೀಲಿಸಲು ಸಮರ್ಪಿತ ಕೃಷಿ ವಿಜ್ಞಾನಿಗಳು.',
    'seller.highlight2': 'ದೇಶೀಯ ಮತ್ತು ರಫ್ತು ತಂಡಗಳಿಂದ ಪರಿಶೀಲಿತ ಬೇಡಿಕೆಗಳು.',
    'seller.highlight3': 'ಪ್ರತಿ ಹಂತದ ಅಪ್ಡೇಟ್‌ಗಳು WhatsApp ಮತ್ತು ಇಮೇಲ್ ಮೂಲಕ.',
    'seller.metricsFarmers': 'ನೋಂದಾಯಿತ ರೈತ ಸಹಭಾಗಿಗಳು',
    'seller.metricsStates': 'ಪೋಷಿತ ಜಿಲ್ಲೆಗಳ ಗುಂಪುಗಳು',
    'seller.metricsBuyers': 'ಸಕ್ರಿಯ ಸಗಟು ಖರೀದಿದಾರರು',
    'seller.visualTitle': 'ವಾರದ ಗುಣಮಟ್ಟ ಕ್ಲಿನಿಕ್‌ಗಳು',
    'seller.visualText': 'ಪ್ರಮಾಣ ಪತ್ರಗಳು, ನೀರಾವರಿ ದಾಖಲೆಗಳು ಮತ್ತು ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಶೀಘ್ರ ಅನುಮೋದನೆ ಪಡೆಯಿರಿ.',
    'seller.visualCta': 'ರಫ್ತು ಡೆಸ್ಕ್ ನೋಡಿ',
    'seller.benefitsTitle': 'ಅಗ್ರಿಮಾರ್ಕೆಟ್ ಮೂಲಕ ಮಾರಾಟದ ಲಾಭಗಳು',
    'seller.benefitsLead': 'ನಿಮ್ಮ ಬೆಳೆಗಳಿಗೆ ನಿಗದಿತ ಬೇಡಿಕೆ, ಪಾರದರ್ಶಕ ಬೆಲೆ, ಮತ್ತು ಕೃಷಿ ನೆರವು.',
    'seller.benefit1Title': 'ಹಾದಾಬದ್ಧತೆ ಕಿಟ್‌ಗಳು',
    'seller.benefit1Text': 'ಡಿಜಿಟಲ್ ಕ್ಷೇತ್ರ ದಿನಚರಿ, QR ಟ್ಯಾಗ್ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ಕಾರ್ಯಪ್ರವಾಹದಿಂದ ಜೈವಿಕ ಅನುಪಾಲನೆ ಸಾಬೀತುಪಡಿಸಿ.',
    'seller.benefit2Title': 'ಬೆಳೆ ಹಣಕಾಸು',
    'seller.benefit2Text': 'ಕಡಿಮೆ ಬಡ್ಡಿದರದ ಇನ್‌ಪುಟ್ ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಮೂಲಕ ಬೆಳೆ ಚಕ್ರದ ಖರ್ಚು ಸರಿಹೊಂದಿಸಿ.',
    'seller.benefit3Title': 'ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆ',
    'seller.benefit3Text': 'ಪ್ರೈಸ್ ಡಿಸ್ಕವರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ಖರೀದಿದಾರರ ಗ್ರೇಡ್ ನಿರೀಕ್ಷೆಗಳು ತಕ್ಷಣ ಲಭ್ಯ.',
    'seller.processTitle': 'ನಾಲ್ಕು ಸುಲಭ ಹಂತಗಳಲ್ಲಿ ಸೇರಿಕೆ',
    'seller.processLead': 'ಪ್ರತಿ ಹಂತದಲ್ಲೂ ನಮ್ಮ ಕೃಷಿ ವಿಜ್ಞಾನ ತಂಡ ನಿಮ್ಮೊಂದಿಗೆ ಇರುತ್ತದೆ.',
    'seller.step1Title': 'ತೋಟದ ಡೋಶಿಯರ್ ಕಳುಹಿಸಿ',
    'seller.step1Text': 'ಭೂ ದಾಖಲೆಗಳು, ಪ್ರಮಾಣಪತ್ರ ಸಂಖ್ಯೆ ಮತ್ತು ಕೊಯ್ಲಿನ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.',
    'seller.step2Title': 'ವರ್ಚುವಲ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಮಾದರಿ',
    'seller.step2Text': 'ಅವಶೇಷ ಮಾದರಿ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಬೆಳೆ ಸ್ಥಿತಿಯನ್ನು ವೀಡಿಯೋ ಮೂಲಕ ಪರಿಶೀಲಿಸುತ್ತೇವೆ.',
    'seller.step3Title': 'ಖರೀದಿದಾರರ ಜೊತೆಗೆ ಹೊಂದಿಕೆ',
    'seller.step3Text': 'ನಿಮ್ಮ ಭೂ ಭಾಗಕ್ಕೆ ತಕ್ಕ ಬೇಡಿಕೆಯ ಖರೀದಿದಾರರ ಪಟ್ಟಿಗೆ ಪ್ರವೇಶ ಪಡೆಯಿರಿ.',
    'seller.step4Title': 'ರವಾನೆ ಹಾಗೂ ಪಾವತಿ',
    'seller.step4Text': 'ಶೀತ ಸರಪಳಿ ಸಮಯ, ದಾಖಲೆಗಳು ಮತ್ತು ಹಂತಾವಾರಿ ಪಾವತಿಯನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ.',
    'seller.supportTitle': 'ರಫ್ತು ಸಿದ್ಧವಾಗಿರಲು ಸಂಪನ್ಮೂಲಗಳು',
    'seller.supportLead': 'ಟೆಂಪ್ಲೇಟ್‌ಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ನಮ್ಮ ರೈತ ಸಹಾಯ ಡೆಸ್ಕ್‌ನಿಂದ ನೆರವು ಪಡೆಯಿರಿ.',
    'seller.supportPoint1': 'ಅವಶೇಷ ಪರೀಕ್ಷಾ ಚೆಕ್‌ಲಿಸ್ಟ್ ಮತ್ತು ಕೊರಿಯರ್ ಪಾಲುದಾರರ ವಿವರಗಳು.',
    'seller.supportPoint2': 'ಮಸಾಲೆ, ಧಾನ್ಯ ಮತ್ತು ಹಸಿರುಗಳ ತೇವ ನಿಯಂತ್ರಣ ಮಾರ್ಗದರ್ಶಿ.',
    'seller.supportPoint3': 'ಗ್ರೇಡ್ ಪ್ರೀಮಿಯಂ, ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಸ್ಲಾಟ್ ಮತ್ತು ಪಾವತಿ ಬಗ್ಗೆ WhatsApp ಸೂಚನೆಗಳು.',
    'seller.ctaTitle': 'ಬಲ್ಕ್ ಅಥವಾ ರಫ್ತು ಆರ್ಡರ್‌ಗೆ ನೆರವು ಬೇಕೇ?',
    'seller.ctaText': 'ರೈತರ ಗುಂಪುಗಳಿಂದ ಬೆಳೆಗಳನ್ನು ಸಂಕಲಿಸಿ ಉತ್ತಮ ದರ ಪಡೆಯಲು ನಮ್ಮ ರಫ್ತು ತಂಡದೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಿ.',
    'seller.ctaButton': 'ರಫ್ತು ಡೆಸ್ಕ್‌ನ್ನು ಸಂಪರ್ಕಿಸಿ',
    'buyer.title': 'ಖರೀದಿದಾರರ ನೋಂದಣಿ',
    'buyer.lead': 'ಚಿಲ್ಲರೆ, ಸಗಟು ಅಥವಾ ರಫ್ತಿಗೆ ಟ್ರೇಸಬಲ್ ಸಪ್ಲೈ ಪಡೆಯಿರಿ.',
    'buyer.nameLabel': 'ಸಂಪರ್ಕ ಹೆಸರು',
    'buyer.addressLabel': 'ವಿಳಾಸ',
    'buyer.phoneLabel': 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
    'buyer.emailLabel': 'ಅಧಿಕೃತ ಇಮೇಲ್',
    'buyer.submit': 'ಖರೀದಿದಾರ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ',
    'buyer.success': 'ವಿವರಗಳು ಸಿಕ್ಕಿವೆ. ಶೀಘ್ರದಲ್ಲೇ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗುವುದು.',
    'cart.title': 'ನಿಮ್ಮ ಕಾರ್ಟ್',
    'cart.lead': 'ಆಯ್ದ ಉತ್ಪನ್ನಗಳನ್ನು ವಿಮರ್ಶಿಸಿ ಮತ್ತು ಪ್ರಮಾಣ ಹೊಂದಿಸಿ.',
    'cart.empty': 'ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ. ಉತ್ಪನ್ನ ಪುಟಕ್ಕೆ ತೆರಳಿ ಬೆಳೆಗಳನ್ನು ಸೇರಿಸಿ.',
    'cart.quantity': 'ಪ್ರಮಾಣ',
    'cart.remove': 'ತೆಗೆದುಹಾಕಿ',
    'cart.total': 'ಒಟ್ಟು ಮೊತ್ತ',
    'cart.checkout': 'ಚೆಕ್‌ಔಟ್‌ಗೆ ಸಾಗಿಸಿ',
    'checkout.title': 'ಚೆಕ್‌ಔಟ್',
    'checkout.lead': 'ಡಿಲಿವರಿ ವಿವರ ದೃಢೀಕರಿಸಿ ಮತ್ತು ಪಾವತಿ ಮುಕ್ತಾಯಗೊಳಿಸಿ.',
    'checkout.summaryTitle': 'ಆರ್ಡರ್ ಸಾರಾಂಶ',
    'checkout.paymentTitle': 'ಪಾವತಿ ವಿವರ',
    'checkout.nameLabel': 'ಕಾರ್ಡ್ ಮೇಲೆ ಹೆಸರು',
    'checkout.cardLabel': 'ಕಾರ್ಡ್ ಸಂಖ್ಯೆ',
    'checkout.expiryLabel': 'ಅವಧಿ (MM/YY)',
    'checkout.cvvLabel': 'ಭದ್ರತಾ ಕೋಡ್',
    'checkout.submit': 'ಆರ್ಡರ್ ದೃಢೀಕರಿಸಿ',
    'checkout.success': 'ಯಶಸ್ವಿ! ನಿಮ್ಮ ಆರ್ಡರ್ 24 ಗಂಟೆಯೊಳಗೆ ವೇಳಾಪಟ್ಟಿಯಾಗುತ್ತದೆ.',
    'blog.title': 'ಅವಲೋಕನಗಳು ಹಾಗೂ ಕಥೆಗಳು',
    'blog.lead': 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ, ರಫ್ತು ಸಿದ್ಧತೆ, ರೈತರ ಜಯಗಳ ಕುರಿತು.',
    'blog.readMore': 'ಮತ್ತಷ್ಟು ಓದಿ',
    'contact.title': 'ಸಂಪರ್ಕ ಮತ್ತು ಬೆಂಬಲ',
    'contact.lead': 'ಸೋರ್ಸಿಂಗ್, ಲಾಜಿಸ್ಟಿಕ್ಸ್, ಪ್ರಮಾಣಪತ್ರ ಕುರಿತು ನಾವು ಸಹಕರಿಸುತ್ತೇವೆ.',
    'contact.nameLabel': 'ನಿಮ್ಮ ಹೆಸರು',
    'contact.emailLabel': 'ಇಮೇಲ್ ವಿಳಾಸ',
    'contact.phoneLabel': 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
    'contact.messageLabel': 'ನಮಗೆ ತಿಳಿಸಿ',
    'contact.button': 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
    'contact.success': 'ಸಂದೇಶವನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ಒಂದು ದಿನದೊಳಗೆ ಉತ್ತರ ಕೊಡುತ್ತೇವೆ.',
    'contact.infoEmail': 'ಇಮೇಲ್: hello@agrimarket.org',
    'contact.infoPhone': 'ಫೋನ್: +91 99126 XXXXX',
    'contact.infoLocation': 'ಬೆಂಗಳೂರ, ಭಾರತ',
    'contact.map': 'ನಕ್ಷೆ ಸ್ಥಳಪೂರಕ',
    'faq.title': 'ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು',
    'faq.lead': 'ಬೆಲೆ, ಲಾಜಿಸ್ಟಿಕ್ಸ್, ಪ್ರಮಾಣಪತ್ರ ಕುರಿತು ಕುತೂಹಲಗಳಿಗೆ ಉತ್ತರ.',
    'export.title': 'ಮೊತ್ತ ಮತ್ತು ರಫ್ತು ಡೆಸ್ಕ್',
    'export.lead': 'ಅಂತರರಾಷ್ಟ್ರೀಯ ಖರೀದಿದಾರರಿಗೆ ಸಂಪೂರ್ಣ ಸಹಾಯ.',
    'export.stepsTitle': 'ಬಲ್ಕ್ ಆರ್ಡರ್ ಹಂತಗಳು',
    'export.inquiryTitle': 'ಬಲ್ಕ್ ವಿನಂತಿ ಕಳುಹಿಸಿ',
    'export.nameLabel': 'ಸಂಪರ್ಕ ಹೆಸರು',
    'export.companyLabel': 'ಕಂಪನಿ',
    'export.volumeLabel': 'ಅವಶ್ಯ ಪ್ರಮಾಣ',
    'export.messageLabel': 'ಸಂದೇಶ',
    'export.button': 'ವಿನಂತಿ ಕಳುಹಿಸಿ',
    'export.success': 'ಧನ್ಯವಾದಗಳು! ನಮ್ಮ ರಫ್ತು ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
    'footer.aboutTitle': 'ಅಗ್ರಿಮಾರ್ಕೆಟ್ ಬಗ್ಗೆ',
    'footer.aboutText': 'ರೈತರನ್ನು ಪಾರದರ್ಶಕ ಖರೀದಿದಾರರೊಂದಿಗೆ ಜೋಡಿಸಿ ಸ್ಥಿರ ಆಹಾರ ವ್ಯವಸ್ಥೆ ನಿರ್ಮಿಸುತ್ತೇವೆ.',
    'footer.quickLinks': 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
    'footer.contactTitle': 'ಸಂಪರ್ಕ',
    'footer.contactText': 'email: hello@agrimarket.org | +91 99126 XXXXX',
    'footer.socialTitle': 'ಸಮಾಜ',
    'footer.socialText': 'ಬೆಳೆಗಳ ನವೀಕರಣ ಮತ್ತು ಕಥೆಗಳಿಗಾಗಿ ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ.',
    'footer.copy': '© 2026 ಅಗ್ರಿಮಾರ್ಕೆಟ್ ಸಹಕಾರಿ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    'forms.required': 'ದಯವಿಟ್ಟು ಅಗತ್ಯ ಕ್ಷೇತ್ರಗಳನ್ನು ತುಂಬಿ.',
    'forms.email': 'ಮಾನ್ಯ ಇಮೇಲ್ ನಮೂದಿಸಿ.',
    'forms.phone': 'ಮಾನ್ಯ ದೂರವಾಣಿ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
    'wishlist.added': 'ಇಷ್ಟಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ.',
    'wishlist.removed': 'ಇಷ್ಟಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.',
    'cart.added': 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ.',
    'checkout.empty': 'ಚೆಕ್‌ಔಟ್‌ಗೆ ಮುನ್ನ ಉತ್ಪನ್ನಗಳನ್ನು ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ.',
    'contact.infoTitle': 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ'
  }
};

// Supporting data collections rendered in both languages
const whyPoints = [
  {
    id: 'soil',
    en: 'Builds living soil rich in microbes and organic matter.',
    kn: 'ಜೈವಿಕ ಅವಶಿಷ್ಟಗಳಿಂದ ಸಜೀವ ಮಣ್ಣನ್ನು ನಿರ್ಮಿಸುತ್ತದೆ.'
  },
  {
    id: 'trace',
    en: 'Ensures transparent traceability from farm to fork.',
    kn: 'ಹಳ್ಳಿಯಿಂದ ಪಂಗಡದವರೆಗೆ ಪಾರದರ್ಶಕ ಹಾದಾಬದ್ಧತೆ.'
  },
  {
    id: 'community',
    en: 'Rewards farming families with premium pricing.',
    kn: 'ರೈತರ ಕುಟುಂಬಗಳಿಗೆ ಹೆಚ್ಚುವರಿ ಬೆಲೆ ಲಭಿಸುತ್ತದೆ.'
  }
];

const testimonialsData = [
  {
    quote: {
      en: '“Our turmeric exports doubled after joining AgriMarket.”',
      kn: '“ಅಗ್ರಿಮಾರ್ಕೆಟ್ ಸೇರಿದ್ದರಿಂದ ನಮ್ಮ ಅರಿಶಿನ ರಫ್ತು ದ್ವಿಗುಣವಾಗಿದೆ.”'
    },
    name: {
      en: 'Lakshmi, Kodagu',
      kn: 'ಲಕ್ಷ್ಮಿ, ಕೊಡಗು'
    }
  },
  {
    quote: {
      en: '“Quality reports and logistics are seamless for our retail chain.”',
      kn: '“ಗುಣಮಟ್ಟ ವರದಿ ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್ ನಮ್ಮ ಚಿಲ್ಲರೆ ಸರಪಳಿಗೆ ಸುಗಮವಾಗಿದೆ.”'
    },
    name: {
      en: 'Arun, Mumbai Buyer',
      kn: 'ಅರুণ್, ಮುಂಬೈ ಖರೀದಿದಾರ'
    }
  },
  {
    quote: {
      en: '“Soil labs guided us to earn organic premiums.”',
      kn: '“ಮಣ್ಣಿನ ಪ್ರಯೋಗಾಲಯ ಮಾರ್ಗದರ್ಶನದಿಂದ ಜೈವಿಕ ಪ್ರೀಮಿಯಂ ಗಳಿಸಿದ್ದೇವೆ.”'
    },
    name: {
      en: 'Meena, Dharwad',
      kn: 'ಮೀನಾ, ಧಾರವಾಡ'
    }
  }
];

const productsData = [
  {
    id: 'prod1',
    category: 'fruits',
    price: 664,
    unit: 'kg',
    origin: 'Ratnagiri, Maharashtra',
    cert: 'NPOP + EU Organic',
    image: 'images/Alphonso%20Mango.jfif',
    name: {
      en: 'Alphonso Mangoes',
      kn: 'ಅಲ್ಫಾನ್ಸೋ ಮಾವಿನ ಹಣ್ಣು'
    },
    description: {
      en: 'Sun-ripened mangoes graded for export sweetness.',
      kn: 'ಸೂರ್ಯ ಪಕ್ವತೆ ಪಡೆದ, ರಫ್ತು ಮಟ್ಟದ ಸಿಹಿ ಹೊಂದಿದ ಮಾವುಗಳು.'
    }
  },
  {
    id: 'prod2',
    category: 'grains',
    price: 249,
    unit: 'kg',
    origin: 'Ballari, Karnataka',
    cert: 'India Organic',
    image: 'images/pearl%20millets.jfif',
    name: {
      en: 'Pearl Millets',
      kn: 'ಸಜ್ಜೆ ಧಾನ್ಯ'
    },
    description: {
      en: 'Low glycemic millets cleaned and ready for retail packs.',
      kn: 'ಕಡಿಮೆ ಗ್ಲೈಸೆಮಿಕ್ ಸಜ್ಜೆ, ಚಿಲ್ಲರೆ ಪ್ಯಾಕ್‌ಗೆ ತಯಾರಿ.'
    }
  },
  {
    id: 'prod3',
    category: 'fruits',
    price: 830,
    unit: 'kg',
    origin: 'Chikmagalur, Karnataka',
    cert: 'USDA Organic',
    image: 'images/hass%20avocado.jfif',
    name: {
      en: 'Hass Avocado',
      kn: 'ಹಾಸ್ ಅವೋಕಾಡೊ'
    },
    description: {
      en: 'Creamy texture ideal for export hospitality clients.',
      kn: 'ರಫ್ತು ಆಹಾರ ಸೇವೆಗಳಿಗೆ ಸೂಕ್ತ ಕ್ರೀಮಿ ಅವೋಕಾಡೊ.'
    }
  },
  {
    id: 'prod4',
    category: 'vegetables',
    price: 332,
    unit: 'kg',
    origin: 'Ooty, Tamil Nadu',
    cert: 'NPOP',
    image: 'images/baby%20spinach.jfif',
    name: {
      en: 'Baby Spinach',
      kn: 'ಸಣ್ಣ ಪಾಲಕ್'
    },
    description: {
      en: 'Hydro-cooled spinach leaves for salad brands.',
      kn: 'ಸಲಾಡ್ ಬ್ರಾಂಡ್‌ಗಳಿಗೆ ಹೈಡ್ರೋ-ಶೀತಲೀಕೃತ ಪಾಲಕ್ ಎಲೆಗಳು.'
    }
  },
  {
    id: 'prod5',
    category: 'spices',
    price: 498,
    unit: 'kg',
    origin: 'Erode, Tamil Nadu',
    cert: 'NOP + Fairtrade',
    image: 'images/turmeric%20fingers.jfif',
    name: {
      en: 'Turmeric Fingers',
      kn: 'ಅರಿಶಿನ ಬೆರಳು'
    },
    description: {
      en: 'High curcumin Lakadong turmeric, steam sterilized.',
      kn: 'ಹೈ ಕುರ್ಕುಮಿನ್ ಲಕಾಡಾಂಗ್ ಅರಿಶಿನ, ಆವಿನ ಶುದ್ಧೀಕರಿಸಲಾಗಿದೆ.'
    }
  },
  {
    id: 'prod6',
    category: 'grains',
    price: 415,
    unit: 'kg',
    origin: 'Punjab, India',
    cert: 'NPOP',
    image: 'images/basmati%20rice.jfif',
    name: {
      en: 'Basmati Rice',
      kn: 'ಬಾಸ್ಮತಿ ಅಕ್ಕಿ'
    },
    description: {
      en: 'Aged 18 months for fragrant, long grains.',
      kn: '18 ತಿಂಗಳು ಮೇಜರ್ ಮಾಡಿದ ಸುಗಂಧ ದೀರ್ಘ ಧಾನ್ಯ.'
    }
  },
  {
    id: 'prod7',
    category: 'spices',
    price: 996,
    unit: 'kg',
    origin: 'Coorg, Karnataka',
    cert: 'Rainforest Alliance',
    image: 'images/arabica%20coffeee.jfif',
    name: {
      en: 'Arabica Coffee',
      kn: 'ಅರಾಬಿಕಾ ಕಾಫಿ'
    },
    description: {
      en: 'Shade-grown cherries, washed and sun-dried.',
      kn: 'ನೆರಳು ಬೆಳೆದು, ತೊಳೆಯಲ್ಪಟ್ಟು, ಸೂರ್ಯದಲ್ಲಿ ಒಣಗಿಸಿದ ಕಾಫಿ.'
    }
  },
  {
    id: 'prod8',
    category: 'spices',
    price: 581,
    unit: 'litre',
    origin: 'Pollachi, Tamil Nadu',
    cert: 'India Organic',
    image: 'images/cold%20pressed%20coconut%20oil.jfif',
    name: {
      en: 'Cold-pressed Coconut Oil',
      kn: 'ಕೋಲ್ಡ್ ಪ್ರೆಸ್ ತೆಂಗಿನ ಎಣ್ಣೆ'
    },
    description: {
      en: 'Glass bottled, moisture-controlled batches.',
      kn: 'ಗಾಜು ಬಾಟಲಿ, ತೇವ ನಿಯಂತ್ರಿತ ಬ್ಯಾಚ್‌ಗಳು.'
    }
  }
];

const blogPosts = [
  {
    title: {
      en: 'Regenerative Soil Testing Made Simple',
      kn: 'ಪುನರುಜ್ಜೀವೀಕರಣ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಸರಳ ವಿಧಾನ'
    },
    snippet: {
      en: 'Learn how to read microbial reports and plan composting.',
      kn: 'ಜೀವಾಣು ವರದಿಗಳನ್ನು ಓದಿ ಕಂಪೋಸ್ಟ್ ಯೋಜನೆ ಹೇಗೆ ಮಾಡಬೇಕು.'
    },
    image: 'images/blog%20photo%201.jfif'
  },
  {
    title: {
      en: 'Designing Cold Chain for Leafy Greens',
      kn: 'ಪಾಲಕ್‌ಗೆ ಚಳಿ ಸರಪಳಿ ರೂಪಿಸುವುದು'
    },
    snippet: {
      en: 'Step-by-step guide for farm-level precooling.',
      kn: 'ತೋಟ ಮಟ್ಟದ ಪೂರ್ವ ಶೀತೀಕರಣದ ಹಂತಗಳು.'
    },
    image: 'images/blog%20photo%203.jfif'
  },
  {
    title: {
      en: 'Export Documentation Checklist 2026',
      kn: '2026 ರ ರಫ್ತು ದಾಖಲೆ ಚೆಕ್‌ಲಿಸ್ಟ್'
    },
    snippet: {
      en: 'Keep customs paperwork ready for faster clearance.',
      kn: 'ಕಸ್ಟಮ್ಸ್ paperwork ತ್ವರಿತ ಕ್ಲಿಯರೆನ್ಸ್‌ಗೆ ತಯಾರಿರಿ.'
    },
    image: 'images/basmati%20rice.jfif'
  },
  {
    title: {
      en: 'How Buyers Evaluate Organic Lots',
      kn: 'ಖರೀದಿದಾರರು ಜೈವಿಕ ಸರಕುಗಳನ್ನು ಹೇಗೆ ಮೌಲ್ಯಾಂಕಿಸುತ್ತಾರೆ'
    },
    snippet: {
      en: 'Quality cues for retail, HoReCa, and wellness brands.',
      kn: 'ಚಿಲ್ಲರೆ, ಹೋಟೆಲ್ ಮತ್ತು ವೆಲ್ಲ್ನೆಸ್ ಬ್ರಾಂಡ್‌ಗಳ ಗುಣಮಟ್ಟ ಮಾನದಂಡ.'
    },
    image: 'images/blog%20photo%204.jfif'
  }
];

const faqItems = [
  {
    question: {
      en: 'Do you provide lab reports?',
      kn: 'ಲ್ಯಾಬ್ ವರದಿಗಳನ್ನು ನೀವು ಒದಗಿಸುತ್ತೀರಾ?'
    },
    answer: {
      en: 'Yes, every lot ships with residue and microbial reports.',
      kn: 'ಹೌದು, ಪ್ರತಿಯೊಂದು ಸರಕು ಅವಶೇಷ ಮತ್ತು ಜೀವಾಣು ವರದಿಗಳೊಂದಿಗೆ ಬರುತ್ತದೆ.'
    }
  },
  {
    question: {
      en: 'Can small farmers join?',
      kn: 'ಸಣ್ಣ ರೈತರು ಸೇರಬಹುದೇ?'
    },
    answer: {
      en: 'Absolutely. We run group certification and training.',
      kn: 'ಖಂಡಿತ. ಗುಂಪು ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ತರಬೇತಿ ವ್ಯವಸ್ಥೆಯಿದೆ.'
    }
  },
  {
    question: {
      en: 'What payment modes are supported?',
      kn: 'ಯಾವ ಪಾವತಿ ವಿಧಾನಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತೀರಿ?'
    },
    answer: {
      en: 'Bank transfer, LC, and escrow for exports.',
      kn: 'ರಫ್ತುಗಳಿಗೆ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ, LC ಮತ್ತು ಎಸ್ಕ್ರೋ.'
    }
  },
  {
    question: {
      en: 'Do you arrange logistics?',
      kn: 'ಲಾಗಿಸ್ಟಿಕ್ಸ್ ವ್ಯವಸ್ಥೆ ಮಾಡುತ್ತೀರಾ?'
    },
    answer: {
      en: 'Yes, multi-temperature logistics across India and ports.',
      kn: 'ಹೌದು, ಭಾರತಾದ್ಯಂತ ಮತ್ತು ಬಂದರುಗಳಿಗೆ ಬಹು-ತಾಪಮಾನ ಲಾಜಿಸ್ಟಿಕ್ಸ್.'
    }
  }
];

const exportSteps = [
  {
    title: {
      en: 'Share demand brief',
      kn: 'ಬೇಡಿಕೆ ಹಂಚಿಕೆ'
    },
    text: {
      en: 'Tell us commodity, grade, and destination.',
      kn: 'ಉತ್ಪನ್ನ, ಗ್ರೇಡ್, ಗಮ್ಯಸ್ಥಾನದ ವಿವರ ಹಂಚಿ.'
    }
  },
  {
    title: {
      en: 'Farm aggregation',
      kn: 'ತೋಟ ಸಂಗ್ರಹ'
    },
    text: {
      en: 'We pool certified farms and run QA.',
      kn: 'ಪ್ರಮಾಣಿತ ತೋಟಗಳನ್ನು ಸೇರಿಸಿ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ ನಡೆಸುತ್ತೇವೆ.'
    }
  },
  {
    title: {
      en: 'Dispatch & tracking',
      kn: 'ರವಾನೆ & ಅನುಸರಣೆ'
    },
    text: {
      en: 'Logistics updates with live tracking.',
      kn: 'ಲಾಗಿಸ್ಟಿಕ್ಸ್ ನವೀಕರಣ ಮತ್ತು ಜೀವಂತ ಟ್ರ್ಯಾಕಿಂಗ್.'
    }
  }
];

const selectors = {
  featured: '#featuredProducts',
  whyList: '#whyList',
  testimonials: '#testimonials',
  productGrid: '#productGrid',
  blogGrid: '#blogGrid',
  faqWrap: '#faqWrap',
  cartList: '#cartItems',
  cartTotal: '#cartTotal',
  checkoutSummary: '#checkoutSummary',
  exportSteps: '#exportSteps'
};

const state = {
  lang: localStorage.getItem('agrimarketLang') || 'en',
  theme: localStorage.getItem('agrimarketTheme') || 'light',
  filters: {
    search: '',
    category: 'all'
  }
};

// Utility helpers
const doc = (sel) => document.querySelector(sel);
const docAll = (sel) => Array.from(document.querySelectorAll(sel));
const t = (key) => translations[state.lang]?.[key] ?? translations.en[key] ?? key;
const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(value);

const setElementCopy = (el, value) => {
  if (!el) return;
  const textNode = Array.from(el.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0);
  if (textNode) {
    textNode.textContent = value;
    return;
  }
  if (el.childElementCount === 0) {
    el.textContent = value;
  } else {
    el.insertAdjacentText('afterbegin', value);
  }
};

const ensureNavControls = () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let controls = navbar.querySelector('.nav-controls');
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'nav-controls';
    navbar.appendChild(controls);
  }

  const langToggle = document.getElementById('langToggle');
  if (langToggle && langToggle.parentElement !== controls) {
    controls.appendChild(langToggle);
  }

  let themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) {
    themeToggle = document.createElement('button');
    themeToggle.id = 'themeToggle';
    themeToggle.className = 'theme-toggle';
    controls.appendChild(themeToggle);
  } else if (themeToggle.parentElement !== controls) {
    controls.appendChild(themeToggle);
  }
};

const applyTheme = () => {
  const isDark = state.theme === 'dark';
  document.body.classList.toggle('theme-dark', isDark);
  document.body.classList.toggle('theme-light', !isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
};

const initThemeToggle = () => {
  ensureNavControls();
  const toggle = document.getElementById('themeToggle');
  if (toggle && toggle.dataset.bound !== 'true') {
    toggle.dataset.bound = 'true';
    toggle.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('agrimarketTheme', state.theme);
      applyTheme();
    });
  }
  applyTheme();
};

const getCart = () => JSON.parse(localStorage.getItem('agrimarketCart') || '[]');
const setCart = (items) => {
  localStorage.setItem('agrimarketCart', JSON.stringify(items));
  updateCartCount();
  renderCartPage();
  renderCheckout();
};

const getWishlist = () => JSON.parse(localStorage.getItem('agrimarketWishlist') || '[]');
const setWishlist = (items) => localStorage.setItem('agrimarketWishlist', JSON.stringify(items));

const updateCartCount = () => {
  const counter = document.getElementById('cart-count');
  if (!counter) return;
  const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
  counter.textContent = total;
};

const applyTranslations = () => {
  docAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) {
      setElementCopy(el, t(key));
    }
  });

  docAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key) {
      el.placeholder = t(key);
    }
  });

  docAll('[data-i18n-value]').forEach((el) => {
    const key = el.dataset.i18nValue;
    if (key) {
      el.value = t(key);
    }
  });
};

const renderWhy = () => {
  const list = doc(selectors.whyList);
  if (!list) return;
  list.innerHTML = whyPoints.map((point) => `<li>${point[state.lang]}</li>`).join('');
};

const renderTestimonials = () => {
  const wrap = doc(selectors.testimonials);
  if (!wrap) return;
  wrap.innerHTML = testimonialsData
    .map(
      (item) => `
        <article class="testimonial">
          <p>${item.quote[state.lang]}</p>
          <strong>${item.name[state.lang]}</strong>
        </article>
      `
    )
    .join('');
};

const productCardTemplate = (product) => {
  const saved = getWishlist().includes(product.id);
  return `
    <article class="card product-card" data-product="${product.id}">
      <a class="detail-thumb" href="product-details.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name[state.lang]}">
      </a>
      <h3>${product.name[state.lang]}</h3>
      <p>${product.description[state.lang]}</p>
      <p class="price">${formatCurrency(product.price)}/${product.unit}</p>
      <div class="actions">
        <button class="icon-btn add-cart" data-product="${product.id}">${t('products.addCart')}</button>
        <button class="icon-btn secondary wishlist" data-product="${product.id}">${saved ? t('products.removeWishlist') : t('products.addWishlist')}</button>
      </div>
    </article>
  `;
};

const bindProductCardActions = (root) => {
  if (!root) return;
  root.querySelectorAll('.add-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.product, 1);
      alert(t('cart.added'));
    });
  });

  root.querySelectorAll('.wishlist').forEach((btn) => {
    btn.addEventListener('click', () => {
      const added = toggleWishlist(btn.dataset.product);
      alert(t(added ? 'wishlist.added' : 'wishlist.removed'));
      renderProductList();
      renderFeaturedProducts();
      renderProductDetails();
    });
  });
};

const renderFeaturedProducts = () => {
  const wrap = doc(selectors.featured);
  if (!wrap) return;
  const featured = productsData.slice(0, 3);
  wrap.innerHTML = featured.map((product) => productCardTemplate(product)).join('');
  bindProductCardActions(wrap);
};

const renderProductList = () => {
  const grid = doc(selectors.productGrid);
  if (!grid) return;

  const searchValue = state.filters.search.toLowerCase();
  const filtered = productsData.filter((product) => {
    const matchesCategory = state.filters.category === 'all' || product.category === state.filters.category;
    const matchesSearch =
      product.name[state.lang].toLowerCase().includes(searchValue) ||
      product.description[state.lang].toLowerCase().includes(searchValue);
    return matchesCategory && matchesSearch;
  });

  const searchInput = document.getElementById('productSearch');
  if (searchInput) {
    searchInput.value = state.filters.search;
  }

  docAll('[data-filter]').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.filter === state.filters.category);
  });

  if (!filtered.length) {
    grid.innerHTML = `<p>${t('products.empty')}</p>`;
    return;
  }

  grid.innerHTML = filtered.map((product) => productCardTemplate(product)).join('');
  bindProductCardActions(grid);
};

const bindProductFilterControls = () => {
  const searchInput = document.getElementById('productSearch');
  if (searchInput && !searchInput.dataset.bound) {
    searchInput.dataset.bound = 'true';
    searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      renderProductList();
    });
  }

  docAll('[data-filter]').forEach((chip) => {
    if (chip.dataset.bound === 'true') return;
    chip.dataset.bound = 'true';
    chip.addEventListener('click', () => {
      state.filters.category = chip.dataset.filter;
      docAll('[data-filter]').forEach((el) => el.classList.remove('active'));
      chip.classList.add('active');
      renderProductList();
    });
  });
};

const addToCart = (productId, qty = 1) => {
  const product = productsData.find((item) => item.id === productId);
  if (!product) return;
  const safeQty = Math.max(1, qty);
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += safeQty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.image,
      quantity: safeQty
    });
  }

  setCart(cart);
};

const toggleWishlist = (productId) => {
  const wishlist = getWishlist();
  const index = wishlist.indexOf(productId);
  const added = index === -1;

  if (added) {
    wishlist.push(productId);
  } else {
    wishlist.splice(index, 1);
  }

  setWishlist(wishlist);
  return added;
};

const renderProductDetails = () => {
  if (document.body.dataset.page !== 'product-details') return;
  const container = doc('#productDetail');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id') || productsData[0].id;
  const product = productsData.find((item) => item.id === productId) || productsData[0];
  const saved = getWishlist().includes(product.id);

  container.innerHTML = `
    <div class="detail-wrapper">
      <div class="detail-media">
        <img src="${product.image}" alt="${product.name[state.lang]}">
      </div>
      <div class="detail-info">
        <h1>${product.name[state.lang]}</h1>
        <p class="price">${formatCurrency(product.price)}/${product.unit}</p>
        <p>${product.description[state.lang]}</p>
        <div class="detail-meta">
          <p><strong>${t('productDetails.originLabel')}:</strong> ${product.origin}</p>
          <p><strong>${t('productDetails.certLabel')}:</strong> ${product.cert}</p>
        </div>
        <label for="detailQty">${t('productDetails.quantityLabel')}
          <input id="detailQty" type="number" min="1" value="1">
        </label>
        <div class="btn-row">
          <button class="btn" id="detailAddCart">${t('productDetails.addCart')}</button>
          <button class="btn secondary" id="detailWishlist">${saved ? t('products.removeWishlist') : t('productDetails.addWishlist')}</button>
        </div>
      </div>
    </div>
  `;

  const qtyInput = document.getElementById('detailQty');
  const addBtn = document.getElementById('detailAddCart');
  const wishlistBtn = document.getElementById('detailWishlist');

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const qty = parseInt(qtyInput.value, 10) || 1;
      addToCart(product.id, qty);
      alert(t('cart.added'));
    });
  }

  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
      const added = toggleWishlist(product.id);
      alert(t(added ? 'wishlist.added' : 'wishlist.removed'));
      renderProductDetails();
      renderProductList();
      renderFeaturedProducts();
    });
  }

  document.title = `${product.name[state.lang]} | AgriMarket`;
};

const renderBlog = () => {
  const grid = doc(selectors.blogGrid);
  if (!grid) return;
  grid.innerHTML = blogPosts
    .map(
      (post) => `
        <article class="blog-card">
          <img src="${post.image}" alt="${post.title[state.lang]}">
          <div class="content">
            <h3>${post.title[state.lang]}</h3>
            <p>${post.snippet[state.lang]}</p>
            <a href="#">${t('blog.readMore')}</a>
          </div>
        </article>
      `
    )
    .join('');
};

const renderFAQ = () => {
  const wrap = doc(selectors.faqWrap);
  if (!wrap) return;
  wrap.innerHTML = faqItems
    .map(
      (faq, index) => `
        <div class="faq-item" data-index="${index}">
          <h3>${faq.question[state.lang]} <span>+</span></h3>
          <p>${faq.answer[state.lang]}</p>
        </div>
      `
    )
    .join('');

  wrap.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });
};

const renderExportSteps = () => {
  const wrap = doc(selectors.exportSteps);
  if (!wrap) return;
  wrap.innerHTML = exportSteps
    .map(
      (step) => `
        <article class="card">
          <h3>${step.title[state.lang]}</h3>
          <p>${step.text[state.lang]}</p>
        </article>
      `
    )
    .join('');
};

const renderCartPage = () => {
  const list = doc(selectors.cartList);
  const totalBox = doc(selectors.cartTotal);
  if (!list || !totalBox) return;

  const cart = getCart();
  if (!cart.length) {
    list.innerHTML = `<p>${t('cart.empty')}</p>`;
    totalBox.textContent = formatCurrency(0);
    return;
  }

  list.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item" data-product="${item.id}">
          <img src="${item.image}" alt="${item.name[state.lang]}">
          <div>
            <h3>${item.name[state.lang]}</h3>
            <p>${formatCurrency(item.price)}/${item.unit}</p>
          </div>
          <div>
            <label>${t('cart.quantity')}
              <input type="number" class="cart-qty" min="1" value="${item.quantity}">
            </label>
          </div>
          <button class="icon-btn secondary remove-item">${t('cart.remove')}</button>
        </div>
      `
    )
    .join('');

  list.querySelectorAll('.cart-qty').forEach((input) => {
    input.addEventListener('change', (e) => {
      const productId = e.target.closest('.cart-item').dataset.product;
      const newQty = Math.max(1, parseInt(e.target.value, 10) || 1);
      updateCartQuantity(productId, newQty);
    });
  });

  list.querySelectorAll('.remove-item').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const productId = e.target.closest('.cart-item').dataset.product;
      removeCartItem(productId);
    });
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalBox.textContent = formatCurrency(total);
};

const updateCartQuantity = (productId, qty) => {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity = qty;
  setCart(cart);
};

const removeCartItem = (productId) => {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  setCart(cart);
};

const bindCartCTA = () => {
  const btn = document.getElementById('checkoutBtn');
  if (!btn || btn.dataset.bound === 'true') return;
  btn.dataset.bound = 'true';
  btn.addEventListener('click', () => {
    if (!getCart().length) {
      alert(t('checkout.empty'));
      return;
    }
    window.location.href = 'checkout.html';
  });
};

const renderCheckout = () => {
  const summary = doc(selectors.checkoutSummary);
  if (!summary) return;

  const cart = getCart();
  if (!cart.length) {
    summary.innerHTML = `<p>${t('checkout.empty')}</p>`;
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  summary.innerHTML = `
    <div class="summary-list">
      ${cart
        .map(
          (item) => `
            <div class="summary-row">
              <div>
                <p class="summary-item-name">${item.name[state.lang]}</p>
                <p class="summary-item-meta">${item.quantity} × ${formatCurrency(item.price)}/${item.unit}</p>
              </div>
              <p class="summary-item-total">${formatCurrency(item.price * item.quantity)}</p>
            </div>
          `
        )
        .join('')}
      <div class="summary-total">
        <span>${t('cart.total')}</span>
        <span>${formatCurrency(total)}</span>
      </div>
    </div>
  `;
};

const bindCheckoutForm = () => {
  const form = document.getElementById('checkoutForm');
  if (!form || form.dataset.bound === 'true') return;
  form.dataset.bound = 'true';
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!getCart().length) {
      alert(t('checkout.empty'));
      return;
    }
    setCart([]);
    const success = document.getElementById('checkoutSuccess');
    if (success) {
      success.textContent = t(success.dataset.message || 'checkout.success');
      success.style.display = 'block';
    }
    form.reset();
  });
};

const bindGeneralForms = () => {
  docAll('form[data-validate]').forEach((form) => {
    if (form.dataset.bound === 'true') return;
    form.dataset.bound = 'true';
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = form.querySelectorAll('[required]');
      for (const input of inputs) {
        if (!input.value.trim()) {
          alert(t('forms.required'));
          return;
        }
      }

      const emailField = form.querySelector('input[type="email"]');
      if (emailField && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
        alert(t('forms.email'));
        return;
      }

      const phoneField = form.querySelector('input[type="tel"]');
      if (phoneField && !/^\+?[0-9\s-]{7,15}$/.test(phoneField.value)) {
        alert(t('forms.phone'));
        return;
      }

      const successTarget = form.querySelector('.success-msg');
      if (successTarget) {
        successTarget.textContent = t(successTarget.dataset.message);
        successTarget.style.display = 'block';
      }

      form.reset();
    });
  });
};

const initLanguageToggle = () => {
  const toggle = document.getElementById('langToggle');
  if (!toggle || toggle.dataset.bound === 'true') return;
  toggle.dataset.bound = 'true';
  toggle.addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'kn' : 'en';
    localStorage.setItem('agrimarketLang', state.lang);
    refreshContent();
  });
};

const refreshContent = () => {
  document.documentElement.lang = state.lang === 'kn' ? 'kn' : 'en';
  document.body.dataset.lang = state.lang;
  const toggle = document.getElementById('langToggle');
  if (toggle) {
    toggle.textContent = state.lang === 'en' ? 'KN' : 'EN';
  }
  applyTranslations();
  renderWhy();
  renderTestimonials();
  renderFeaturedProducts();
  renderProductList();
  renderProductDetails();
  renderBlog();
  renderFAQ();
  renderExportSteps();
  renderCartPage();
  renderCheckout();
  updateCartCount();
};

const initPage = () => {
  ensureNavControls();
  bindProductFilterControls();
  bindGeneralForms();
  bindCartCTA();
  bindCheckoutForm();
  initLanguageToggle();
  initThemeToggle();
  refreshContent();
};

document.addEventListener('DOMContentLoaded', initPage);