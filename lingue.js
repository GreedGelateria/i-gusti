/* GREED – I Gusti in inglese, spagnolo, cinese, tedesco e francese.
   Si attiva con ?lang=en | es | zh | de | fr (lo ricorda per la sessione). In italiano non cambia niente.
   I nomi dei gusti arrivano tradotti da Firestore (config/gusti_tr), li prepara il server. */
(function () {
  var LINGUE = ['it', 'en', 'es', 'zh', 'de', 'fr'];
  var p = new URLSearchParams(location.search).get('lang');
  var L = 'it';
  try {
    if (LINGUE.indexOf(p) >= 0) { L = p; sessionStorage.setItem('greed_lang', p); }
    else { var s = sessionStorage.getItem('greed_lang'); if (LINGUE.indexOf(s) >= 0) L = s; }
  } catch (e) { if (LINGUE.indexOf(p) >= 0) L = p; }
  var I = { en: 0, es: 1, zh: 2, de: 3, fr: 4 }[L];

  /* ── Pagine del sito nelle varie lingue ── */
  var SITO = {
    it: { home: 'https://gelateriagreed.it/', fil: 'https://gelateriagreed.it/la-nostra-filosofia/', sto: 'https://gelateriagreed.it/la-storia/', dove: 'https://gelateriagreed.it/dove-siamo/' },
    en: { home: 'https://gelateriagreed.it/en/', fil: 'https://gelateriagreed.it/en/our-philosophy/', sto: 'https://gelateriagreed.it/en/our-story/', dove: 'https://gelateriagreed.it/en/find-us/' },
    es: { home: 'https://gelateriagreed.it/es/', fil: 'https://gelateriagreed.it/es/nuestra-filosofia/', sto: 'https://gelateriagreed.it/es/nuestra-historia/', dove: 'https://gelateriagreed.it/es/donde-estamos/' },
    zh: { home: 'https://gelateriagreed.it/zh/', fil: 'https://gelateriagreed.it/zh/philosophy/', sto: 'https://gelateriagreed.it/zh/story/', dove: 'https://gelateriagreed.it/zh/find-us/' },
    de: { home: 'https://gelateriagreed.it/de/', fil: 'https://gelateriagreed.it/de/unsere-philosophie/', sto: 'https://gelateriagreed.it/de/unsere-geschichte/', dove: 'https://gelateriagreed.it/de/so-finden-sie-uns/' },
    fr: { home: 'https://gelateriagreed.it/fr/', fil: 'https://gelateriagreed.it/fr/notre-philosophie/', sto: 'https://gelateriagreed.it/fr/notre-histoire/', dove: 'https://gelateriagreed.it/fr/nous-trouver/' }
  };

  /* ── Testi fissi dell'app: italiano → [inglese, spagnolo, cinese] ── */
  var D = [
    ['🔥 OFFERTA IN CORSO', '🔥 OFFER ON NOW', '🔥 OFERTA EN CURSO', '🔥 优惠进行中', '🔥 ANGEBOT LÄUFT', '🔥 OFFRE EN COURS'],
    ['Home', 'Home', 'Inicio', '首页', 'Startseite', 'Accueil'],
    ['Filosofia', 'Philosophy', 'Filosofía', '理念', 'Philosophie', 'Philosophie'],
    ['La Storia', 'Our Story', 'Historia', '品牌故事', 'Unsere Geschichte', 'Notre histoire'],
    ['Dove Siamo', 'Find Us', 'Dónde estamos', '店铺位置', 'So finden Sie uns', 'Nous trouver'],
    ['Esci', 'Log out', 'Salir', '退出', 'Abmelden', 'Se déconnecter'],
    ['🛒 Carrello', '🛒 Cart', '🛒 Carrito', '🛒 购物车', '🛒 Warenkorb', '🛒 Panier'],
    ['GREED · Gelateria Naturale · Frascati', 'GREED · Natural Gelateria · Frascati', 'GREED · Heladería natural · Frascati', 'GREED · 天然冰淇淋店 · 弗拉斯卡蒂', 'GREED · Natürliche Eisdiele · Frascati', 'GREED · Glacier naturel · Frascati'],
    ['I nostri', 'Our', 'Nuestros', '我们的', 'Unsere', 'Nos'],
    ['gusti', 'flavours', 'sabores', '口味', 'Sorten', 'parfums'],
    ['Materie prime selezionate, territorio laziale, stagioni rispettate. Ogni vaschetta preparata fresca.', 'Selected ingredients from Lazio, following the seasons. Every tub made fresh.', 'Materias primas seleccionadas, del Lacio y de temporada. Cada tarrina se prepara al momento.', '精选拉齐奥本地应季原料，每一盒都现做。', 'Ausgewählte Zutaten aus dem Latium, im Rhythmus der Jahreszeiten. Jede Box frisch zubereitet.', 'Des ingrédients sélectionnés du Latium, au rythme des saisons. Chaque bac préparé frais.'],
    ['⚬ Caricamento...', '⚬ Loading...', '⚬ Cargando...', '⚬ 加载中...', '⚬ Wird geladen...', '⚬ Chargement...'],
    ['🌿 Senza glutine', '🌿 Gluten-free', '🌿 Sin gluten', '🌿 无麸质', '🌿 Glutenfrei', '🌿 Sans gluten'],
    ['📍 Piazza Roma 16, Frascati', '📍 Piazza Roma 16, Frascati', '📍 Piazza Roma 16, Frascati', '📍 弗拉斯卡蒂罗马广场16号', '📍 Piazza Roma 16, Frascati', '📍 Piazza Roma 16, Frascati'],
    ['Offerta in corso!', 'Offer on now!', '¡Oferta en curso!', '优惠进行中！', 'Angebot läuft!', 'Offre en cours !'],
    ['Offerta in corso', 'Offer on now', 'Oferta en curso', '优惠进行中', 'Angebot läuft', 'Offre en cours'],
    ['Sconto attivo sugli ordini', 'Discount on orders', 'Descuento en los pedidos', '订单享受折扣', 'Rabatt auf Bestellungen', 'Réduction sur les commandes'],
    ['TERMINA TRA', 'ENDS IN', 'TERMINA EN', '剩余时间', 'ENDET IN', 'SE TERMINE DANS'],
    ['I gusti di', "Today's", 'Los sabores de', '今日', 'Die Sorten', 'Les parfums'],
    ['oggi', 'flavours', 'hoy', '口味', 'von heute', 'du jour'],
    ['Caricamento gusti...', 'Loading flavours...', 'Cargando sabores...', '正在加载口味...', 'Sorten werden geladen...', 'Chargement des parfums...'],
    ['Accedi per', 'Sign in to', 'Entra para', '登录后', 'Anmelden, um', 'Connectez-vous pour'],
    ['ordinare', 'order', 'pedir', '下单', 'zu bestellen', 'commander'],
    ['Sono nuovo', "I'm new", 'Soy nuevo', '我是新顾客', 'Ich bin neu', 'Je suis nouveau'],
    ['Ho già un account', 'I have an account', 'Ya tengo cuenta', '我已有账户', 'Ich habe ein Konto', 'J’ai déjà un compte'],
    ['Benvenuto,', 'Welcome,', 'Bienvenido,', '欢迎，', 'Willkommen,', 'Bienvenue,'],
    ['registrati', 'sign up', 'regístrate', '请注册', 'registrieren', 'inscrivez-vous'],
    ['Crea il tuo account gratuito per ordinare online, saltare la fila e ricevere il tuo QR personale.', 'Create your free account to order online, skip the queue and get your personal QR code.', 'Crea tu cuenta gratuita para pedir online, saltarte la cola y recibir tu QR personal.', '创建免费账户，即可在线下单、免排队，并获得您的专属二维码。', 'Erstellen Sie Ihr kostenloses Konto, um online zu bestellen, ohne Anstehen abzuholen und Ihren persönlichen QR-Code zu erhalten.', 'Créez votre compte gratuit pour commander en ligne, éviter la queue et recevoir votre QR code personnel.'],
    ['Con la registrazione entri automaticamente nella', 'When you sign up you automatically join the', 'Al registrarte entras automáticamente en la', '注册后自动加入', 'Mit der Registrierung werden Sie automatisch Mitglied der', 'En vous inscrivant, vous rejoignez automatiquement la'],
    ['Carta Fedeltà GREED', 'GREED Loyalty Card', 'Tarjeta de fidelidad GREED', 'GREED 会员卡', 'GREED-Treuekarte', 'Carte de fidélité GREED'],
    [': punti ad ogni acquisto, regalo di compleanno e accesso anticipato a promozioni.', ': points on every purchase, a birthday gift and early access to offers.', ': puntos en cada compra, regalo de cumpleaños y acceso anticipado a las promociones.', '：每次消费积分、生日礼物，并可抢先参加优惠活动。', ': Punkte bei jedem Einkauf, ein Geburtstagsgeschenk und früher Zugang zu Angeboten.', ' : des points à chaque achat, un cadeau d’anniversaire et un accès anticipé aux offres.'],
    ['Nome', 'First name', 'Nombre', '名', 'Vorname', 'Prénom'],
    ['Cognome', 'Last name', 'Apellido', '姓', 'Nachname', 'Nom'],
    ['Cellulare', 'Mobile', 'Móvil', '手机', 'Handynummer', 'Portable'],
    ['Data di nascita', 'Date of birth', 'Fecha de nacimiento', '出生日期', 'Geburtsdatum', 'Date de naissance'],
    ['Email *', 'Email *', 'Email *', '电子邮箱 *', 'E-Mail *', 'E-mail *'],
    ['Email', 'Email', 'Email', '电子邮箱', 'E-Mail', 'E-mail'],
    ['Privacy Policy', 'Privacy Policy', 'Política de privacidad', '隐私政策', 'Datenschutzerklärung', 'Politique de confidentialité'],
    ['· Obbligatoria', '· Required', '· Obligatoria', '· 必选', '· Pflichtfeld', '· Obligatoire'],
    ["Accetto il trattamento dei dati ai sensi del GDPR per la gestione dell'account e degli ordini.", 'I agree to the processing of my data under the GDPR to manage my account and orders.', 'Acepto el tratamiento de mis datos según el RGPD para la gestión de la cuenta y de los pedidos.', '我同意根据 GDPR 处理我的数据，用于管理账户和订单。', 'Ich stimme der Verarbeitung meiner Daten gemäß DSGVO zur Verwaltung meines Kontos und meiner Bestellungen zu.', 'J’accepte le traitement de mes données conformément au RGPD pour la gestion de mon compte et de mes commandes.'],
    ["Acconsento all'iscrizione al programma fedeltà per punti e regalo di compleanno.", 'I agree to join the loyalty programme for points and a birthday gift.', 'Acepto inscribirme en el programa de fidelidad para puntos y regalo de cumpleaños.', '我同意加入会员积分及生日礼物计划。', 'Ich stimme der Teilnahme am Treueprogramm für Punkte und ein Geburtstagsgeschenk zu.', 'J’accepte de rejoindre le programme de fidélité pour les points et le cadeau d’anniversaire.'],
    ['Comunicazioni', 'Communications', 'Comunicaciones', '通知', 'Mitteilungen', 'Communications'],
    ['· Opzionale', '· Optional', '· Opcional', '· 可选', '· Optional', '· Facultatif'],
    ['Acconsento a ricevere offerte e novità via SMS/email. Revocabile in qualsiasi momento.', 'I agree to receive offers and news by SMS/email. I can withdraw at any time.', 'Acepto recibir ofertas y novedades por SMS/email. Revocable en cualquier momento.', '我同意通过短信/电子邮件接收优惠和新闻，可随时取消。', 'Ich möchte Angebote und Neuigkeiten per SMS/E-Mail erhalten. Jederzeit widerrufbar.', 'J’accepte de recevoir des offres et des nouveautés par SMS/e-mail. Révocable à tout moment.'],
    ['Crea account e ottieni il QR →', 'Create account and get your QR →', 'Crear cuenta y obtener el QR →', '创建账户并获取二维码 →', 'Konto erstellen und QR-Code erhalten →', 'Créer mon compte et obtenir le QR →'],
    ['Dati protetti e non ceduti a terzi.', 'Your data is protected and never shared with third parties.', 'Datos protegidos y no cedidos a terceros.', '数据受保护，绝不提供给第三方。', 'Ihre Daten sind geschützt und werden nicht an Dritte weitergegeben.', 'Vos données sont protégées et ne sont jamais cédées à des tiers.'],
    ['Privacy Policy completa', 'Full Privacy Policy', 'Política de privacidad completa', '完整隐私政策', 'Vollständige Datenschutzerklärung', 'Politique de confidentialité complète'],
    ['Bentornato,', 'Welcome back,', 'Bienvenido de nuevo,', '欢迎回来，', 'Willkommen zurück,', 'Bon retour,'],
    ['accedi', 'sign in', 'entra', '请登录', 'anmelden', 'connectez-vous'],
    ['Inserisci il tuo numero di telefono o email per accedere al tuo account e ordinare.', 'Enter your phone number or email to sign in and order.', 'Introduce tu número de teléfono o email para entrar en tu cuenta y pedir.', '输入手机号或电子邮箱登录账户并下单。', 'Geben Sie Ihre Telefonnummer oder E-Mail ein, um sich anzumelden und zu bestellen.', 'Saisissez votre numéro de téléphone ou votre e-mail pour vous connecter et commander.'],
    ['Cellulare o Email', 'Mobile or email', 'Móvil o email', '手机或电子邮箱', 'Handynummer oder E-Mail', 'Portable ou e-mail'],
    ['Accedi →', 'Sign in →', 'Entrar →', '登录 →', 'Anmelden →', 'Se connecter →'],
    ['Non sei ancora iscritto?', "Don't have an account yet?", '¿Aún no estás registrado?', '还没有账户？', 'Noch nicht registriert?', 'Pas encore inscrit ?'],
    ['Registrati gratis →', 'Sign up free →', 'Regístrate gratis →', '免费注册 →', 'Kostenlos registrieren →', 'S’inscrire gratuitement →'],
    ['Benvenuto', 'Welcome', 'Bienvenido', '欢迎', 'Willkommen', 'Bienvenue'],
    ['Il tuo QR personale è pronto. Usalo per i check-in in gelateria e accumula punti fedeltà.', 'Your personal QR code is ready. Show it in the shop to collect loyalty points.', 'Tu QR personal está listo. Úsalo en la heladería y acumula puntos de fidelidad.', '您的专属二维码已就绪。到店出示即可累积会员积分。', 'Ihr persönlicher QR-Code ist bereit. Zeigen Sie ihn in der Eisdiele vor und sammeln Sie Treuepunkte.', 'Votre QR code personnel est prêt. Montrez-le au glacier pour cumuler des points de fidélité.'],
    ['✉️ Scrivi', '✉️ Send', '✉️ Escribe', '✉️ 发送', '✉️ Schreiben Sie', '✉️ Écrivez'],
    ['su WhatsApp per ricevere', 'on WhatsApp to get', 'por WhatsApp para recibir', '到 WhatsApp，即可获得', 'auf WhatsApp und erhalten Sie', 'sur WhatsApp pour recevoir'],
    ['20 punti regalo', '20 bonus points', '20 puntos de regalo', '20 赠送积分', '20 Bonuspunkte', '20 points cadeaux'],
    ['Ordina la tua vaschetta →', 'Order your tub →', 'Pide tu tarrina →', '订购您的打包盒 →', 'Ihre Box bestellen →', 'Commander votre bac →'],
    ['Il tuo', 'Your', 'Tu', '您的', 'Ihre', 'Votre'],
    ['ordine', 'order', 'pedido', '订单', 'Bestellung', 'commande'],
    ['Scegli la', 'Choose your', 'Elige la', '选择', 'Wählen Sie Ihre', 'Choisissez votre'],
    ['vaschetta', 'tub', 'tarrina', '打包盒', 'Box', 'bac'],
    ['Dimensione e numero di gusti', 'Size and number of flavours', 'Tamaño y número de sabores', '尺寸与口味数量', 'Größe und Anzahl der Sorten', 'Taille et nombre de parfums'],
    ['Piccola', 'Small', 'Pequeña', '小号', 'Klein', 'Petit'],
    ['Più scelta', 'Most popular', 'La más elegida', '最受欢迎', 'Beliebteste', 'Le plus choisi'],
    ['Media', 'Medium', 'Mediana', '中号', 'Mittel', 'Moyen'],
    ['Grande', 'Large', 'Grande', '大号', 'Groß', 'Grand'],
    ['Scegli i', 'Choose your', 'Elige los', '选择', 'Wählen Sie Ihre', 'Choisissez vos'],
    ['Puoi sceglierne meno di quelli disponibili', 'You can choose fewer than allowed', 'Puedes elegir menos de los disponibles', '可以少选', 'Sie können weniger als erlaubt wählen', 'Vous pouvez en choisir moins que le maximum'],
    ['Seleziona prima una vaschetta', 'Choose a tub first', 'Elige primero una tarrina', '请先选择打包盒', 'Wählen Sie zuerst eine Box', 'Choisissez d’abord un bac'],
    ['Extra', 'Extras', 'Extras', '附加', 'Extras', 'Extras'],
    ['opzionali', 'optional', 'opcionales', '可选项', 'optional', 'en option'],
    ['Panna montata e tipo di contenitore', 'Whipped cream and container', 'Nata montada y tipo de envase', '鲜奶油与容器', 'Sahne und Behälter', 'Chantilly et contenant'],
    ['Vaschetta di panna', 'Tub of whipped cream', 'Tarrina de nata', '鲜奶油盒', 'Box mit Schlagsahne', 'Bac de chantilly'],
    ['✓ Aggiunta', '✓ Added', '✓ Añadida', '✓ 已添加', '✓ Hinzugefügt', '✓ Ajoutée'],
    ['Kit 9 miniconi', 'Kit of 9 mini cones', 'Kit de 9 minicucuruchos', '9个迷你甜筒套装', 'Set mit 9 Mini-Hörnchen', 'Kit de 9 mini-cornets'],
    ['✓ Aggiunto', '✓ Added', '✓ Añadido', '✓ 已添加', '✓ Hinzugefügt', '✓ Ajouté'],
    ['Vuoi un cono?', 'Would you like a cone?', '¿Quieres un cucurucho?', '需要甜筒吗？', 'Möchten Sie ein Hörnchen?', 'Vous voulez un cornet ?'],
    ['scegli il tipo ↓', 'choose the type ↓', 'elige el tipo ↓', '选择类型 ↓', 'Art wählen ↓', 'choisissez le type ↓'],
    ['✓ Selezionato', '✓ Selected', '✓ Seleccionado', '✓ 已选', '✓ Ausgewählt', '✓ Sélectionné'],
    ['Seleziona tipo e quantità:', 'Choose type and quantity:', 'Elige tipo y cantidad:', '选择类型和数量：', 'Art und Menge wählen:', 'Choisissez le type et la quantité :'],
    ['Cono cialda', 'Wafer cone', 'Cucurucho de barquillo', '威化甜筒', 'Waffelhörnchen', 'Cornet gaufrette'],
    ['€0,50 cad', '€0.50 each', '0,50 € c/u', '每个 €0.50', '0,50 € pro Stück', '0,50 € pièce'],
    ['Coppetta/cucchiaino', 'Cup/spoon', 'Tarrina/cucharilla', '杯子/小勺', 'Becher/Löffel', 'Pot/cuillère'],
    ['Coppetta', 'Cup', 'Tarrina', '杯子', 'Becher', 'Pot'],
    ['Note', 'Notes', 'Notas', '备注', 'Hinweise', 'Remarques'],
    ['Allergie, richieste particolari, orario di ritiro', 'Allergies, special requests, pick-up time', 'Alergias, peticiones especiales, hora de recogida', '过敏、特殊要求、取货时间', 'Allergien, besondere Wünsche, Abholzeit', 'Allergies, demandes particulières, heure de retrait'],
    ['🛒 Aggiungi al carrello', '🛒 Add to cart', '🛒 Añadir al carrito', '🛒 加入购物车', '🛒 In den Warenkorb', '🛒 Ajouter au panier'],
    ['carrello', 'cart', 'carrito', '购物车', 'Warenkorb', 'panier'],
    ['Il carrello è vuoto.', 'Your cart is empty.', 'El carrito está vacío.', '购物车是空的。', 'Ihr Warenkorb ist leer.', 'Votre panier est vide.'],
    ['Configura la tua vaschetta e aggiungila qui.', 'Build your tub and add it here.', 'Configura tu tarrina y añádela aquí.', '定制您的打包盒并加入这里。', 'Stellen Sie Ihre Box zusammen und fügen Sie sie hier hinzu.', 'Composez votre bac et ajoutez-le ici.'],
    ['+ Aggiungi un altro articolo', '+ Add another item', '+ Añadir otro artículo', '+ 再添加一件', '+ Weiteren Artikel hinzufügen', '+ Ajouter un autre article'],
    ["Come vuoi ricevere l'ordine?", 'How would you like to get your order?', '¿Cómo quieres recibir el pedido?', '您希望如何取货？', 'Wie möchten Sie Ihre Bestellung erhalten?', 'Comment voulez-vous recevoir votre commande ?'],
    ['Ritiro in negozio', 'Pick up in store', 'Recogida en tienda', '到店自取', 'Abholung im Geschäft', 'Retrait en boutique'],
    ['Gratis · Piazza Roma 16', 'Free · Piazza Roma 16', 'Gratis · Piazza Roma 16', '免费 · 罗马广场16号', 'Kostenlos · Piazza Roma 16', 'Gratuit · Piazza Roma 16'],
    ['Applica', 'Apply', 'Aplicar', '使用', 'Anwenden', 'Appliquer'],
    ['Subtotale gelato', 'Gelato subtotal', 'Subtotal helado', '冰淇淋小计', 'Zwischensumme Eis', 'Sous-total glace'],
    ['Totale', 'Total', 'Total', '合计', 'Gesamt', 'Total'],
    ['🔒 Paga con Carta', '🔒 Pay by card', '🔒 Pagar con tarjeta', '🔒 银行卡支付', '🔒 Mit Karte bezahlen', '🔒 Payer par carte'],
    ['oppure', 'or', 'o', '或', 'oder', 'ou'],
    ['💳 Paga con PayPal', '💳 Pay with PayPal', '💳 Pagar con PayPal', '💳 PayPal 支付', '💳 Mit PayPal bezahlen', '💳 Payer avec PayPal'],
    ['Paga con PayPal', 'Pay with PayPal', 'Pagar con PayPal', 'PayPal 支付', 'Mit PayPal bezahlen', 'Payer avec PayPal'],
    ['Pagamento sicuro · Ritiro: Piazza Roma 16, Frascati', 'Secure payment · Pick-up: Piazza Roma 16, Frascati', 'Pago seguro · Recogida: Piazza Roma 16, Frascati', '安全支付 · 取货：弗拉斯卡蒂罗马广场16号', 'Sichere Zahlung · Abholung: Piazza Roma 16, Frascati', 'Paiement sécurisé · Retrait : Piazza Roma 16, Frascati'],
    ['Gelateria Naturale · Frascati', 'Natural Gelateria · Frascati', 'Heladería natural · Frascati', '天然冰淇淋店 · 弗拉斯卡蒂', 'Natürliche Eisdiele · Frascati', 'Glacier naturel · Frascati'],
    ['Privacy', 'Privacy', 'Privacidad', '隐私', 'Datenschutz', 'Confidentialité'],
    ['© 2025 GREED Gelateria Naturale · P.IVA 16745501003 · Piazza Roma 16, Frascati (RM)', '© 2026 GREED Gelateria Naturale · VAT IT16745501003 · Piazza Roma 16, Frascati (Rome)', '© 2026 GREED Gelateria Naturale · IVA IT16745501003 · Piazza Roma 16, Frascati (Roma)', '© 2026 GREED Gelateria Naturale · 增值税号 IT16745501003 · 弗拉斯卡蒂罗马广场16号', '© 2026 GREED Gelateria Naturale · USt-IdNr. IT16745501003 · Piazza Roma 16, Frascati (Rom)', '© 2026 GREED Gelateria Naturale · TVA IT16745501003 · Piazza Roma 16, Frascati (Rome)'],
    ['Pagamenti sicuri con Stripe 🔒', 'Secure payments with Stripe 🔒', 'Pagos seguros con Stripe 🔒', 'Stripe 安全支付 🔒', 'Sichere Zahlungen mit Stripe 🔒', 'Paiements sécurisés avec Stripe 🔒'],
    ['Es: allergia alle noci, gusti separati, arrivo alle 16:30...', 'E.g. nut allergy, flavours kept separate, arriving at 4:30 pm...', 'Ej.: alergia a los frutos secos, sabores separados, llego a las 16:30...', '例如：坚果过敏、口味分开装、16:30到店...', 'z. B. Nussallergie, Sorten getrennt, Ankunft um 16:30 Uhr...', 'Ex. : allergie aux noix, parfums séparés, arrivée à 16h30...'],
    ['Hai un codice sconto?', 'Got a discount code?', '¿Tienes un código de descuento?', '有优惠码吗？', 'Haben Sie einen Rabattcode?', 'Vous avez un code promo ?'],
    ['Codice sconto', 'Discount code', 'Código de descuento', '优惠码', 'Rabattcode', 'Code promo'],
    ['— Seleziona gusto —', '— Choose a flavour —', '— Elige un sabor —', '— 选择口味 —', '— Sorte wählen —', '— Choisir un parfum —'],
    ['Gusti:', 'Flavours:', 'Sabores:', '口味：', 'Sorten:', 'Parfums :'],
    ['gusti disponibili', 'flavours available', 'sabores disponibles', '种口味可选', 'Sorten verfügbar', 'parfums disponibles'],
    ['Scegli fino a', 'Choose up to', 'Elige hasta', '最多可选', 'Wählen Sie bis zu', 'Choisissez jusqu’à'],
    ['Puoi aggiungere ancora', 'You can add', 'Puedes añadir', '还可以再加', 'Sie können noch', 'Vous pouvez encore ajouter'],
    ['gusto/i (o procedi così)', 'more flavour(s) (or carry on as is)', 'sabor(es) más (o continúa así)', '种口味（或直接继续）', 'Sorte(n) hinzufügen (oder so fortfahren)', 'parfum(s) (ou continuer ainsi)'],
    ['Gusti selezionati!', 'Flavours selected!', '¡Sabores seleccionados!', '口味已选好！', 'Sorten ausgewählt!', 'Parfums sélectionnés !'],
    ['Non disponibile', 'Not available', 'No disponible', '暂不可用', 'Nicht verfügbar', 'Indisponible'],
    ['Preparazione ordine...', 'Preparing your order...', 'Preparando el pedido...', '正在准备订单...', 'Bestellung wird vorbereitet...', 'Préparation de la commande...'],
    ['🔒 Chiusi oggi', '🔒 Closed today', '🔒 Cerrado hoy', '🔒 今日休息', '🔒 Heute geschlossen', '🔒 Fermé aujourd’hui'],
    ['Gusto di stagione', 'Seasonal flavour', 'Sabor de temporada', '季节口味', 'Saisonsorte', 'Parfum de saison'],
    ['Offerta', 'Offer', 'Oferta', '优惠', 'Angebot', 'Offre'],
    ['Sei stato invitato', "You've been invited", 'Te han invitado', '您受到了邀请', 'Sie wurden eingeladen', 'Vous avez été invité'],
    ['applicato automaticamente', 'applied automatically', 'aplicado automáticamente', '自动生效', 'automatisch angewendet', 'appliqué automatiquement'],
    ['— sconto', '— discount', '— descuento', '— 折扣', '— Rabatt', '— réduction'],
    ['sulle vaschette', 'on tubs', 'en las tarrinas', '（限打包盒）', 'auf die Boxen', 'sur les bacs'],
    ['Compila tutti i campi obbligatori.', 'Please fill in all required fields.', 'Rellena todos los campos obligatorios.', '请填写所有必填项。', 'Bitte füllen Sie alle Pflichtfelder aus.', 'Veuillez remplir tous les champs obligatoires.'],
    ['Inserisci cellulare o email.', 'Enter your mobile or email.', 'Introduce tu móvil o email.', '请输入手机或电子邮箱。', 'Handynummer oder E-Mail eingeben.', 'Saisissez votre portable ou votre e-mail.'],
    ['Inserisci un indirizzo email valido.', 'Enter a valid email address.', 'Introduce un email válido.', '请输入有效的电子邮箱。', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', 'Saisissez une adresse e-mail valide.'],
    ['Inserisci un codice.', 'Enter a code.', 'Introduce un código.', '请输入优惠码。', 'Bitte geben Sie einen Code ein.', 'Saisissez un code.'],
    ['Errore di rete. Riprova.', 'Network error. Please try again.', 'Error de red. Inténtalo de nuevo.', '网络错误，请重试。', 'Netzwerkfehler. Bitte erneut versuchen.', 'Erreur réseau. Veuillez réessayer.'],
    ['Errore di rete. Riprova tra qualche secondo.', 'Network error. Try again in a few seconds.', 'Error de red. Vuelve a intentarlo en unos segundos.', '网络错误，请稍后重试。', 'Netzwerkfehler. Bitte in ein paar Sekunden erneut versuchen.', 'Erreur réseau. Réessayez dans quelques secondes.'],
    ['Errore nel verificare il codice, riprova.', 'Could not check the code, please try again.', 'Error al comprobar el código, inténtalo de nuevo.', '优惠码验证失败，请重试。', 'Der Code konnte nicht geprüft werden, bitte erneut versuchen.', 'Impossible de vérifier le code, veuillez réessayer.'],
    ['Effettua il login per procedere al pagamento.', 'Please sign in to pay.', 'Inicia sesión para pagar.', '请先登录再付款。', 'Bitte melden Sie sich an, um zu bezahlen.', 'Connectez-vous pour procéder au paiement.'],
    ['Pagamento annullato. Puoi riprovare quando vuoi.', 'Payment cancelled. You can try again whenever you like.', 'Pago cancelado. Puedes volver a intentarlo cuando quieras.', '付款已取消，可随时重试。', 'Zahlung abgebrochen. Sie können es jederzeit erneut versuchen.', 'Paiement annulé. Vous pouvez réessayer quand vous voulez.'],
    ['Errore PayPal', 'PayPal error', 'Error de PayPal', 'PayPal 错误', 'PayPal-Fehler', 'Erreur PayPal'],
    ['Errore pagamento', 'Payment error', 'Error en el pago', '支付错误', 'Zahlungsfehler', 'Erreur de paiement'],
    ['⚠️ Le vaschette scontate sono esaurite per questa promozione!', '⚠️ The discounted tubs for this offer are sold out!', '⚠️ ¡Las tarrinas con descuento de esta promoción se han agotado!', '⚠️ 本次优惠的折扣打包盒已售完！', '⚠️ Die rabattierten Boxen für dieses Angebot sind ausverkauft!', '⚠️ Les bacs à prix réduit de cette offre sont épuisés !'],
    ['Pagamento ricevuto.', 'Payment received.', 'Pago recibido.', '已收到付款。', 'Zahlung erhalten.', 'Paiement reçu.'],
    ['Pagamento completato!', 'Payment complete!', '¡Pago completado!', '付款成功！', 'Zahlung abgeschlossen!', 'Paiement effectué !'],
    ['Pagamento PayPal completato!', 'PayPal payment complete!', '¡Pago con PayPal completado!', 'PayPal 付款成功！', 'PayPal-Zahlung abgeschlossen!', 'Paiement PayPal effectué !'],
    ['Ordine:', 'Order:', 'Pedido:', '订单：', 'Bestellung:', 'Commande :'],
    ['Riceverai il QR su WhatsApp per il ritiro.', "You'll get your pick-up QR code on WhatsApp.", 'Recibirás el QR para la recogida por WhatsApp.', '取货二维码将通过 WhatsApp 发送给您。', 'Sie erhalten den QR-Code zur Abholung auf WhatsApp.', 'Vous recevrez le QR code de retrait sur WhatsApp.'],
    ['Contatta GREED se non ricevi il QR entro 2 minuti.', "Contact GREED if you don't get the QR code within 2 minutes.", 'Contacta con GREED si no recibes el QR en 2 minutos.', '如2分钟内未收到二维码，请联系 GREED。', 'Kontaktieren Sie GREED, wenn der QR-Code nicht innerhalb von 2 Minuten ankommt.', 'Contactez GREED si vous ne recevez pas le QR code dans les 2 minutes.'],
    ['Riprova o contatta GREED.', 'Try again or contact GREED.', 'Inténtalo de nuevo o contacta con GREED.', '请重试或联系 GREED。', 'Versuchen Sie es erneut oder kontaktieren Sie GREED.', 'Réessayez ou contactez GREED.'],
    ['Riprova o usa la carta.', 'Try again or pay by card.', 'Inténtalo de nuevo o paga con tarjeta.', '请重试或使用银行卡。', 'Versuchen Sie es erneut oder zahlen Sie mit Karte.', 'Réessayez ou payez par carte.'],
    // allergeni
    ['Latte', 'Milk', 'Leche', '牛奶', 'Milch', 'Lait'], ['Uova', 'Eggs', 'Huevo', '鸡蛋', 'Eier', 'Œufs'], ['Frutta a guscio', 'Nuts', 'Frutos de cáscara', '坚果', 'Schalenfrüchte', 'Fruits à coque'],
    ['Arachidi', 'Peanuts', 'Cacahuetes', '花生', 'Erdnüsse', 'Arachides'], ['Soia', 'Soy', 'Soja', '大豆', 'Soja', 'Soja'], ['Sesamo', 'Sesame', 'Sésamo', '芝麻', 'Sesam', 'Sésame'],
    ['Glutine', 'Gluten', 'Gluten', '麸质', 'Gluten', 'Gluten'], ['Sedano', 'Celery', 'Apio', '芹菜', 'Sellerie', 'Céleri'], ['Senape', 'Mustard', 'Mostaza', '芥末', 'Senf', 'Moutarde'],
    ['Lupini', 'Lupin', 'Altramuces', '羽扇豆', 'Lupinen', 'Lupin'], ['Pesce', 'Fish', 'Pescado', '鱼', 'Fisch', 'Poisson'], ['Crostacei', 'Crustaceans', 'Crustáceos', '甲壳类', 'Krebstiere', 'Crustacés'],
    ['Molluschi', 'Molluscs', 'Moluscos', '软体动物', 'Weichtiere', 'Mollusques'], ['Solfiti', 'Sulphites', 'Sulfitos', '亚硫酸盐', 'Sulfite', 'Sulfites'], ['Anidride solforosa', 'Sulphites', 'Sulfitos', '亚硫酸盐', 'Sulfite', 'Sulfites'],
    ['Vegano', 'Vegan', 'Vegano', '纯素', 'Vegan', 'Vegan'], ['Vegan', 'Vegan', 'Vegano', '纯素', 'Vegan', 'Vegan']
  ];

  /* ── Frasi con numeri o nomi dentro ── */
  var R = [
    [/^Ciao (.*)! Configura la tua vaschetta e aggiungila al carrello\.$/, ['Hi $1! Build your tub and add it to the cart.', '¡Hola $1! Configura tu tarrina y añádela al carrito.', '$1，您好！请定制您的打包盒并加入购物车。', 'Hallo $1! Stellen Sie Ihre Box zusammen und legen Sie sie in den Warenkorb.', 'Bonjour $1 ! Composez votre bac et ajoutez-le au panier.']],
    [/^Vaschetta (Piccola|Media|Grande)$/, ['$1 tub', 'Tarrina $1', '$1打包盒', 'Box $1', 'Bac $1']],
    [/^fino a (\d+) gusti$/, ['up to $1 flavours', 'hasta $1 sabores', '最多$1种口味', 'bis zu $1 Sorten', 'jusqu’à $1 parfums']],
    [/^(\d+)x Cono cialda$/, ['$1x wafer cone', '$1x cucurucho de barquillo', '$1个威化甜筒', '$1x Waffelhörnchen', '$1x cornet gaufrette']],
    [/^(\d+)x Coppetta$/, ['$1x cup', '$1x tarrina', '$1个杯子', '$1x Becher', '$1x pot']],
    [/^Totale contenitori: €(.+)$/, ['Containers total: €$1', 'Total envases: $1 €', '容器合计：€$1', 'Behälter gesamt: $1 €', 'Total contenants : $1 €']],
    [/^Panna montata \+€(.+)$/, ['Whipped cream +€$1', 'Nata montada +$1 €', '鲜奶油 +€$1', 'Schlagsahne +$1 €', 'Chantilly +$1 €']],
    [/^Vaschetta panna: \+€(.+)$/, ['Whipped cream tub: +€$1', 'Tarrina de nata: +$1 €', '鲜奶油盒：+€$1', 'Box mit Schlagsahne: +$1 €', 'Bac de chantilly : +$1 €']],
    [/^💚 Risparmi €(.+) grazie alla promozione attiva!$/, ['💚 You save €$1 thanks to the current offer!', '💚 ¡Ahorras $1 € gracias a la promoción!', '💚 当前优惠为您节省 €$1！', '💚 Sie sparen $1 € dank des aktuellen Angebots!', '💚 Vous économisez $1 € grâce à l’offre en cours !']],
    [/^Oggi siamo chiusi: gli ordini online riaprono (.+)\.$/, ['We are closed today: online orders reopen on $1.', 'Hoy estamos cerrados: los pedidos online vuelven el $1.', '今日休息：在线订单将于$1恢复。', 'Heute geschlossen: Online-Bestellungen wieder ab $1.', 'Fermé aujourd’hui : les commandes en ligne reprennent $1.']],
    [/^Sconto (\d+)% attivo$/, ['$1% discount active', 'Descuento del $1% activo', '$1% 折扣进行中', '$1 % Rabatt aktiv', 'Réduction de $1 % active']],
    [/^· (.*) — lo sconto sarà applicato automaticamente nel carrello!$/, ['· $1 — the discount is applied automatically in the cart!', '· $1 — ¡el descuento se aplica automáticamente en el carrito!', '· $1 — 折扣将在购物车中自动生效！', '· $1 — der Rabatt wird im Warenkorb automatisch abgezogen!', '· $1 — la réduction est appliquée automatiquement dans le panier !']],
    [/^⚡ ORA FURBA: -20% su tutto l'ordine, applicato al pagamento · ancora (\d+) min \(fino alle (\d+):00\)$/, ['⚡ HAPPY HOUR: 20% off your whole order, applied at checkout · $1 min left (until $2:00)', '⚡ HORA FELIZ: -20% en todo el pedido, aplicado al pagar · quedan $1 min (hasta las $2:00)', '⚡ 优惠时段：全单8折，付款时自动生效 · 剩余$1分钟（至$2:00）', '⚡ HAPPY HOUR: 20 % Rabatt auf die ganze Bestellung, an der Kasse abgezogen · noch $1 Min. (bis $2:00 Uhr)', '⚡ HAPPY HOUR : -20 % sur toute la commande, appliqué au paiement · encore $1 min (jusqu’à $2h00)']]
  ];

  /* ── Bandierine in alto ── */
  var BAND = {
    it: '<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce2b37"/></svg>',
    en: '<svg viewBox="0 0 60 30"><clipPath id="gfuk"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path d="M0,0v30h60v-30z" fill="#012169"/><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" clip-path="url(#gfuk)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>',
    es: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#AA151B"/><rect y=".5" width="3" height="1" fill="#F1BF00"/></svg>',
    zh: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#DE2910"/><polygon fill="#FFDE00" points="5,2 6.2,5.6 9.9,5.6 6.9,7.8 8,11.4 5,9.2 2,11.4 3.1,7.8 0.1,5.6 3.8,5.6"/><circle cx="10.5" cy="2.5" r=".9" fill="#FFDE00"/><circle cx="12.5" cy="4.5" r=".9" fill="#FFDE00"/><circle cx="12.5" cy="7.5" r=".9" fill="#FFDE00"/><circle cx="10.5" cy="9.5" r=".9" fill="#FFDE00"/></svg>',
    de: '<svg viewBox="0 0 5 3"><rect width="5" height="1" fill="#000"/><rect y="1" width="5" height="1" fill="#DD0000"/><rect y="2" width="5" height="1" fill="#FFCE00"/></svg>',
    fr: '<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>'
  };
  function bandierine() {
    var nav = document.getElementById('nav'); if (!nav || nav.querySelector('.greed-flags')) return;
    var st = document.createElement('style');
    st.textContent = '.greed-flags{display:flex;align-items:center;gap:7px;flex-shrink:0}.greed-flags a{display:block;width:20px;height:14px;border-radius:2px;overflow:hidden;opacity:.55;box-shadow:0 0 0 1px rgba(245,240,232,.25);transition:opacity .2s}.greed-flags a:hover{opacity:1}.greed-flags a.on{opacity:1;box-shadow:0 0 0 1.5px #F7CF45}.greed-flags svg{display:block;width:100%;height:100%}@media(max-width:640px){.greed-flags{gap:5px;margin-left:auto}.greed-flags a{width:17px;height:12px}}';
    document.head.appendChild(st);
    var box = document.createElement('div'); box.className = 'greed-flags';
    var nomi = { it: 'Italiano', en: 'English', es: 'Español', zh: '中文', de: 'Deutsch', fr: 'Français' };
    LINGUE.forEach(function (l) {
      var u = new URL(location.href); if (l === 'it') u.searchParams.set('lang', 'it'); else u.searchParams.set('lang', l);
      var a = document.createElement('a'); a.href = u.toString(); a.title = nomi[l]; a.setAttribute('aria-label', nomi[l]); a.setAttribute('hreflang', l);
      if (l === L) a.className = 'on';
      a.innerHTML = BAND[l]; box.appendChild(a);
    });
    var ul = nav.querySelector('.nav-links');
    if (ul && ul.nextSibling) nav.insertBefore(box, ul.nextSibling); else nav.appendChild(box);
    // collegamenti del menu verso le pagine del sito nella stessa lingua
    var S = SITO[L], mappa = {};
    mappa[SITO.it.home] = S.home; mappa[SITO.it.fil] = S.fil; mappa[SITO.it.sto] = S.sto; mappa[SITO.it.dove] = S.dove;
    nav.querySelectorAll('a[href]').forEach(function (a) { if (mappa[a.href]) a.href = mappa[a.href]; });
  }
  function avvia(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  avvia(bandierine);
  if (L === 'it') return;

  /* ── Traduzione ── */
  document.documentElement.lang = { en: 'en', es: 'es', zh: 'zh-CN', de: 'de', fr: 'fr' }[L];
  var meta = document.createElement('meta'); meta.name = 'google'; meta.content = 'notranslate'; document.head.appendChild(meta);
  document.title = ['Flavours — GREED Gelateria, Frascati', 'Sabores — Heladería GREED, Frascati', '口味 — GREED 冰淇淋店 · 弗拉斯卡蒂', 'Sorten — GREED Eisdiele, Frascati', 'Parfums — Glacier GREED, Frascati'][I];
  var norm = function (t) { return t.replace(/\s+/g, ' ').trim(); };
  var DIZ = {}; D.forEach(function (r) { DIZ[norm(r[0]).toLowerCase()] = r[I + 1]; });
  var GUSTI = {};
  var EMOJI = /^((?:\p{Extended_Pictographic}|️|‍|[☀-➿])+\s*)(.+)$/u;
  function nomeGusto(t) { var g = GUSTI[norm(t).toLowerCase()]; return g || null; }
  function tr(t) {
    var n = norm(t); if (!n || !/\p{L}/u.test(n)) return null;
    var k = n.toLowerCase();
    if (DIZ[k] !== undefined) return DIZ[k];
    var g = nomeGusto(n); if (g) return g;
    var m = n.match(EMOJI);
    if (m) { var r2 = DIZ[m[2].toLowerCase()] || nomeGusto(m[2]); if (r2) return m[1] + r2; }
    if (n.indexOf(', ') > 0) { var parti = n.split(', '), tutte = parti.map(function (x) { return nomeGusto(x); }); if (tutte.every(Boolean)) return tutte.join(L === 'zh' ? '、' : ', '); }
    for (var i = 0; i < R.length; i++) { if (R[i][0].test(n)) return n.replace(R[i][0], R[i][1][I]); }
    return null;
  }
  var FATTI = new WeakMap();
  function testo(node) {
    var v = node.nodeValue; if (FATTI.get(node) === v) return;
    var t = tr(v);
    if (t !== null && t !== norm(v)) { var a = v.match(/^\s*/)[0], b = v.match(/\s*$/)[0]; node.nodeValue = a + t + b; }
    FATTI.set(node, node.nodeValue);
  }
  function attr(el) {
    ['placeholder', 'title', 'aria-label'].forEach(function (x) { var v = el.getAttribute && el.getAttribute(x); if (v) { var t = tr(v); if (t !== null && t !== v) el.setAttribute(x, t); } });
  }
  function salta(el) { return !el || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(el.tagName) || el.closest('.greed-flags,[data-no-tr]'); }
  function giro(root) {
    if (root.nodeType === 3) { if (!salta(root.parentElement)) testo(root); return; }
    if (root.nodeType !== 1 || salta(root)) return;
    attr(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) { if (!salta(n.parentElement)) testo(n); } else if (!salta(n)) attr(n); }
  }
  var oss = new MutationObserver(function (lista) {
    lista.forEach(function (m) {
      if (m.type === 'characterData') { if (!salta(m.target.parentElement)) testo(m.target); }
      else if (m.type === 'attributes') { attr(m.target); }
      else m.addedNodes.forEach(giro);
    });
  });
  avvia(function () {
    giro(document.body);
    oss.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title'] });
  });
  // messaggi a comparsa
  var A = window.alert.bind(window), C = window.confirm.bind(window);
  function trMsg(s) { return String(s).split('\n').map(function (r) { if (!r.trim()) return r; var t = tr(r); if (t !== null) return t; var p = r.split(/(?<=[.!?])\s+/); return p.map(function (x) { var y = tr(x); return y !== null ? y : x; }).join(' '); }).join('\n'); }
  window.alert = function (s) { return A(trMsg(s)); };
  window.confirm = function (s) { return C(trMsg(s)); };

  /* ── Nomi dei gusti tradotti (preparati dal server in config/gusti_tr) ── */
  var tentativi = 0;
  function caricaNomi() {
    if (!window._db || !window._fbGetDoc) { if (++tentativi < 60) setTimeout(caricaNomi, 300); return; }
    window._fbGetDoc(window._fbDoc(window._db, 'config', 'gusti_tr')).then(function (s) {
      var v = (s.exists() && s.data().voci) || {};
      Object.keys(v).forEach(function (it) { if (v[it] && v[it][L]) GUSTI[norm(it).toLowerCase()] = v[it][L]; });
      FATTI = new WeakMap(); giro(document.body);
    }).catch(function () {});
  }
  caricaNomi();
})();
