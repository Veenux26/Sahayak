import { DailyServiceItem, FamilyContact, Language, MedicineItem } from './types';

export const DEFAULT_FAMILY_CONTACTS: FamilyContact[] = [
  {
    id: 'fam-1',
    nameEn: 'Rohan Sharma',
    nameHi: 'रोहन शर्मा',
    relationEn: 'Son · Primary Helper',
    relationHi: 'बेटा · मुख्य मददगार',
    phone: '+91 98110 24510',
    isPrimaryEmergency: true,
  },
  {
    id: 'fam-2',
    nameEn: 'Priya Verma',
    nameHi: 'प्रिया वर्मा',
    relationEn: 'Daughter · Lives Nearby',
    relationHi: 'बेटी · पास ही रहती हैं',
    phone: '+91 98204 71230',
    isPrimaryEmergency: false,
  },
  {
    id: 'fam-3',
    nameEn: 'Dr. Anil Kulkarni',
    nameHi: 'डॉ. अनिल कुलकर्णी',
    relationEn: 'Family Doctor',
    relationHi: 'पारिवारिक डॉक्टर',
    phone: '+91 98188 55390',
    isPrimaryEmergency: false,
  },
];

export const DEFAULT_MEDICINES: MedicineItem[] = [
  {
    id: 'med-1',
    nameEn: 'Blood Pressure Tablet',
    nameHi: 'ब्लड प्रेशर की गोली',
    dosageEn: '1 tablet after breakfast',
    dosageHi: 'नाश्ते के बाद 1 गोली',
    timeSlot: 'morning',
    timeLabel: '08:30 AM',
    takenToday: true,
  },
  {
    id: 'med-2',
    nameEn: 'Sugar / Diabetes Tablet',
    nameHi: 'शुगर की दवाई',
    dosageEn: '1 tablet before lunch',
    dosageHi: 'दोपहर के खाने से पहले 1 गोली',
    timeSlot: 'afternoon',
    timeLabel: '01:00 PM',
    takenToday: false,
  },
  {
    id: 'med-3',
    nameEn: 'Vitamin D & Calcium',
    nameHi: 'विटामिन डी और कैल्शियम',
    dosageEn: '1 tablet after dinner',
    dosageHi: 'रात के खाने के बाद 1 गोली',
    timeSlot: 'night',
    timeLabel: '09:00 PM',
    takenToday: false,
  },
];

export const DAILY_SERVICES: DailyServiceItem[] = [
  {
    id: 'srv-bills',
    titleEn: 'Electricity & Water Bills',
    titleHi: 'बिजली और पानी का बिल',
    subtitleEn: 'Check bill status or ask family to pay',
    subtitleHi: 'बिल देखें या परिवार से भुगतान के लिए कहें',
    category: 'bills',
    quickPhone: '1912',
    stepsEn: [
      'Keep your consumer bill number ready on paper.',
      'Tap "Ask Family to Pay" below to send a quick message to your son or daughter.',
      'Or call the electricity helpline directly with one tap.',
    ],
    stepsHi: [
      'अपना बिजली या पानी का कंज्यूमर नंबर कागज़ पर पास रखें।',
      'नीचे "परिवार से भुगतान के लिए कहें" बटन दबाएं।',
      'या सीधे हेल्पलाइन नंबर पर कॉल करें।',
    ],
  },
  {
    id: 'srv-groceries',
    titleEn: 'Milk, Fruits & Groceries',
    titleHi: 'दूध, फल और राशन',
    subtitleEn: 'Send your daily list to family or local shop',
    subtitleHi: 'दैनिक सामान की सूची परिवार या दुकान को भेजें',
    category: 'groceries',
    stepsEn: [
      'Tap the items you need or speak them into Voice Search.',
      'Tap "Send List to Family" so they can order it for you.',
      'No passwords or online card payments needed.',
    ],
    stepsHi: [
      'जरूरी सामान चुनें या माइक दबाकर बोलें।',
      '"परिवार को सूची भेजें" बटन दबाएं।',
      'किसी पासवर्ड या ऑनलाइन पेमेंट की जरूरत नहीं है।',
    ],
  },
  {
    id: 'srv-doctor',
    titleEn: 'Book Doctor Visit',
    titleHi: 'डॉक्टर से अपॉइंटमेंट',
    subtitleEn: 'Call your family doctor or clinic desk',
    subtitleHi: 'अपने पारिवारिक डॉक्टर या क्लिनिक को कॉल करें',
    category: 'doctor',
    quickPhone: '+91 98188 55390',
    stepsEn: [
      'Tap the Call Clinic button to speak directly with the receptionist.',
      'Tell them your name and preferred morning or evening slot.',
      'You can also ask a family member to accompany you.',
    ],
    stepsHi: [
      'क्लिनिक से बात करने के लिए नीचे कॉल बटन दबाएं।',
      'अपना नाम और सुबह या शाम का समय बताएं।',
      'आप परिवार के किसी सदस्य को साथ चलने के लिए संदेश भेज सकते हैं।',
    ],
  },
  {
    id: 'srv-bank',
    titleEn: 'Pension & Bank Help',
    titleHi: 'पेंशन और बैंक सहायता',
    subtitleEn: 'Safe guidance with zero risky links',
    subtitleHi: 'बिना किसी जोखिम के सुरक्षित बैंक सहायता',
    category: 'bank',
    stepsEn: [
      'Never share your PIN or OTP with anyone on a phone call.',
      'Tap "Ask Family for Bank Help" to call your trusted family member.',
      'Visit your local bank branch with your passbook if needed.',
    ],
    stepsHi: [
      'फोन पर किसी को भी अपना पिन या ओटीपी (OTP) कभी न बताएं।',
      'बैंक के काम के लिए नीचे दिए बटन से अपने परिवार के सदस्य को कॉल करें।',
      'जरूरत होने पर अपनी पासबुक लेकर नजदीकी बैंक शाखा जाएं।',
    ],
  },
];

