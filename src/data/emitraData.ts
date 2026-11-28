export interface EmitraService {
  id: string;
  category: 'certificate' | 'idcard' | 'banking' | 'bills' | 'schemes' | 'land' | 'jobs';
  categoryHindi: string;
  name: string;
  nameHindi: string;
  description: string;
  govtFee: string;
  kioskFee: string;
  deliveryDays: string;
  portalName: string;
  portalUrl: string;
  requiredDocuments: string[];
  processSteps: string[];
  tips: string;
}

export const EMITRA_CATEGORIES = [
  { id: 'all', name: 'सभी सेवाएं (All)', icon: '🏛️' },
  { id: 'certificate', name: 'प्रमाण पत्र (Certificates)', icon: '📜' },
  { id: 'idcard', name: 'पहचान व कार्ड (ID Cards)', icon: '🪪' },
  { id: 'banking', name: 'बैंकिंग व कार्ड्स (Banking/ATM)', icon: '💳' },
  { id: 'bills', name: 'बिल भुगतान (Bill Pay)', icon: '⚡' },
  { id: 'schemes', name: 'सरकारी योजनाएं व पेंशन', icon: '🎁' },
  { id: 'land', name: 'जमीन व राजस्व (Land/Revenue)', icon: '🌾' },
  { id: 'jobs', name: 'भर्ती व फॉर्म (Jobs/Forms)', icon: '💼' }
];

