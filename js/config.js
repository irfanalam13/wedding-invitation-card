const INVITE = Object.freeze({
  language: "en",
  theme: "rose-wine",
  opening: "book",
  developedBy: "Irfan Alam bin Nesarul Haque",
  monogram: "AZ",
  formalIntro: "We request the honour of your presence",
  dressGuide: "Formal attire in wine, gold, emerald or ivory",
  transport: "Complimentary guest shuttles depart from the Grand Hotel lobby at 3:45 PM.",
  accommodation: "Guest rooms are available at The Grand Hotel; quote “Ayaan & Zara” when booking.",
  mealNote: "A celebratory vegetarian and halal menu will be served.",
  contact: {
    whatsapp: "9779800000000",
    name: "Ayaan & Zara Family"
  },
  bismillahText: "بسم الله الرحمن الرحيم",
  blessingLine: "Together with their families",
  inviteLine: "joyfully invite you to celebrate their marriage",
  closingLine: "With love and gratitude",
  familyNames: "The Ahmed & Khan Families",
  couple: {
    groom: { name: "Ayaan Khan", fatherName: "Son of Mr. Imran Khan", motherName: "and Mrs. Sana Khan" },
    bride: { name: "Zara Ahmed", fatherName: "Daughter of Mr. Farhan Ahmed", motherName: "and Mrs. Hira Ahmed" }
  },
  nikah: {
    dateISO: "2027-03-20T16:30:00+05:45",
    timeLabel: "4:30 PM",
    venueName: "The Rosewood Garden",
    address: "123 Celebration Avenue, Kathmandu, Nepal",
    landmark: "The lake-facing garden entrance",
    mapsUrl: "https://maps.google.com/?q=Kathmandu%20Nepal"
  },
  events: [
    { id:"mehndi", name:"Mehndi", dateLabel:"18 March 2027", timeLabel:"6:00 PM", place:"Ahmed Residence", dressCode:"Ivory & Gold", colorHex:"#c9a24b", icon:"mehndi", description:"An evening of music, henna and family blessings.", enabled:true },
    { id:"mayun", name:"Mayun", dateLabel:"19 March 2027", timeLabel:"11:00 AM", place:"The Khan Courtyard", dressCode:"Sunflower Yellow", colorHex:"#e7b54a", icon:"mayun", description:"A joyful traditional gathering beneath the courtyard canopy.", enabled:true },
    { id:"nikah", name:"Nikah", dateLabel:"20 March 2027", timeLabel:"4:30 PM", place:"The Rosewood Garden", dressCode:"Formal Ivory & Wine", colorHex:"#6e1f2f", icon:"arch", description:"The ceremony, dua and exchange of vows.", enabled:true },
    { id:"rukhsati", name:"Rukhsati", dateLabel:"20 March 2027", timeLabel:"8:30 PM", place:"The Rosewood Garden", dressCode:"Evening Elegance", colorHex:"#a86e75", icon:"bouquet", description:"A heartfelt farewell and evening celebration.", enabled:true }
  ],
  walima: { dateLabel:"21 March 2027", timeLabel:"7:00 PM", place:"The Grand Ballroom", dressCode:"Wine & Champagne", menu:"A celebratory halal and vegetarian dinner" },
  photos: [
    { src:"assets/photos/photo-1.webp", caption:"The beginning of our story", alt:"Elegant wedding couple embracing outdoors" },
    { src:"assets/photos/photo-2.webp", caption:"Surrounded by family", alt:"Wedding celebration with family and flowers" },
    { src:"assets/photos/photo-3.webp", caption:"Joy in every detail", alt:"Elegant wedding table and floral decoration" },
    { src:"assets/photos/photo-4.webp", caption:"A promise for tomorrow", alt:"Romantic couple in warm sunset light" },
    { src:"assets/photos/photo-5.webp", caption:"With our favourite people", alt:"Wedding guests celebrating together" },
    { src:"assets/photos/photo-6.webp", caption:"The beginning of forever", alt:"Wedding rings and elegant white flowers" }
  ],
  music: { mode:"file", src:"assets/music/wedding-demo-6min.mp3", youtubeUrl:"", loop:true }
});

const STRINGS = Object.freeze({
  en: {
    dear:"Dear", rsvp:"Kindly Respond", rsvpIntro:"Please let the families know if you can join.",
    attending:"Insha'Allah, I will attend", decline:"Sorry, I cannot attend", guestCount:"Number of guests",
    decrease:"Decrease guest count", increase:"Increase guest count",
    tapToOpen:"Tap to open", saveTheDate:"Save the Date", addToCalendar:"Add to calendar",
    downloadIcs:"Download .ics", getDirections:"Get directions", copyAddress:"Copy address",
    copied:"Address copied", married:"The celebration has begun",
    festivities:"The Festivities", story:"Our Story", reception:"Walima",
    location:"Find Us", closing:"We can't wait to celebrate with you",
    previous:"Previous", next:"Next", close:"Close", loading:"Preparing your invitation"
  },
  ur: {
    dear:"محترم", rsvp:"جواب سے نوازیں", rsvpIntro:"برائے مہربانی بتائیں کہ آپ جشن میں شرکت کر سکیں گے۔",
    attending:"ان شاء اللہ، میں شرکت کروں گا/گی", decline:"معذرت، میں شرکت نہیں کر سکوں گا/گی", guestCount:"مہمانوں کی تعداد",
    decrease:"مہمان کم کریں", increase:"مہمان بڑھائیں",
    tapToOpen:"کھولنے کے لیے دبائیں", saveTheDate:"تاریخ محفوظ کریں", addToCalendar:"کیلنڈر میں شامل کریں",
    downloadIcs:"".concat(" .ics"), getDirections:"راستہ دیکھیں", copyAddress:"پتا کاپی کریں",
    copied:"پتا کاپی ہو گیا", married:"جشن شروع ہو چکا ہے",
    festivities:"تقاریب", story:"ہماری کہانی", reception:"ولیمہ",
    location:"ہمیں تلاش کریں", closing:"آپ کے ساتھ خوشی منانے کے منتظر ہیں",
    previous:"پچھلا", next:"اگلا", close:"بند کریں", loading:"دعوت تیار ہو رہی ہے"
  },
  hi: {
    dear:"प्रिय", rsvp:"कृपया जवाब दें", rsvpIntro:"कृपया बताएं कि आप उत्सव में शामिल हो पाएंगे।",
    attending:"इंशाअल्लाह, मैं उपस्थित रहूँगा/रहूँगी", decline:"क्षमा करें, मैं उपस्थित नहीं रह सकूँगा/सकूँगी", guestCount:"मेहमानों की संख्या",
    decrease:"मेहमान घटाएँ", increase:"मेहमान बढ़ाएँ",
    tapToOpen:"खोलने के लिए टैप करें", saveTheDate:"यह तारीख याद रखें", addToCalendar:"कैलेंडर में जोड़ें",
    downloadIcs:".ics डाउनलोड करें", getDirections:"दिशा-निर्देश", copyAddress:"पता कॉपी करें",
    copied:"पता कॉपी हो गया", married:"उत्सव शुरू हो चुका है",
    festivities:"उत्सव", story:"हमारी कहानी", reception:"वलीमा",
    location:"हमारा स्थल", closing:"आपके साथ खुशी मनाने के इंतजार में",
    previous:"पिछला", next:"अगला", close:"बंद करें", loading:"निमंत्रण तैयार हो रहा है"
  }
});