export const NATIONAL_HELPLINES = [
  {
    id: 'sos-112',
    number: '112',
    titleEn: 'National Emergency',
    titleHi: 'राष्ट्रीय आपातकाल',
    descEn: 'Police, Fire & Medical (All-in-One)',
    descHi: 'पुलिस, एम्बुलेंस और अग्निशमन (एक नंबर)',
  },
  {
    id: 'sos-108',
    number: '108',
    titleEn: 'Ambulance Service',
    titleHi: 'एम्बुलेंस सेवा',
    descEn: 'Immediate medical ambulance support',
    descHi: 'तुरंत मेडिकल एम्बुलेंस सहायता',
  },
  {
    id: 'sos-100',
    number: '100',
    titleEn: 'Police Helpline',
    titleHi: 'पुलिस सहायता',
    descEn: 'Immediate police assistance',
    descHi: 'तुरंत पुलिस मदद के लिए',
  },
  {
    id: 'sos-14567',
    number: '14567',
    titleEn: 'Elder Line (Senior Help)',
    titleHi: 'वरिष्ठ नागरिक हेल्पलाइन',
    descEn: 'Free helpline for senior citizens',
    descHi: 'बुजुर्गों के लिए निशुल्क सहायता सेवा',
  },
];

interface CopyDictionary {
  brandName: string;
  navHome: string;
  navFamily: string;
  navMedicines: string;
  navServices: string;
  headerEmergencyBtn: string;
  backToHome: string;
  readAloud: string;
  stopReading: string;
  greetingPrefix: string;
  editNameBtn: string;
  saveNameBtn: string;
  yourNamePlaceholder: string;
  heroTitle: string;
  heroSubtitle: string;
  languageLabel: string;
  textSizeLabel: string;
  textNormal: string;
  textLarge: string;
  contrastLabel: string;
  contrastStandard: string;
  contrastHigh: string;
  noSignupNote: string;
  voiceSearchTitle: string;
  voiceSearchPlaceholder: string;
  tapToSpeak: string;
  listeningNow: string;
  trySayingLabel: string;
  voiceUnsupported: string;
  clearSearch: string;
  searchResultsTitle: string;
  noSearchResults: string;
  quickActionsHeading: string;
  tileFamilyTitle: string;
  tileFamilyDesc: string;
  tileMedicinesTitle: string;
  tileMedicinesDesc: string;
  tileServicesTitle: string;
  tileServicesDesc: string;
  tileEmergencyTitle: string;
  tileEmergencyDesc: string;
  emergencyShortcutBannerTitle: string;
  emergencyShortcutBannerDesc: string;
  emergencyShortcutCallBtn: string;
  familyShortcutTitle: string;
  familyShortcutDesc: string;
  familyShortcutBtn: string;
  // Family view
  familyPageTitle: string;
  familyPageSubtitle: string;
  askHelpSectionTitle: string;
  askHelpSectionSubtitle: string;
  askHelpOptions: { id: string; label: string; message: string }[];
  sendWhatsAppBtn: string;
  sendSmsBtn: string;
  copyMessageBtn: string;
  copiedFeedback: string;
  callNowBtn: string;
  addFamilyBtn: string;
  addFamilyTitle: string;
  nameLabel: string;
  relationLabel: string;
  phoneLabel: string;
  saveContactBtn: string;
  cancelBtn: string;
  recentRequestsTitle: string;
  primaryEmergencyTag: string;
  setPrimaryEmergencyBtn: string;
  // Emergency view
  emergencyPageTitle: string;
  emergencyPageSubtitle: string;
  triggerSosTitle: string;
  triggerSosDesc: string;
  triggerSosBtn: string;
  sosSentTitle: string;
  sosSentDesc: string;
  sosResetBtn: string;
  personalEmergencyTitle: string;
  nationalHelplinesTitle: string;
  // Medicines view
  medicinesPageTitle: string;
  medicinesPageSubtitle: string;
  markTakenBtn: string;
  takenDoneBtn: string;
  addMedicineBtn: string;
  medicineNameLabel: string;
  medicineDoseLabel: string;
  medicineSlotLabel: string;
  slotMorning: string;
  slotAfternoon: string;
  slotNight: string;
  // Services view
  servicesPageTitle: string;
  servicesPageSubtitle: string;
  askFamilyHelpServiceBtn: string;
  callHelplineBtn: string;
  groceryChecklistTitle: string;
  groceryItems: string[];
  sendGroceryListBtn: string;
}