export const EMITRA_SERVICES: EmitraService[] = [
  // 1. प्रमाण पत्र
  {
    id: 'caste-cert',
    category: 'certificate',
    categoryHindi: 'प्रमाण पत्र',
    name: 'Caste Certificate (जाति प्रमाण पत्र)',
    nameHindi: 'जाति प्रमाण पत्र (SC / ST / OBC / MBC / EWS)',
    description: 'आरक्षण, छात्रवृत्ति व सरकारी नौकरियों के लिए आवश्यक जाति प्रमाण पत्र जारी करवाना।',
    govtFee: '₹40 - ₹50',
    kioskFee: '₹20 (स्कैनिंग व ऑनलाइन अपलोड)',
    deliveryDays: '7 से 15 कार्य दिवस',
    portalName: 'ई-मित्र राजस्थान / SSO',
    portalUrl: 'https://emitra.rajasthan.gov.in',
    requiredDocuments: [
      'जन आधार कार्ड (Jan Aadhaar Card)',
      'राशन कार्ड (Ration Card)',
      'स्व-हस्ताक्षरित आवेदन पत्र (राजपत्रित अधिकारी / पटवारी रिपोर्ट सहित)',
      'पिता या स्वयं का 1993/1984 से पहले का भूमि रिकॉर्ड/जमाबंदी/स्कूल टीसी',
      'आधार कार्ड व पासपोर्ट साइज फोटो',
      'आय घोषणा पत्र (OBC/EWS हेतु - Form I या K)'
    ],
    processSteps: [
      '1. ई-मित्र या SSO पोर्टल (sso.rajasthan.gov.in) पर लॉगिन करें।',
      '2. eMitra सर्विस में "Application for Caste Certificate" चुनें।',
      '3. जन आधार आईडी दर्ज करके प्रार्थी का चयन करें।',
      '4. फॉर्म में पटवारी व 2 उत्तरदायी व्यक्तियों के हस्ताक्षर युक्त पीडीएफ अपलोड करें।',
      '5. टोकन फीस का भुगतान करें और रसीद प्रार्थी को दें।',
      '6. तहसीलदार अनुमोदन के बाद डिजिटली हस्ताक्षरित प्रमाण पत्र प्रिंट करें।'
    ],
    tips: 'OBC क्रीमीलेयर/नॉन-क्रीमीलेयर के लिए 3 वर्ष तक वैध शपथ पत्र का उपयोग किया जा सकता है।'
  },
  {
    id: 'bonafide-cert',
    category: 'certificate',
    categoryHindi: 'प्रमाण पत्र',
    name: 'Bonafide / Domicile Certificate (मूल निवास)',
    nameHindi: 'मूल निवास प्रमाण पत्र (Bonafide Domicile)',
    description: 'राज्य में स्थायी 10+ वर्ष के निवास का डिजिटल प्रमाणित सरकारी दस्तावेज।',
    govtFee: '₹40 - ₹50',
    kioskFee: '₹20',
    deliveryDays: '7 से 10 कार्य दिवस',
    portalName: 'ई-मित्र राजस्थान / SSO',
    portalUrl: 'https://emitra.rajasthan.gov.in',
    requiredDocuments: [
      'जन आधार कार्ड व आधार कार्ड',
      'राशन कार्ड व पासपोर्ट साइज फोटो',
      '10 वर्ष पुराना निवास प्रमाण (मकान रजिस्ट्री, पुराना बिजली बिल, 10 वर्ष पूर्व की स्कूल मार्कशीट)',
      'पिता का मूल निवास या वोटर लिस्ट रिकॉर्ड',
      '2 उत्तरदायी अधिकारियों (संसद सदस्य/विधायक/राजपत्रित अधिकारी) के हस्ताक्षर'
    ],
    processSteps: [
      '1. ई-मित्र पर "Application for Bonafide Certificate" खोलें।',
      '2. जन आधार से डेटा फेच करें।',
      '3. संलग्न दस्तावेज 100-200 KB PDF में अपलोड करें।',
      '4. ऑनलाइन टोकन कटवाएं। एसडीएम/तहसीलदार डिजिटल साइन के बाद डाउनलोड करें।'
    ],
    tips: 'विवाहित महिलाओं के लिए पिता के नाम का 10 वर्ष पुराना निवास या पति का रिकॉर्ड अनिवार्य होता है।'
  },
  {
    id: 'income-cert',
    category: 'certificate',
    categoryHindi: 'प्रमाण पत्र',
    name: 'Income Certificate (आय प्रमाण पत्र)',
    nameHindi: 'आय प्रमाण पत्र (1 पेज / 4 पेज प्रारूप I & K)',
    description: 'छात्रवृत्ति, कॉलेज प्रवेश, सरकारी रियायत व योजनाओं हेतु परिवार की वार्षिक आय का प्रमाण।',
    govtFee: '₹0 (नोटरी/अटेस्टेशन चार्ज अलग)',
    kioskFee: '₹20 (फॉर्म प्रिंट व ऑनलाइन सत्यापन)',
    deliveryDays: 'तत्काल / 3 दिन',
    portalName: 'राज राजस्व विभाग / नोटरी',
    portalUrl: 'https://rajasthan.gov.in',
    requiredDocuments: [
      'आय प्रमाण पत्र फॉर्म (1 पेज या 4 पेज)',
      'जन आधार कार्ड व राशन कार्ड',
      'वेतनभोगी हेतु Form 16 / सैलरी स्लिप या IT Return',
      'कृषक हेतु पटवारी आय रिपोर्ट या जमाबंदी',
      '2 राजपत्रित अधिकारियों के सत्यापन व नोटरी टिकट'
    ],
    processSteps: [
      '1. फॉर्म I या K पर सही आय और परिवार के सदस्यों का विवरण भरें।',
      '2. 2 गवाहों के हस्ताक्षर व नोटरी वकील से अटेस्ट करवाएं।',
      '3. जन आधार पोर्टल पर e-KYC व आय अपडेट सेक्शन में अपलोड करें।'
    ],
    tips: 'स्कॉलरशिप के लिए आय प्रमाण पत्र 6 महीने से पुराना नहीं होना चाहिए।'
  },
  {
    id: 'birth-death-marriage',
    category: 'certificate',
    categoryHindi: 'प्रमाण पत्र',
    name: 'Birth / Death / Marriage Certificate (पहचान पोर्टल)',
    nameHindi: 'जन्म / मृत्यु / विवाह प्रमाण पत्र (Pehchan Portal)',
    description: 'जन्म, मृत्यु अथवा विवाह का कानूनी ऑनलाइन पंजीकरण और डिजिटल क्यूआर सर्टिफिकेट।',
    govtFee: '₹0 (समय पर) / ₹5-10 विलंब शुल्क',
    kioskFee: '₹20 - ₹30',
    deliveryDays: '3 से 7 दिन',
    portalName: 'पहचान पोर्टल राजस्थान (Pehchan)',
    portalUrl: 'https://pehchan.raj.nic.in',
    requiredDocuments: [
      'जन्म हेतु: अस्पताल डिस्चार्ज कार्ड/रसीद, माता-पिता का आधार व जन आधार',
      'मृत्यु हेतु: अस्पताल रिपोर्ट/शमशान रसीद, मृतक व उत्तराधिकारी का आधार',
      'विवाह हेतु: वर-वधू का आधार, उम्र प्रमाण (10वीं मार्कशीट), शादी कार्ड, संयुक्त फोटो, 2 गवाहों का आधार'
    ],
    processSteps: [
      '1. Pehchan.raj.nic.in खोलें और आवेदन पत्र भरें।',
      '2. रेफरेंस नंबर प्राप्त करें और संबंधित ग्राम पंचायत/नगर पालिका में प्रस्तुत करें।',
      '3. रजिस्ट्रार अप्रूवल के बाद ऑनलाइन डिजिटल सर्टिफिकेट डाउनलोड करें।'
    ],
    tips: 'जन्म/मृत्यु की सूचना 21 दिन के भीतर देने पर कोई शुल्क नहीं लगता।'
  },
  {
    id: 'ews-cert',
    category: 'certificate',
    categoryHindi: 'प्रमाण पत्र',
    name: 'EWS Certificate (आर्थिक रूप से कमजोर वर्ग)',
    nameHindi: 'EWS प्रमाण पत्र (सामान्य वर्ग आरक्षण 10%)',
    description: 'सामान्य वर्ग के आर्थिक रूप से कमजोर परिवारों के लिए 10% आरक्षण हेतु।',
    govtFee: '₹40',
    kioskFee: '₹20',
    deliveryDays: '7 से 15 दिन',
    portalName: 'ई-मित्र / SSO राजस्थान',
    portalUrl: 'https://sso.rajasthan.gov.in',
    requiredDocuments: [
      'पारिवारिक कुल वार्षिक आय ₹8 लाख से कम का प्रमाण',
      'कृषि भूमि 5 एकड़ से कम का राजस्व रिकॉर्ड',
      '1000 वर्ग फीट से कम का आवासीय फ्लैट/मकान दस्तावेज',
      'जन आधार, आधार, पैन कार्ड व राशन कार्ड'
    ],
    processSteps: [
      '1. EWS आवेदन पत्र भरें व पटवारी रिपोर्ट करवाएं।',
      '2. ई-मित्र पर EWS सर्विस में स्कैन कॉपी अपलोड करें।'
    ],
    tips: 'EWS सर्टिफिकेट अब 3 वर्ष तक शपथ पत्र के आधार पर मान्य रहता है।'
  },
  {
    id: 'police-char-cert',
    category: 'certificate',
    categoryHindi: 'प्रमाण पत्र',
    name: 'Police Character Verification (चरित्र प्रमाण पत्र)',
    nameHindi: 'पुलिस चरित्र प्रमाण पत्र (Police Verification)',
    description: 'सरकारी व प्राइवेट नौकरी, पासपोर्ट, सुरक्षा गार्ड व सीएसपी हेतु पुलिस सत्यापन।',
    govtFee: '₹250 - ₹500',
    kioskFee: '₹30',
    deliveryDays: '7 से 15 दिन',
    portalName: 'RajCop Citizen Portal / Police Dept',
    portalUrl: 'https://police.rajasthan.gov.in',
    requiredDocuments: [
      'आधार कार्ड व जन आधार',
      'पासपोर्ट साइज फोटो',
      'निवास प्रमाण (बिजली बिल या वोटर आईडी)',
      'थाना क्षेत्र का विवरण'
    ],
    processSteps: [
      '1. ई-मित्र पर "Police Verification" टोकन काटें।',
      '2. संबंधित थाना पुलिस जांच व गवाह बयान दर्ज करेगी।',
      '3. SP कार्यालय से ऑनलाइन चरित्र प्रमाण पत्र जारी होकर प्रिंट उपलब्ध होगा।'
    ],
    tips: 'प्रमाण पत्र की वैधता 6 माह की होती है।'
  },

  // 2. पहचान पत्र व कार्ड सेवाएं
  {
    id: 'pan-card',
    category: 'idcard',
    categoryHindi: 'पहचान व कार्ड',
    name: 'PAN Card (नया पैन कार्ड व सुधार)',
    nameHindi: 'पैन कार्ड (PAN Card NSDL / UTI)',
    description: 'नया पैन कार्ड (Form 49A), खोया हुआ पैन रीप्रिंट या नाम/जन्मतिथि में संशोधन।',
    govtFee: '₹107 (Physical Card) / ₹72 (e-PAN)',
    kioskFee: '₹50 - ₹100',
    deliveryDays: 'e-PAN 24-48 घंटे, फिजिकल कार्ड 10-15 दिन',
    portalName: 'NSDL / UTIITSL Portal',
    portalUrl: 'https://www.onlineservices.nsdl.com',
    requiredDocuments: [
      'आधार कार्ड (Aadhaar Card)',
      '2 पासपोर्ट साइज फोटो (व्हाइट बैकग्राउंड)',
      'हस्ताक्षर या अंगूठा निशान',
      'सुधार हेतु पुराना पैन कार्ड कॉपी / प्रूफ'
    ],
    processSteps: [
      '1. NSDL/UTI पोर्टल पर Form 49A ऑनलाइन भरें।',
      '2. आधार OTP या बायोमेट्रिक से e-Sign करें।',
      '3. फीस ₹107 का ऑनलाइन भुगतान करें और एक्नॉलेजमेंट स्लिप प्रार्थी को दें।'
    ],
    tips: 'आधार कार्ड में मोबाइल नंबर लिंक होने पर 10 मिनट में Instant e-PAN भी बनाया जा सकता है।'
  },
  {
    id: 'aadhaar-services',
    category: 'idcard',
    categoryHindi: 'पहचान व कार्ड',
    name: 'Aadhaar Services (आधार कार्ड सेवाएं)',
    nameHindi: 'आधार डाउनलोड, PVC कार्ड व बायोमेट्रिक सेवाएं',
    description: 'ई-आधार डाउनलोड, प्लास्टिक PVC आधार कार्ड आर्डर, आधार लॉक/अनलॉक व केंद्र खोज।',
    govtFee: 'PVC कार्ड: ₹50 / डाउनलोड: ₹0',
    kioskFee: 'प्रिंट व लेमिनेशन: ₹20 - ₹50',
    deliveryDays: 'डाउनलोड तत्काल, PVC 7 दिन में डाक से',
    portalName: 'myAadhaar (UIDAI)',
    portalUrl: 'https://myaadhaar.uidai.gov.in',
    requiredDocuments: [
      'आधार नंबर या 28 अंकों की Enrollment ID',
      'आधार में लिंक मोबाइल नंबर (OTP सत्यापन हेतु)'
    ],
    processSteps: [
      '1. myaadhaar.uidai.gov.in पर जाएं।',
      '2. "Order Aadhaar PVC Card" या "Download Aadhaar" चुनें।',
      '3. OTP दर्ज करके ₹50 का भुगतान करें। स्पीड पोस्ट से घर पहुंचेगा।'
    ],
    tips: '10 साल पुराने आधार कार्ड में ऑनलाइन Document Update (PoI + PoA) करवाना जरूरी है।'
  },
  {
    id: 'jan-aadhaar',
    category: 'idcard',
    categoryHindi: 'पहचान व कार्ड',
    name: 'Jan Aadhaar Card (जन आधार कार्ड)',
    nameHindi: 'जन आधार नामांकन, सदस्य जोड़ना व e-KYC',
    description: 'राजस्थान सरकार की सभी 100+ योजनाओं का एकल डिजिटल पहचान पत्र।',
    govtFee: '₹0 (निःशुल्क)',
    kioskFee: '₹20 (अपडेट/सदस्य जोड़ना)',
    deliveryDays: '15 से 30 दिन (2-स्तरीय सत्यापन)',
    portalName: 'जन आधार प्राधिकरण राजस्थान',
    portalUrl: 'https://janaadhaar.rajasthan.gov.in',
    requiredDocuments: [
      'परिवार के सभी सदस्यों के आधार कार्ड',
      'मुखिया (महिला) का बैंक खाता पासबुक',
      'राशन कार्ड, बिजली बिल, सभी सदस्यों के फोटो व मोबाइल नंबर'
    ],
    processSteps: [
      '1. ई-मित्र पर जन आधार नामांकन/अपडेट फॉर्म खोलें।',
      '2. प्रत्येक सदस्य की आधार ई-केवाईसी (Biometric/OTP) पूरी करें।',
      '3. दस्तावेज अपलोड करें। प्रथम व द्वितीय स्तरीय सत्यापन के बाद नया कार्ड जनरेट होगा।'
    ],
    tips: 'सभी सदस्यों की जन आधार ई-केवाईसी पूरी होने पर ही छात्रवृत्ति व पेंशन मिलती है।'
  },
  {
    id: 'voter-id',
    category: 'idcard',
    categoryHindi: 'पहचान व कार्ड',
    name: 'Voter ID Card (मतदाता पहचान पत्र)',
    nameHindi: 'नया वोटर कार्ड (Form 6), संशोधन (Form 8) व e-EPIC',
    description: '18 वर्ष की आयु होने पर नया वोटर आईडी बनवाना या पते/नाम में सुधार।',
    govtFee: '₹0 (पूर्णतः निःशुल्क)',
    kioskFee: '₹20 - ₹30',
    deliveryDays: '15 से 30 दिन',
    portalName: 'ECI Voters Portal / NVSP',
    portalUrl: 'https://voters.eci.gov.in',
    requiredDocuments: [
      'आयु प्रमाण (10वीं मार्कशीट / जन्म प्रमाण पत्र / आधार)',
      'निवास प्रमाण (बिजली बिल / राशन कार्ड)',
      'पासपोर्ट साइज फोटो व मोबाइल नंबर'
    ],
    processSteps: [
      '1. voters.eci.gov.in पर Form 6 (नया) या Form 8 (सुधार) भरें।',
      '2. BLO सत्यापन के बाद वोटर लिस्ट में नाम जुड़ेगा व स्पीड पोस्ट से कार्ड आएगा।'
    ],
    tips: 'voters.eci.gov.in से डिजिटल e-EPIC तुरंत डाउनलोड किया जा सकता है।'
  },
  {
    id: 'ayushman-card',
    category: 'idcard',
    categoryHindi: 'पहचान व कार्ड',
    name: 'Ayushman Card (आयुष्मान भारत / PM-JAY)',
    nameHindi: 'आयुष्मान कार्ड (₹5 लाख तक मुफ्त इलाज)',
    description: 'पात्र गरीब परिवारों के लिए देश के किसी भी अस्पताल में कैशलेस इलाज कार्ड।',
    govtFee: '₹0 (निःशुल्क)',
    kioskFee: '₹10 - ₹20 (PVC लेमिनेशन प्रिंट)',
    deliveryDays: 'तत्काल डाउनलोड',
    portalName: 'Beneficiary NHA Portal',
    portalUrl: 'https://beneficiary.nha.gov.in',
    requiredDocuments: [
      'आधार कार्ड (Aadhaar Card)',
      'राशन कार्ड या जन आधार कार्ड (NFSA पात्र)',
      'मोबाइल नंबर (OTP हेतु) या फिंगरप्रिंट'
    ],
    processSteps: [
      '1. beneficiary.nha.gov.in पर मोबाइल नंबर से लॉगिन करें।',
      '2. राशन कार्ड या आधार नंबर से परिवार खोजें।',
      '3. फेस ऑथेंटिकेशन या आधार OTP से e-KYC करें और कार्ड तुरंत डाउनलोड करें।'
    ],
    tips: '70 वर्ष से अधिक आयु के सभी वरिष्ठ नागरिकों का ₹5 लाख का विशेष आयुष्मान वय वंदना कार्ड भी बन रहा है।'
  },

  // 3. बैंकिंग, एटीएम व कार्ड्स
  {
    id: 'aeps-banking',
    category: 'banking',
    categoryHindi: 'बैंकिंग व कार्ड्स',
    name: 'AEPS & Micro-ATM (आधार से पैसे निकालना/जमा)',
    nameHindi: 'AEPS आधार बैंकिंग व माइक्रो-ATM सेवाएं',
    description: 'फिंगरप्रिंट लगाकर किसी भी बैंक खाते से नकद निकासी, बैलेंस इन्क्वायरी व मिनी स्टेटमेंट।',
    govtFee: '₹0 (बैंक शुल्क शून्य)',
    kioskFee: 'दुकानदार कमीशन बैंक द्वारा प्रदत्त (ग्राहकों से कोई अतिरिक्त शुल्क नहीं)',
    deliveryDays: 'तुरंत (Real-Time)',
    portalName: 'SpiceMoney / PayNearby / DigiPay / CSC Banking',
    portalUrl: 'https://digipay.csccloud.in',
    requiredDocuments: [
      'बैंक में लिंक आधार कार्ड नंबर',
      'खाताधारक का फिंगरप्रिंट (बायोमेट्रिक)',
      'बैंक का सही नाम'
    ],
    processSteps: [
      '1. AEPS पोर्टल (DigiPay/SpiceMoney/PayNearby) में बैंक चुनें।',
      '2. ग्राहक का आधार नंबर व राशि दर्ज करें।',
      '3. बायोमेट्रिक स्कैनर (Mantra/Morpho) पर ग्राहक का अंगूठा लगवाएं।',
      '4. सफल निकासी पर कैश ग्राहक को दें और रसीद प्रिंट करें।'
    ],
    tips: 'एक दिन में आधार से सामान्यतः ₹10,000 तक की निकासी की जा सकती है।'
  },
  {
    id: 'atm-debit-credit-card',
    category: 'banking',
    categoryHindi: 'बैंकिंग व कार्ड्स',
    name: 'ATM, Debit & Credit Card Services',
    nameHindi: 'ATM/डेबिट कार्ड आवेदन, ब्लॉक/अनब्लॉक व क्रेडिट कार्ड',
    description: 'खोया हुआ ATM कार्ड तुरंत ब्लॉक करना, नया कार्ड अप्लाई, ग्रीन पिन जनरेशन व क्रेडिट कार्ड आवेदन।',
    govtFee: '₹0 - बैंक अनुसार कार्ड वार्षिक शुल्क',
    kioskFee: '₹30 - ₹50',
    deliveryDays: 'कार्ड 5-7 कार्य दिवस में डाक द्वारा',
    portalName: 'SBI YONO / PNB One / Bank NetBanking',
    portalUrl: 'https://onlinesbi.sbi',
    requiredDocuments: [
      'बैंक खाता नंबर व CIF नंबर',
      'खाते में पंजीकृत मोबाइल नंबर',
      'क्रेडिट कार्ड हेतु: पैन कार्ड, आधार, 3 माह की बैंक स्टेटमेंट या सैलरी स्लिप'
    ],
    processSteps: [
      '1. कार्ड खो जाने पर बैंक टोल-फ्री नंबर (जैसे SBI: 1800 1234) या नेटबैंकिंग से "Block Card" करें।',
      '2. नेटबैंकिंग/YONO में e-Services -> "ATM Card Services" -> "Request ATM/Debit Card" करें।',
      '3. नया कार्ड आने पर ATM मशीन या SMS द्वारा ग्रीन पिन (Green PIN) सेट करें।'
    ],
    tips: 'ऑनलाइन फ्रॉड से बचने के लिए कार्ड का इंटरनेशनल और ई-कॉमर्स ट्रांजेक्शन लिमिट कंट्रोल में रखें।'
  },
  {
    id: 'zero-balance-account',
    category: 'banking',
    categoryHindi: 'बैंकिंग व कार्ड्स',
    name: 'Zero Balance Bank Account (जीरो बैलेंस बैंक खाता)',
    nameHindi: 'जीरो बैलेंस बचत खाता (SBI, PNB, IPPB, Kotak 811)',
    description: 'घर बैठे या ई-मित्र पर 5 मिनट में बायोमेट्रिक / वीडियो केवाईसी से बैंक खाता खोलना।',
    govtFee: '₹0 (शून्य बैलेंस)',
    kioskFee: '₹50 (खाता खोलने की सहायता)',
    deliveryDays: 'तुरंत अकाउंट नंबर व वर्चुअल डेबिट कार्ड',
    portalName: 'IPPB / SBI YONO / Kotak 811',
    portalUrl: 'https://ippbonline.com',
    requiredDocuments: [
      'आधार कार्ड (Aadhaar Card)',
      'पैन कार्ड (PAN Card) या Form 60',
      'आधार लिंक मोबाइल नंबर व पासपोर्ट फोटो'
    ],
    processSteps: [
      '1. इंडिया पोस्ट पेमेंट्स बैंक (IPPB) या Kotak 811 ऐप में आधार व पैन दर्ज करें।',
      '2. OTP सत्यापन या फिंगरप्रिंट लगाएं।',
      '3. खाता नंबर, IFSC कोड व वर्चुअल डेबिट कार्ड तुरंत प्राप्त होगा।'
    ],
    tips: 'सरकारी योजनाओं का पैसा पाने के लिए खाते में NPCI आधार डीबीटी मैपिंग (Aadhaar Seeding) जरूर कराएं।'
  },
  {
    id: 'dbt-npci-link',
    category: 'banking',
    categoryHindi: 'बैंकिंग व कार्ड्स',
    name: 'Aadhaar NPCI Mapping (DBT बैंक खाता लिंक)',
    nameHindi: 'आधार NPCI डीबीटी मैपिंग व बैंक सीडिंग स्टेटस',
    description: 'छात्रवृत्ति, पीएम किसान, गैस सब्सिडी का पैसा सीधे बैंक में पाने हेतु NPCI मैपिंग।',
    govtFee: '₹0',
    kioskFee: '₹20',
    deliveryDays: '24 से 48 घंटे में एक्टिव',
    portalName: 'NPCI / UIDAI Portal',
    portalUrl: 'https://myaadhaar.uidai.gov.in',
    requiredDocuments: [
      'आधार कार्ड व बैंक पासबुक',
      'बैंक शाखा में डीबीटी सहमति फॉर्म (Aadhaar Seeding Form)'
    ],
    processSteps: [
      '1. myaadhaar.uidai.gov.in पर "Bank Seeding Status" चेक करें।',
      '2. यदि इनएक्टिव है, तो बैंक शाखा में जाकर आधार सीडिंग फॉर्म जमा कराएं या नेटबैंकिंग से लिंक करें।'
    ],
    tips: 'सरकारी योजनाओं का पैसा केवल उसी खाते में आता है जो NPCI सर्वर पर एक्टिव होता है।'
  },

  // 4. बिल भुगतान व रिचार्ज
  {
    id: 'electricity-bill',
    category: 'bills',
    categoryHindi: 'बिल भुगतान',
    name: 'Electricity Bill Payment (बिजली का बिल भुगतान)',
    nameHindi: 'बिजली बिल भुगतान (Jaipur, Jodhpur, Ajmer Discom & All India)',
    description: 'बिजली बिल का तुरंत भुगतान, रसीद प्रिंट और सरकारी 100/200 यूनिट मुफ्त योजना सब्सिडी स्टेटस।',
    govtFee: 'बिल राशि अनुसार',
    kioskFee: '₹0 - ₹10',
    deliveryDays: 'तुरंत (Real-Time)',
    portalName: 'ई-मित्र / BBPS (Bharat Bill Payment System)',
    portalUrl: 'https://emitra.rajasthan.gov.in',
    requiredDocuments: [
      'बिजली बिल पर अंकित 12 अंकों का K Number (के-नंबर) या CA Number'
    ],
    processSteps: [
      '1. ई-मित्र या BBPS पोर्टल पर अपनी डिस्कॉम कंपनी चुनें।',
      '2. K-Number दर्ज करें, उपभोक्ता का नाम व बकाया राशि स्क्रीन पर आ जाएगी।',
      '3. नेटबैंकिंग/UPI/वॉलेट से भुगतान करें और डिजिटल मुहर वाली रसीद दें।'
    ],
    tips: 'ड्यू डेट से पहले भुगतान करने पर उपभोक्ता को छूट (Rebate) का लाभ मिलता है।'
  },
  {
    id: 'water-gas-fastag',
    category: 'bills',
    categoryHindi: 'बिल भुगतान',
    name: 'Water, LPG Gas Cylinder & FASTag Recharge',
    nameHindi: 'पानी बिल, गैस सिलेंडर बुकिंग व फास्टैग रिचार्ज',
    description: 'पीएचईडी पानी बिल, भारत गैस/इंडेन/एचपी गैस बुकिंग व सभी बैंकों का FASTag रिचार्ज।',
    govtFee: 'उपभोग अनुसार',
    kioskFee: '₹10',
    deliveryDays: 'तुरंत',
    portalName: 'BBPS / MyLPG.in',
    portalUrl: 'https://mylpg.in',
    requiredDocuments: [
      'पानी बिल: 8 अंकों का Consumer ID (सीआईडी)',
      'गैस बुकिंग: उपभोक्ता संख्या (LPG ID / रजिस्टर्ड मोबाइल नंबर)',
      'फास्टैग: गाड़ी नंबर (Vehicle Registration Number)'
    ],
    processSteps: [
      '1. BBPS में सेवा चुनें, उपभोक्ता नंबर डालें।',
      '2. बिल फेच होने के बाद भुगतान करें और रसीद प्रिंट करें।'
    ],
    tips: 'उज्ज्वला योजना के तहत ₹450 में गैस सिलेंडर सब्सिडी का लाभ जन आधार लिंक होने पर मिलता है।'
  },

  // 5. सरकारी योजनाएं व पेंशन
  {
    id: 'ssp-pension',
    category: 'schemes',
    categoryHindi: 'सरकारी योजनाएं',
    name: 'Social Security Pension (सामाजिक सुरक्षा पेंशन)',
    nameHindi: 'वृद्धावस्था, विधवा व दिव्यांग पेंशन (₹1150/माह) व वार्षिक सत्यापन',
    description: 'राजस्थान सरकार द्वारा हर महीने ₹1150 की पेंशन व मोबाइल ऐप से वार्षिक भौतिक सत्यापन।',
    govtFee: '₹0 (निःशुल्क)',
    kioskFee: '₹20 - ₹50',
    deliveryDays: '30 दिन में स्वीकृति',
    portalName: 'SSP Portal Rajasthan (SSP RAJ)',
    portalUrl: 'https://ssp.rajasthan.gov.in',
    requiredDocuments: [
      'जन आधार कार्ड व आधार कार्ड',
      'आय प्रमाण पत्र (सालाना ₹48,000 से कम आय)',
      'आयु प्रमाण (वृद्धजन: पुरुष 58+, महिला 55+ वर्ष)',
      'विधवा पेंशन हेतु: पति का मृत्यु प्रमाण पत्र',
      'दिव्यांग पेंशन हेतु: 40%+ दिव्यांगता प्रमाण पत्र'
    ],
    processSteps: [
      '1. ई-मित्र पर "Application for Social Security Pension" खोलें।',
      '2. जन आधार से प्रार्थी का चयन करें, आवश्यक दस्तावेज अपलोड करें।',
      '3. हर वर्ष नवंबर-दिसंबर में RAJSSP मोबाइल ऐप से फेस ऑथेंटिकेशन द्वारा वार्षिक सत्यापन कराएं।'
    ],
    tips: 'वार्षिक भौतिक सत्यापन न कराने पर पेंशन अस्थाई रूप से रुक जाती है।'
  },
  {
    id: 'scholarship-sjed',
    category: 'schemes',
    categoryHindi: 'सरकारी योजनाएं',
    name: 'Post Matric Scholarship (उत्तर मैट्रिक छात्रवृत्ति)',
    nameHindi: 'उत्तर मैट्रिक छात्रवृत्ति (SC/ST/OBC/SBC/EWS)',
    description: '11वीं, 12वीं, ITI, पॉलिटेक्निक, कॉलेज, B.Tech, B.Ed, मेडिकल छात्रों के लिए पूरी फीस वापसी।',
    govtFee: '₹0',
    kioskFee: '₹30 - ₹50',
    deliveryDays: 'विभागीय सत्यापन पश्चात',
    portalName: 'SJED Scholarship Portal / SSO',
    portalUrl: 'https://sso.rajasthan.gov.in',
    requiredDocuments: [
      'जन आधार कार्ड (जिसमें जाति, मूल निवास व आय e-KYC अपडेट हो)',
      'कॉलेज/स्कूल की मूल फीस रसीद (Fee Receipt)',
      'गत वर्ष की उत्तीर्ण अंकतालिका (Marksheet)',
      'आधार कार्ड व बैंक खाता (NPCI लिंक)'
    ],
    processSteps: [
      '1. SSO आईडी में "Scholarship (SJED)" ऐप खोलें।',
      '2. कॉलेज, कोर्स, वर्ष व छात्रवृत्ति योजना चुनें।',
      '3. फीस रसीद व मार्कशीट अपलोड करें और फाइनल सबमिट करें।'
    ],
    tips: 'जन आधार में छात्र का नाम, जन्मतिथि और माता-पिता का नाम 10वीं मार्कशीट से मेल खाना चाहिए।'
  },
  {
    id: 'pm-kisan-samman',
    category: 'schemes',
    categoryHindi: 'सरकारी योजनाएं',
    name: 'PM Kisan Samman Nidhi (पीएम किसान ₹6000)',
    nameHindi: 'पीएम किसान सम्मान निधि (नया पंजीकरण, e-KYC व लैंड सीडिंग)',
    description: 'किसानों को प्रतिवर्ष ₹6000 (₹2000 की 3 किस्तों) की आर्थिक सहायता।',
    govtFee: '₹0',
    kioskFee: '₹15 - ₹30',
    deliveryDays: 'अगली किस्त चक्र में',
    portalName: 'PM Kisan Portal',
    portalUrl: 'https://pmkisan.gov.in',
    requiredDocuments: [
      'आधार कार्ड',
      'जमीन की जमाबंदी (खतौनी / Land Record) जिसमें किसान का नाम हो',
      'बैंक खाता पासबुक व मोबाइल नंबर'
    ],
    processSteps: [
      '1. pmkisan.gov.in पर बायोमेट्रिक या OTP से e-KYC पूरी करें।',
      '2. नए रजिस्ट्रेशन हेतु "New Farmer Registration" पर जाकर भूमि विवरण भरें।'
    ],
    tips: 'पैसा आने के लिए e-KYC, Land Seeding और Aadhaar Bank Seeding तीनों का Yes होना अनिवार्य है।'
  },

  // 6. जमीन व राजस्व
  {
    id: 'apna-khata-jamabandi',
    category: 'land',
    categoryHindi: 'जमीन व राजस्व',
    name: 'Apna Khata Jamabandi & Bhu-Naksha (जमाबंदी नकल)',
    nameHindi: 'खेत की जमाबंदी (नकल), नामांतरण व भू-नक्शा',
    description: 'ई-धरती पोर्टल से खेत की प्रमाणित ई-हस्ताक्षरित जमाबंदी नकल, खसरा नक्शा व नामांतरण की स्थिति।',
    govtFee: '₹10 - ₹20',
    kioskFee: '₹20 (प्रिंट)',
    deliveryDays: 'तुरंत (Real-Time)',
    portalName: 'अपना खाता राजस्थान (E-Dharti)',
    portalUrl: 'https://apnakhata.rajasthan.gov.in',
    requiredDocuments: [
      'जिला, तहसील व गांव का नाम',
      'खाता संख्या (Khata No.) या खसरा संख्या (Khasra No.) या काश्तकार का नाम'
    ],
    processSteps: [
      '1. apnakhata.rajasthan.gov.in खोलें और अपना जिला/तहसील/गांव चुनें।',
      '2. खाता संख्या या खसरा संख्या से जमाबंदी खोजें।',
      '3. "ई-हस्ताक्षरित अधिकृत नकल" पर क्लिक करके ₹10 का भुगतान कर डाउनलोड करें।'
    ],
    tips: 'बैंक लोन, केसीसी (KCC) व रजिस्ट्री के लिए ई-हस्ताक्षरित डिजिटल नकल ही मान्य होती है।'
  },
  {
    id: 'e-stamp-paper',
    category: 'land',
    categoryHindi: 'जमीन व राजस्व',
    name: 'E-Stamp Paper (ई-स्टांप पेपर व शपथ पत्र)',
    nameHindi: 'ई-स्टांप पेपर (₹50, ₹100, ₹500) व रेंट एग्रीमेंट/हलफनामा',
    description: 'रेंट एग्रीमेंट, एफिडेविट, एग्रीमेंट टू सेल, पार्टनरशिप डीड हेतु डिजिटल ई-स्टांप।',
    govtFee: 'स्टांप मूल्य अनुसार (₹50, ₹100, आदि)',
    kioskFee: '₹20 - ₹30',
    deliveryDays: 'तुरंत',
    portalName: 'StockHolding E-Stamping / IGRS',
    portalUrl: 'https://www.shcilestamp.com',
    requiredDocuments: [
      'प्रथम पक्ष (First Party) का नाम व आधार',
      'द्वितीय पक्ष (Second Party) का नाम',
      'स्टांप का प्रयोजन (Purpose of Stamp: e.g. Rent Agreement / Affidavit)'
    ],
    processSteps: [
      '1. ई-स्टांप पोर्टल पर विवरण भरें।',
      '2. स्टांप ड्यूटी शुल्क का भुगतान करें।',
      '3. विशिष्ट बारकोड व क्यूआर कोड युक्त ई-स्टांप प्रिंट करें।'
    ],
    tips: 'ई-स्टांप की प्रामाणिकता इसके यूनिक सर्टिफिकेट नंबर से ऑनलाइन तुरंत जांची जा सकती है।'
  },

  // 7. भर्ती व सरकारी फॉर्म
  {
    id: 'sso-govt-jobs',
    category: 'jobs',
    categoryHindi: 'भर्ती व फॉर्म',
    name: 'Govt Job Online Forms (सरकारी नौकरी फॉर्म व OTR)',
    nameHindi: 'सरकारी भर्ती फॉर्म, One Time Registration (OTR) व एडमिट कार्ड',
    description: 'RPSC, RSMSSB, SSC, रेलवे, पुलिस, CET, REET व केंद्र/राज्य स्तरीय प्रतियोगी परीक्षाओं के ऑनलाइन फॉर्म।',
    govtFee: 'विज्ञप्ति अनुसार / OTR राजस्थान में एक बार शुल्क',
    kioskFee: '₹50 - ₹100',
    deliveryDays: 'फॉर्म भरते ही रसीद',
    portalName: 'SSO Recruitment Portal / Sarkari Result',
    portalUrl: 'https://sso.rajasthan.gov.in',
    requiredDocuments: [
      '10वीं, 12वीं, ग्रेजुएशन व तकनीकी मार्कशीट',
      'जाति प्रमाण पत्र, मूल निवास व ईडब्ल्यूएस (यदि लागू हो)',
      'नवीनतम पासपोर्ट साइज फोटो व हस्ताक्षर',
      'जन आधार व आधार कार्ड (OTR प्रोफाइल हेतु)'
    ],
    processSteps: [
      '1. SSO पोर्टल में "Recruitment Portal" खोलें।',
      '2. OTR (One Time Registration) में शैक्षणिक व व्यक्तिगत विवरण सत्यापित करें।',
      '3. एक्टिव भर्ती चुनकर फॉर्म भरें, चालान शुल्क चुकाएं और प्रिंट निकालें।'
    ],
    tips: 'राजस्थान में एक बार OTR फीस देने के बाद सभी राज्य स्तरीय भर्तियों के फॉर्म निःशुल्क भरे जाते हैं।'
  }
];

