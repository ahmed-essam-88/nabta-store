export const locales = ['en', 'ar'];
export const defaultLocale = 'en';

export const dict = {
  en: {
    dir: 'ltr', brand: 'NABTA', tagline: 'Plants and pots, delivered with care',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { shop: 'Shop', about: 'About', cart: 'Cart', admin: 'Admin' },
    hero: { kicker: 'Free delivery over 400 EGP', title: 'Green that survives your flat', sub: 'Hardy plants, real terracotta and the food they need. Order online, pay by transfer, and we confirm your order by hand.', cta: 'See the plants' },
    search: { label: 'Search the shop', placeholder: 'Search by plant, pot or care item', button: 'Search' },
    filters: { all: 'All', categories: 'Sections', results: 'items' },
    product: { add: 'Add to cart', added: 'Added', stock: 'In stock', out: 'Out of stock', specs: 'Details', back: 'Back to the shop', qty: 'Quantity' },
    cart: { title: 'Your cart', empty: 'Your cart is empty.', remove: 'Remove', total: 'Total', checkout: 'Continue to checkout', continue: 'Keep shopping', items: 'items' },
    checkout: { title: 'Checkout', intro: 'This is a manual checkout. No card is charged and no payment gateway is used.', name: 'Full name', phone: 'Phone number', address: 'Address', city: 'City', note: 'Order note (optional)', submit: 'Place the order', payTitle: 'How to pay', payBody: 'Transfer the total to Vodafone Cash or InstaPay on 01203151804. Then send the transfer receipt and your delivery details to Ahmed on WhatsApp with your order number. Your order is confirmed by hand once the transfer is checked.', ref: 'Transfer reference', demo: 'Your name, phone and address are not typed into this site and the site does not record them. After you place the order you send them to Ahmed privately over WhatsApp.' },
    order: { waBtn: 'Send my details on WhatsApp', waHello: 'Hello Ahmed, my order number is', waTotal: 'Total', waMine: 'My name, phone and delivery address', title: 'Order received', body: 'Save your order number. Next, send your name, phone, address and the transfer receipt to Ahmed on WhatsApp. The site does not keep them.', number: 'Order number', status: 'Status', pending: 'Waiting for the transfer', paid: 'Paid', fulfilled: 'Fulfilled', contact: 'Questions? Call or message 01203151804.' },
    about: { title: 'About NABTA', p1: 'NABTA is a small plant shop built as a complete storefront: a searchable catalogue, plant pages, a cart, a manual-transfer checkout and an admin area.', p2: 'Every order is confirmed by hand. Payment is by transfer to the number below, never by card.', built: 'Built and maintained by', contact: 'Contact and orders' },
    footer: { rights: 'All rights reserved', made: 'Built with Next.js and hosted free on Vercel.' },
    admin: { title: 'Admin', login: 'Sign in', email: 'Owner email', password: 'Password', products: 'Items', orders: 'Orders', add: 'Add item', save: 'Save', remove: 'Delete', logout: 'Sign out', markPaid: 'Mark paid', markFulfilled: 'Mark fulfilled', customer: 'Customer', total: 'Total', status: 'Status', ref: 'Reference' },
  },
  ar: {
    dir: 'rtl', brand: 'نبتة', tagline: 'نباتات وأصص توصلك بكل عناية',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { shop: 'المتجر', about: 'عن نبتة', cart: 'السلة', admin: 'الإدارة' },
    hero: { kicker: 'توصيل مجاني فوق ٤٠٠ جنيه', title: 'أخضر يعيش في شقتك', sub: 'نباتات صبورة وأصص فخار حقيقية والغذا اللي محتاجاه. اطلب أونلاين، ادفع بتحويل، وإحنا نأكد الطلب بإيدينا.', cta: 'اتفرج على النباتات' },
    search: { label: 'ابحث في المتجر', placeholder: 'ابحث بنبات أو أصيص أو حاجة عناية', button: 'بحث' },
    filters: { all: 'الكل', categories: 'الأقسام', results: 'منتج' },
    product: { add: 'أضف للسلة', added: 'تمت الإضافة', stock: 'متوفر', out: 'غير متوفر', specs: 'التفاصيل', back: 'رجوع للمتجر', qty: 'الكمية' },
    cart: { title: 'سلة الشراء', empty: 'السلة فاضية.', remove: 'إزالة', total: 'الإجمالي', checkout: 'إتمام الطلب', continue: 'كمل تسوق', items: 'منتج' },
    checkout: { title: 'إتمام الطلب', intro: 'الدفع هنا يدوي. مفيش خصم من كارت ومفيش بوابة دفع.', name: 'الاسم بالكامل', phone: 'رقم الموبايل', address: 'العنوان', city: 'المدينة', note: 'ملاحظة على الطلب (اختياري)', submit: 'تأكيد الطلب', payTitle: 'طريقة الدفع', payBody: 'حوّل الإجمالي على فودافون كاش أو إنستاباي على 01203151804. بعدها ابعت صورة التحويل وبيانات التوصيل لأحمد على واتساب مع رقم الطلب. الطلب يتأكد يدويًا بعد مراجعة التحويل.', ref: 'رقم عملية التحويل', demo: 'اسمك ورقم موبايلك وعنوانك مش بيتكتبوا في الموقع والموقع مش بيسجلهم. بعد ما تأكد الطلب بتبعتهم لأحمد على واتساب في رسالة خاصة.' },
    order: { waBtn: 'ابعت بياناتي على واتساب', waHello: 'السلام عليكم، رقم طلبي', waTotal: 'الإجمالي', waMine: 'اسمي وموبايلي وعنوان التوصيل', title: 'وصلنا طلبك', body: 'احتفظ برقم الطلب. الخطوة الجاية: ابعت اسمك وموبايلك وعنوانك وصورة التحويل لأحمد على واتساب. الموقع مش بيحتفظ بيهم.', number: 'رقم الطلب', status: 'الحالة', pending: 'في انتظار التحويل', paid: 'تم الدفع', fulfilled: 'تم التسليم', contact: 'أي استفسار؟ اتصل أو ابعت على 01203151804.' },
    about: { title: 'عن نبتة', p1: 'نبتة متجر صغير مبني كمتجر كامل: كتالوج فيه بحث، صفحات نباتات، سلة، دفع بتحويل، وإدارة.', p2: 'كل طلب يتأكد يدويًا. الدفع بتحويل على الرقم اللي تحت، مش بكارت.', built: 'من صنع', contact: 'التواصل والطلبات' },
    footer: { rights: 'كل الحقوق محفوظة', made: 'مبني بـ Next.js ومستضاف مجانًا على Vercel.' },
    admin: { title: 'الإدارة', login: 'دخول', email: 'إيميل المالك', password: 'كلمة السر', products: 'المنتجات', orders: 'الطلبات', add: 'إضافة منتج', save: 'حفظ', remove: 'حذف', logout: 'خروج', markPaid: 'تم الدفع', markFulfilled: 'تم التسليم', customer: 'العميل', total: 'الإجمالي', status: 'الحالة', ref: 'التحويل' },
  },
};

export const categories = [
  { id: 'plants', en: 'Plants', ar: 'نباتات' },
  { id: 'pots', en: 'Pots', ar: 'أصص' },
  { id: 'care', en: 'Care', ar: 'عناية' },
  { id: 'tools', en: 'Tools', ar: 'أدوات' },
];

export const t = (locale) => dict[locale] || dict.en;
export const catName = (id, locale) => { const c = categories.find((x) => x.id === id); return c ? c[locale] || c.en : id; };
export const money = (n, locale) => new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(n);