export const COPY: Record<Language, CopyDictionary> = {
  en: {
    brandName: 'Sahayak',
    navHome: 'Home',
    navFamily: 'Family Help',
    navMedicines: 'Medicines',
    navServices: 'Daily Services',
    headerEmergencyBtn: 'Emergency SOS',
    backToHome: 'Back to Home',
    readAloud: 'Listen',
    stopReading: 'Stop Audio',
    greetingPrefix: 'Namaste',
    editNameBtn: 'Change Name',
    saveNameBtn: 'Save',
    yourNamePlaceholder: 'Enter your name',
    heroTitle: 'Everything you need, in big clear buttons',
    heroSubtitle: 'Speak or tap once to call family, check medicines, or reach emergency help. Ready to use immediately with no sign-up.',
    languageLabel: 'Language',
    textSizeLabel: 'Text Size',
    textNormal: 'Standard',
    textLarge: 'Extra Large',
    contrastLabel: 'Contrast',
    contrastStandard: 'Clear Light',
    contrastHigh: 'High Contrast',
    noSignupNote: 'No registration or password required · Saved safely on this device',
    voiceSearchTitle: 'Speak or Type What You Need',
    voiceSearchPlaceholder: 'Type here or tap the microphone (e.g. "Call Rohan", "Medicine", "Emergency")',
    tapToSpeak: 'Tap to Speak',
    listeningNow: 'Listening... Please speak clearly',
    trySayingLabel: 'Quick examples you can tap:',
    voiceUnsupported: 'Voice microphone is not supported in this browser. You can type or tap an example below.',
    clearSearch: 'Clear',
    searchResultsTitle: 'Matching Results',
    noSearchResults: 'No exact match found. Try tapping one of the 4 main buttons below or ask your family for help.',
    quickActionsHeading: 'Choose One Action',
    tileFamilyTitle: 'Ask Family for Help',
    tileFamilyDesc: 'Call your son, daughter, or caregiver, or send a one-tap help message.',
    tileMedicinesTitle: 'Today’s Medicines',
    tileMedicinesDesc: 'Check morning, afternoon, and night tablets with big clear buttons.',
    tileServicesTitle: 'Bills, Groceries & Doctor',
    tileServicesDesc: 'Simple step-by-step help for daily chores, clinic calls, and bills.',
    tileEmergencyTitle: 'Emergency Contacts',
    tileEmergencyDesc: 'Call Ambulance 108, Police 112, or alert your primary family contact.',
    emergencyShortcutBannerTitle: 'Need Urgent Help Right Now?',
    emergencyShortcutBannerDesc: 'Call National Emergency 112 or alert your primary emergency contact in one tap.',
    emergencyShortcutCallBtn: 'Open Emergency SOS',
    familyShortcutTitle: 'Need Someone to Guide You?',
    familyShortcutDesc: 'Message or call a family member for help with phone settings, bills, or errands.',
    familyShortcutBtn: 'Get Family Assistance',
    familyPageTitle: 'Family Member Assistance',
    familyPageSubtitle: 'Call directly or send a ready-made help message in one tap. No complicated forms.',
    askHelpSectionTitle: 'Send a Quick Help Request',
    askHelpSectionSubtitle: 'Choose what you need help with, then tap Send to notify your family helper.',
    askHelpOptions: [
      {
        id: 'help-call',
        label: 'Please call me when free',
        message: 'Namaste, please call me when you have a moment. I would like to talk to you.',
      },
      {
        id: 'help-bill',
        label: 'Help me pay a bill',
        message: 'Hello, can you please help me check and pay an electricity or water bill?',
      },
      {
        id: 'help-phone',
        label: 'Explain a phone message',
        message: 'Hello, I received a message on my phone and want you to check if it is safe.',
      },
      {
        id: 'help-meds',
        label: 'Need medicines refilled',
        message: 'Hello, my medicines are running low. Could you please help order a refill?',
      },
    ],
    sendWhatsAppBtn: 'Send via WhatsApp',
    sendSmsBtn: 'Send Text (SMS)',
    copyMessageBtn: 'Copy Message',
    copiedFeedback: 'Message Copied',
    callNowBtn: 'Call Now',
    addFamilyBtn: 'Add Family Member',
    addFamilyTitle: 'Add a Family Helper (2 Quick Fields)',
    nameLabel: 'Full Name',
    relationLabel: 'Relation (e.g. Son, Daughter, Neighbour)',
    phoneLabel: 'Phone Number',
    saveContactBtn: 'Save Contact',
    cancelBtn: 'Cancel',
    recentRequestsTitle: 'Recent Help Requests Sent',
    primaryEmergencyTag: 'Primary Emergency Contact',
    setPrimaryEmergencyBtn: 'Make Emergency Contact',
    emergencyPageTitle: 'Emergency Contact Shortcut',
    emergencyPageSubtitle: 'One-tap calling for urgent situations. Keep calm—help is one tap away.',
    triggerSosTitle: 'Send Instant SOS Alert to Primary Contact',
    triggerSosDesc: 'Prepares an urgent alert for your primary family contact and shows their phone number clearly.',
    triggerSosBtn: 'Alert Primary Emergency Contact',
    sosSentTitle: 'SOS Alert Ready — Please Call or Send Now',
    sosSentDesc: 'Your urgent message is ready. Tap Call Now or Send SMS below to reach them immediately.',
    sosResetBtn: 'Close Alert',
    personalEmergencyTitle: 'Your Saved Emergency Contacts',
    nationalHelplinesTitle: 'Official Emergency Helplines',
    medicinesPageTitle: 'Today’s Medicine Schedule',
    medicinesPageSubtitle: 'Tap the big green button after taking each tablet.',
    markTakenBtn: 'Mark as Taken',
    takenDoneBtn: 'Taken Today',
    addMedicineBtn: 'Add Medicine',
    medicineNameLabel: 'Medicine Name',
    medicineDoseLabel: 'When to take (e.g. 1 tablet after food)',
    medicineSlotLabel: 'Time of Day',
    slotMorning: 'Morning',
    slotAfternoon: 'Afternoon',
    slotNight: 'Night',
    servicesPageTitle: 'Daily Services & Simple Guides',
    servicesPageSubtitle: 'Clear, step-by-step help for everyday tasks with zero complicated logins.',
    askFamilyHelpServiceBtn: 'Ask Family to Handle This',
    callHelplineBtn: 'Call Helpline',
    groceryChecklistTitle: 'Quick Daily Grocery List',
    groceryItems: ['Milk (1 Litre)', 'Fresh Fruits', 'Vegetables', 'Bread / Flour', 'Tea & Sugar', 'Drinking Water'],
    sendGroceryListBtn: 'Send Selected List to Family',
  },
  hi: {
    brandName: 'सहायक',
    navHome: 'मुख्य पृष्ठ',
    navFamily: 'परिवार मदद',
    navMedicines: 'दवाइयाँ',
    navServices: 'रोज़मर्रा सेवाएं',
    headerEmergencyBtn: 'आपातकालीन SOS',
    backToHome: 'मुख्य पृष्ठ पर वापस जाएं',
    readAloud: 'बोलकर सुनें',
    stopReading: 'आवाज़ रोकें',
    greetingPrefix: 'नमस्ते',
    editNameBtn: 'नाम बदलें',
    saveNameBtn: 'सहेजें',
    yourNamePlaceholder: 'अपना नाम लिखें',
    heroTitle: 'हर ज़रूरी काम, बड़े और आसान बटनों के साथ',
    heroSubtitle: 'परिवार को कॉल करने, दवाई देखने या आपातकालीन मदद के लिए बोलें या एक बार दबाएं। बिना किसी रजिस्ट्रेशन के तुरंत शुरू करें।',
    languageLabel: 'भाषा',
    textSizeLabel: 'अक्षर आकार',
    textNormal: 'सामान्य',
    textLarge: 'बड़े अक्षर',
    contrastLabel: 'स्क्रीन रंग',
    contrastStandard: 'साफ़ उजला',
    contrastHigh: 'गहरा कॉन्ट्रास्ट',
    noSignupNote: 'कोई रजिस्ट्रेशन या पासवर्ड नहीं · आपकी जानकारी इसी फ़ोन में सुरक्षित है',
    voiceSearchTitle: 'बोलकर या लिखकर खोजें',
    voiceSearchPlaceholder: 'यहाँ लिखें या माइक दबाकर बोलें (जैसे: "रोहन को कॉल", "दवाई", "आपातकाल")',
    tapToSpeak: 'बोलने के लिए दबाएं',
    listeningNow: 'सुन रहे हैं... कृपया साफ़ बोलें',
    trySayingLabel: 'तुरंत चुनने के लिए दबाएं:',
    voiceUnsupported: 'इस ब्राउज़र में माइक उपलब्ध नहीं है। आप नीचे लिख सकते हैं या उदाहरण चुन सकते हैं।',
    clearSearch: 'साफ़ करें',
    searchResultsTitle: 'मिलते-जुलते परिणाम',
    noSearchResults: 'कोई सीधा परिणाम नहीं मिला। कृपया नीचे दिए 4 बड़े बटनों में से चुनें या परिवार से मदद लें।',
    quickActionsHeading: 'एक काम चुनें',
    tileFamilyTitle: 'परिवार से मदद लें',
    tileFamilyDesc: 'बेटे, बेटी या देखभाल करने वाले को तुरंत कॉल करें या मदद का संदेश भेजें।',
    tileMedicinesTitle: 'आज की दवाइयाँ',
    tileMedicinesDesc: 'सुबह, दोपहर और रात की गोलियों की जानकारी और आसान रिमाइंडर।',
    tileServicesTitle: 'बिल, राशन और डॉक्टर',
    tileServicesDesc: 'बिजली बिल, राशन और डॉक्टर अपॉइंटमेंट के लिए सरल कदम।',
    tileEmergencyTitle: 'आपातकालीन संपर्क',
    tileEmergencyDesc: 'एम्बुलेंस 108, पुलिस 112 या अपने मुख्य पारिवारिक संपर्क को तुरंत कॉल करें।',
    emergencyShortcutBannerTitle: 'क्या आपको अभी तुरंत मदद चाहिए?',
    emergencyShortcutBannerDesc: 'एक बटन दबाकर राष्ट्रीय आपातकालीन सेवा 112 या अपने परिवार को तुरंत संपर्क करें।',
    emergencyShortcutCallBtn: 'आपातकालीन मदद खोलें',
    familyShortcutTitle: 'क्या फ़ोन या किसी काम में मदद चाहिए?',
    familyShortcutDesc: 'बिल भरने, सामान मँगवाने या फ़ोन समझने के लिए परिवार के सदस्य से जुड़ें।',
    familyShortcutBtn: 'परिवार से सहायता लें',
    familyPageTitle: 'परिवार के सदस्य से सहायता',
    familyPageSubtitle: 'सीधे कॉल करें या एक बटन दबाकर तैयार संदेश भेजें। कोई कठिन फॉर्म नहीं।',
    askHelpSectionTitle: 'तुरंत मदद का संदेश भेजें',
    askHelpSectionSubtitle: 'अपनी ज़रूरत चुनें और परिवार के सदस्य को भेजें।',
    askHelpOptions: [
      {
        id: 'help-call',
        label: 'फुरसत मिलने पर मुझे कॉल करें',
        message: 'नमस्ते, जब समय मिले तो कृपया मुझे कॉल कर लें। मुझे आपसे बात करनी है।',
      },
      {
        id: 'help-bill',
        label: 'बिजली या पानी का बिल भरना है',
        message: 'नमस्ते, क्या आप मेरा बिजली या पानी का बिल देखने और भरने में मदद कर सकते हैं?',
      },
      {
        id: 'help-phone',
        label: 'फ़ोन पर आया संदेश समझाएं',
        message: 'नमस्ते, मेरे फ़ोन पर एक संदेश आया है। कृपया देखकर बताएं कि यह सही है या नहीं।',
      },
      {
        id: 'help-meds',
        label: 'दवाई खत्म हो रही है, मंगवानी है',
        message: 'नमस्ते, मेरी कुछ दवाइयाँ खत्म होने वाली हैं। कृपया नई दवाई मंगवाने में मदद करें।',
      },
    ],
    sendWhatsAppBtn: 'व्हाट्सएप से भेजें',
    sendSmsBtn: 'संदेश (SMS) भेजें',
    copyMessageBtn: 'संदेश कॉपी करें',
    copiedFeedback: 'संदेश कॉपी हो गया',
    callNowBtn: 'अभी कॉल करें',
    addFamilyBtn: 'नया सदस्य जोड़ें',
    addFamilyTitle: 'परिवार का सदस्य जोड़ें (बहुत आसान)',
    nameLabel: 'पूरा नाम',
    relationLabel: 'रिश्ता (जैसे: बेटा, बेटी, पड़ोसी)',
    phoneLabel: 'फ़ोन नंबर',
    saveContactBtn: 'संपर्क सहेजें',
    cancelBtn: 'रद्द करें',
    recentRequestsTitle: 'हाल ही में भेजे गए मदद के संदेश',
    primaryEmergencyTag: 'मुख्य आपातकालीन संपर्क',
    setPrimaryEmergencyBtn: 'आपातकालीन संपर्क बनाएं',
    emergencyPageTitle: 'आपातकालीन संपर्क शॉर्टकट',
    emergencyPageSubtitle: 'तुरंत मदद के लिए एक क्लिक में कॉल करें। घबराएं नहीं, मदद तुरंत उपलब्ध है।',
    triggerSosTitle: 'मुख्य संपर्क को तुरंत SOS अलर्ट भेजें',
    triggerSosDesc: 'आपके मुख्य पारिवारिक संपर्क के लिए तुरंत संदेश और कॉल नंबर तैयार करता है।',
    triggerSosBtn: 'आपातकालीन अलर्ट भेजें',
    sosSentTitle: 'आपातकालीन अलर्ट तैयार है — अभी कॉल या SMS करें',
    sosSentDesc: 'आपका ज़रूरी संदेश तैयार है। तुरंत बात करने के लिए नीचे कॉल या SMS दबाएं।',
    sosResetBtn: 'अलर्ट बंद करें',
    personalEmergencyTitle: 'आपके सहेजे गए आपातकालीन नंबर',
    nationalHelplinesTitle: 'सरकारी आपातकालीन हेल्पलाइन नंबर',
    medicinesPageTitle: 'आज की दवाई समय-सारणी',
    medicinesPageSubtitle: 'दवाई लेने के बाद बड़ा हरा बटन दबाएं।',
    markTakenBtn: 'दवाई ले ली',
    takenDoneBtn: 'आज की दवाई हो गई',
    addMedicineBtn: 'नई दवाई जोड़ें',
    medicineNameLabel: 'दवाई का नाम',
    medicineDoseLabel: 'कब लेनी है (जैसे: खाने के बाद 1 गोली)',
    medicineSlotLabel: 'समय चुनें',
    slotMorning: 'सुबह',
    slotAfternoon: 'दोपहर',
    slotNight: 'रात',
    servicesPageTitle: 'रोज़मर्रा की सेवाएं और सरल मदद',
    servicesPageSubtitle: 'बिना किसी कठिन लॉगिन के रोज़मर्रा के कामों की आसान जानकारी।',
    askFamilyHelpServiceBtn: 'परिवार से यह काम करवाएं',
    callHelplineBtn: 'हेल्पलाइन पर कॉल करें',
    groceryChecklistTitle: 'दैनिक राशन की त्वरित सूची',
    groceryItems: ['दूध (1 लीटर)', 'ताज़ा फल', 'सब्ज़ियाँ', 'आटा / ब्रेड', 'चाय और चीनी', 'पीने का पानी'],
    sendGroceryListBtn: 'चुनी हुई सूची परिवार को भेजें',
  },
};

export const VOICE_EXAMPLES: Record<Language, string[]> = {
  en: ['Call Rohan', 'Today’s Medicine', 'Emergency 108', 'Electricity Bill', 'Family Help'],
  hi: ['रोहन को कॉल करें', 'आज की दवाई', 'आपातकाल 108', 'बिजली का बिल', 'परिवार मदद'],
};