export const EMITRA_AFFIDAVITS = [
  {
    title: 'आय का शपथ पत्र (प्रारूप K - स्वयं घोषणा)',
    content: `मैं ................................ पुत्र/पुत्री श्री ................................ आयु ....... वर्ष, निवासी ................................................................ शपथपूर्वक बयान करता/करती हूँ कि:
1. मैं राजस्थान का मूल निवासी हूँ एवं मेरा जन आधार संख्या ................................ है।
2. मेरे परिवार की समस्त स्रोतों (कृषि, मजदूरी, व्यापार, नौकरी) से कुल वार्षिक आय ₹ .................... (अक्षरे ................................................) है।
3. यह घोषणा मैंने पूर्ण होशो-हवास में सही-सही की है एवं कोई तथ्य छुपाया नहीं गया है।

हस्ताक्षर शपथग्रहीता: ................................
तारीख: ................`
  },
  {
    title: 'मूल निवास स्व-घोषणा पत्र (Bonafide Undertaking)',
    content: `मैं ................................ पुत्र/पुत्री/पत्नी श्री ................................ निवासी ग्राम/वार्ड ................................ तहसील ................................ जिला ................................ राजस्थान यह सत्यापित करता/करती हूँ कि:
1. मैं एवं मेरा परिवार राजस्थान राज्य में विगत 10 अथवा अधिक वर्षों से निरंतर निवास कर रहा है।
2. मेरी संतानों की शिक्षा राजस्थान राज्य के विद्यालयों में हुई है।
3. मेरे पास राजस्थान राज्य के अतिरिक्त अन्य किसी राज्य का मूल निवास प्रमाण पत्र नहीं है।

हस्ताक्षर प्रार्थी: ................................`
  },
  {
    title: 'मकान किरायानामा प्रारूप (Rent Agreement Short Format)',
    content: `यह किरायानामा आज दिनांक .................... को प्रथम पक्ष (मकान मालिक) श्री .................................................... एवं द्वितीय पक्ष (किरायेदार) श्री .................................................... के मध्य निष्पादित किया गया।
1. प्रथम पक्ष ने अपना परिसर/कमरा स्थित .................................................... द्वितीय पक्ष को मासिक किराया ₹ .................... पर 11 माह की अवधि हेतु किराये पर दिया है।
2. बिजली एवं पानी का बिल द्वितीय पक्ष द्वारा मीटर रीडिंग अनुसार अतिरिक्त देय होगा।
3. द्वितीय पक्ष परिसर का उपयोग केवल आवासीय प्रयोजन हेतु करेगा।

प्रथम पक्ष हस्ताक्षर: ................................    द्वितीय पक्ष हस्ताक्षर: ................................
गवाह 1: ................................               गवाह 2: ................................`
  }
];

