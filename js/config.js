const INVITE = Object.freeze({
  language: "en",
  theme: "emerald-gold",
  opening: "curtain",
  developedBy: "Irfan Alam Bin Nesarul Haque",
  monogram: "WS",
  formalIntro: "We request the honour of your presence",
  contact: {
    name: "Haji Mohammad Abdullah and Maulana Mohammad Isa Miftahi",
    phoneNumbers: ["9805953515", "9804711663"]
  },
  bismillahText: "بسم الله الرحمن الرحيم",
  blessingLine: "Please grace the occasion with your presence and blessings",
  inviteLine: "joyfully invite you to our wedding celebration",
  closingLine: "With prayers and best wishes",
  familyNames: "The families of Shabina Khatun and Mohammad Waliullah Nomani",
  couple: {
    groom: {
      name: "Mohammad Waliullah Nomani",
      fatherName: "Son of Maulana Mohammad Tafazzul Hussain Miftahi",
      motherName: "",
      familyAddress: "Dakneshwari Municipality–5, Pato Bazaar, Saptari, Nepal"
    },
    bride: {
      name: "Shabina Khatun",
      fatherName: "Daughter of Hafiz Mohammad Mustafa Miyan",
      motherName: "",
      familyAddress: "Laxmipur Patari Rural Municipality–6, Sitapur, Siraha, Nepal"
    }
  },
  nikah: {
    dateISO: "2026-12-19T13:30:00+05:45",
    timeLabel: "1:30 PM",
    venueName: "Bride's family residence",
    address: "Sitapur, Laxmipur Patari Rural Municipality–6, Siraha, Nepal",
    landmark: "",
    mapsUrl: "https://maps.google.com/?q=Sitapur%2C+Laxmipur+Patari-6%2C+Siraha%2C+Nepal"
  },
  events: [
    { id:"milad", name:"Milad", dateLabel:"18 December 2026", timeLabel:"6:00 PM", place:"Sitapur, Siraha", colorHex:"#a88a4f", icon:"mehndi", description:"Milad gathering", enabled:true },
    { id:"nikah", name:"Nikah", dateLabel:"19 December 2026", timeLabel:"1:30 PM", place:"Bride's family residence, Sitapur", colorHex:"#40583f", icon:"arch", description:"Nikah ceremony", enabled:true }
  ],
  walima: { dateLabel:"19 December 2026", timeLabel:"2:00 PM", place:"Sitapur, Siraha" },
  photos: [
    { src:"assets/photos/photo-2.webp", caption:"Surrounded by family", alt:"Wedding celebration with family and flowers" },
    { src:"assets/photos/photo-3.webp", caption:"Joy in every detail", alt:"Elegant wedding table and floral decoration" },
    { src:"assets/photos/photo-4.webp", caption:"A promise for tomorrow", alt:"Romantic couple in warm sunset light" },
    { src:"assets/photos/photo-5.webp", caption:"With our favourite people", alt:"Wedding guests celebrating together" },
    { src:"assets/photos/photo-6.webp", caption:"The beginning of forever", alt:"Wedding rings and elegant white flowers" }
  ],
  music: { mode:"file", src:"assets/music/wedding-demo-6min.mpeg", youtubeUrl:"", loop:true }
});

const STRINGS = Object.freeze({
  en: {
    dear:"Dear",
    scratchPrompt:"Scratch to reveal", scratchHint:"Scratch to reveal our wedding time",
    scratchAria:"Scratch to reveal the wedding date and time", scratchRevealed:"Wedding date and time revealed",
    scratchUnavailable:"Your wedding date and time are shown below.",
    openingHint:"A celebration begins with a gentle touch",
    tapToOpen:"Tap to open", saveTheDate:"Save the Date", addToCalendar:"Add to calendar",
    downloadIcs:"Download .ics", getDirections:"Get directions", copyAddress:"Copy address",
    copied:"Address copied", married:"The celebration has begun",
    festivities:"Wedding events", reception:"Dawat Pritibhoj",
    location:"Find Us", closing:"We can't wait to celebrate with you",
    previous:"Previous", next:"Next", close:"Close", loading:"Preparing your invitation"
  },
  ur: {
    dear:"محترم",
    scratchPrompt:"وقت دیکھنے کے لیے کھرچیں", scratchHint:"شادی کا وقت دیکھنے کے لیے کھرچیں",
    scratchAria:"شادی کی تاریخ اور وقت دیکھنے کے لیے کھرچیں", scratchRevealed:"شادی کی تاریخ اور وقت ظاہر ہو گئے",
    scratchUnavailable:"شادی کی تاریخ اور وقت نیچے دکھائے گئے ہیں۔",
    openingHint:"ایک نرم لمس سے خوشی کی تقریب شروع ہوتی ہے",
    tapToOpen:"کھولنے کے لیے دبائیں", saveTheDate:"تاریخ محفوظ کریں", addToCalendar:"کیلنڈر میں شامل کریں",
    downloadIcs:"".concat(" .ics"), getDirections:"راستہ دیکھیں", copyAddress:"پتا کاپی کریں",
    copied:"پتا کاپی ہو گیا", married:"جشن شروع ہو چکا ہے",
    festivities:"تقاریب", reception:"Dawat Pritibhoj",
    location:"ہمیں تلاش کریں", closing:"آپ کے ساتھ خوشی منانے کے منتظر ہیں",
    previous:"پچھلا", next:"اگلا", close:"بند کریں", loading:"دعوت تیار ہو رہی ہے"
  },
  hi: {
    dear:"प्रिय",
    scratchPrompt:"देखने के लिए खुरचें", scratchHint:"शादी का समय देखने के लिए खुरचें",
    scratchAria:"शादी की तारीख और समय देखने के लिए खुरचें", scratchRevealed:"शादी की तारीख और समय दिख गए",
    scratchUnavailable:"शादी की तारीख और समय नीचे दिए गए हैं।",
    openingHint:"एक कोमल स्पर्श से उत्सव की शुरुआत होती है",
    tapToOpen:"खोलने के लिए टैप करें", saveTheDate:"यह तारीख याद रखें", addToCalendar:"कैलेंडर में जोड़ें",
    downloadIcs:".ics डाउनलोड करें", getDirections:"दिशा-निर्देश", copyAddress:"पता कॉपी करें",
    copied:"पता कॉपी हो गया", married:"उत्सव शुरू हो चुका है",
    festivities:"विवाह कार्यक्रम", reception:"दावत प्रीतिभोज",
    location:"हमारा स्थल", closing:"आपके साथ खुशी मनाने के इंतजार में",
    previous:"पिछला", next:"अगला", close:"बंद करें", loading:"निमंत्रण तैयार हो रहा है"
  }
});