export interface BankBalanceInfo {
  bankName: string;
  bankNameHindi: string;
  missedCallNumber: string;
  smsCode?: string;
  tollFree: string;
  color: string;
  logo: string;
}

export const BANK_BALANCE_LIST: BankBalanceInfo[] = [
  {
    bankName: 'State Bank of India (SBI)',
    bankNameHindi: 'भारतीय स्टेट बैंक (SBI)',
    missedCallNumber: '9223766666',
    smsCode: 'BAL to 9223766666',
    tollFree: '18001234',
    color: 'from-blue-600 to-cyan-600',
    logo: '🏦'
  },
  {
    bankName: 'Punjab National Bank (PNB)',
    bankNameHindi: 'पंजाब नेशनल बैंक (PNB)',
    missedCallNumber: '18001802223',
    smsCode: 'BAL <AccountNo> to 5607040',
    tollFree: '18001802222',
    color: 'from-amber-600 to-yellow-600',
    logo: '🏦'
  },
  {
    bankName: 'Bank of Baroda (BOB)',
    bankNameHindi: 'बैंक ऑफ बड़ौदा (BOB)',
    missedCallNumber: '8468001111',
    smsCode: 'BAL <Last4Digits> to 8422009988',
    tollFree: '18002584455',
    color: 'from-orange-500 to-amber-600',
    logo: '🏦'
  },
  {
    bankName: 'India Post Payments Bank (IPPB)',
    bankNameHindi: 'डाकघर बैंक (IPPB Post Office)',
    missedCallNumber: '8424054994',
    smsCode: 'BAL to 7738062873',
    tollFree: '155299',
    color: 'from-red-600 to-rose-600',
    logo: '📮'
  },
  {
    bankName: 'HDFC Bank',
    bankNameHindi: 'एचडीएफसी बैंक (HDFC)',
    missedCallNumber: '18002703333',
    smsCode: 'bal to 5676712',
    tollFree: '18001600',
    color: 'from-blue-700 to-indigo-800',
    logo: '🏦'
  },
  {
    bankName: 'ICICI Bank',
    bankNameHindi: 'आईसीआईसीआई बैंक (ICICI)',
    missedCallNumber: '9594612612',
    smsCode: 'IBAL to 9215676766',
    tollFree: '18001080',
    color: 'from-orange-600 to-red-600',
    logo: '🏦'
  },
  {
    bankName: 'Axis Bank',
    bankNameHindi: 'एक्सिस बैंक (Axis Bank)',
    missedCallNumber: '18004195959',
    smsCode: 'BAL to 56161600',
    tollFree: '18604195555',
    color: 'from-pink-700 to-purple-800',
    logo: '🏦'
  },
  {
    bankName: 'Canara Bank',
    bankNameHindi: 'केनरा बैंक (Canara Bank)',
    missedCallNumber: '09015483483',
    smsCode: 'CBL to 5607060',
    tollFree: '18004250018',
    color: 'from-sky-600 to-blue-600',
    logo: '🏦'
  },
  {
    bankName: 'Union Bank of India',
    bankNameHindi: 'यूनियन बैंक ऑफ इंडिया (UBI)',
    missedCallNumber: '09223008586',
    smsCode: 'UBL to 09223008486',
    tollFree: '1800222244',
    color: 'from-blue-600 to-red-600',
    logo: '🏦'
  },
  {
    bankName: 'Bank of India (BOI)',
    bankNameHindi: 'बैंक ऑफ इंडिया (BOI)',
    missedCallNumber: '09015135135',
    smsCode: 'BAL <Password> to 09870888888',
    tollFree: '18001031906',
    color: 'from-orange-500 to-amber-700',
    logo: '🏦'
  },
  {
    bankName: 'Rajasthan Marudhara Gramin Bank (RMGB)',
    bankNameHindi: 'राजस्थान मरुधरा ग्रामीण बैंक',
    missedCallNumber: '8880094411',
    smsCode: 'Toll-Free Enquiry',
    tollFree: '180030000620',
    color: 'from-emerald-700 to-teal-800',
    logo: '🌾'
  },
  {
    bankName: 'Baroda Rajasthan Kshetriya Gramin Bank (BRKGB)',
    bankNameHindi: 'बड़ौदा राजस्थान क्षेत्रीय ग्रामीण बैंक',
    missedCallNumber: '8880094411',
    smsCode: 'Toll-Free Enquiry',
    tollFree: '18001213721',
    color: 'from-amber-600 to-orange-700',
    logo: '🌾'
  }
];

