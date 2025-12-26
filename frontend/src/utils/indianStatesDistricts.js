// Indian States and Districts Data
export const indianStates = [
  { code: 'AP', name: 'Andhra Pradesh', nameHi: 'आंध्र प्रदेश' },
  { code: 'AR', name: 'Arunachal Pradesh', nameHi: 'अरुणाचल प्रदेश' },
  { code: 'AS', name: 'Assam', nameHi: 'असम' },
  { code: 'BR', name: 'Bihar', nameHi: 'बिहार' },
  { code: 'CT', name: 'Chhattisgarh', nameHi: 'छत्तीसगढ़' },
  { code: 'GA', name: 'Goa', nameHi: 'गोआ' },
  { code: 'GJ', name: 'Gujarat', nameHi: 'गुजरात' },
  { code: 'HR', name: 'Haryana', nameHi: 'हरियाणा' },
  { code: 'HP', name: 'Himachal Pradesh', nameHi: 'हिमाचल प्रदेश' },
  { code: 'JK', name: 'Jammu and Kashmir', nameHi: 'जम्मू और कश्मीर' },
  { code: 'JH', name: 'Jharkhand', nameHi: 'झारखंड' },
  { code: 'KA', name: 'Karnataka', nameHi: 'कर्नाटक' },
  { code: 'KL', name: 'Kerala', nameHi: 'केरल' },
  { code: 'MP', name: 'Madhya Pradesh', nameHi: 'मध्य प्रदेश' },
  { code: 'MH', name: 'Maharashtra', nameHi: 'महाराष्ट्र' },
  { code: 'MN', name: 'Manipur', nameHi: 'मणिपुर' },
  { code: 'ML', name: 'Meghalaya', nameHi: 'मेघालय' },
  { code: 'MZ', name: 'Mizoram', nameHi: 'मिजोरम' },
  { code: 'NL', name: 'Nagaland', nameHi: 'नागालैंड' },
  { code: 'OR', name: 'Odisha', nameHi: 'ओडिशा' },
  { code: 'PB', name: 'Punjab', nameHi: 'पंजाब' },
  { code: 'RJ', name: 'Rajasthan', nameHi: 'राजस्थान' },
  { code: 'SK', name: 'Sikkim', nameHi: 'सिक्किम' },
  { code: 'TN', name: 'Tamil Nadu', nameHi: 'तमिलनाडु' },
  { code: 'TG', name: 'Telangana', nameHi: 'तेलंगाना' },
  { code: 'TR', name: 'Tripura', nameHi: 'त्रिपुरा' },
  { code: 'UP', name: 'Uttar Pradesh', nameHi: 'उत्तर प्रदेश' },
  { code: 'UT', name: 'Uttarakhand', nameHi: 'उत्तराखंड' },
  { code: 'WB', name: 'West Bengal', nameHi: 'पश्चिम बंगाल' },
  { code: 'AN', name: 'Andaman and Nicobar Islands', nameHi: 'अंडमान और निकोबार द्वीप समूह' },
  { code: 'CH', name: 'Chandigarh', nameHi: 'चंडीगढ़' },
  { code: 'DN', name: 'Dadra and Nagar Haveli and Daman and Diu', nameHi: 'दादरा और नगर हवेली और दमन और दीव' },
  { code: 'DL', name: 'Delhi', nameHi: 'दिल्ली' },
  { code: 'LD', name: 'Lakshadweep', nameHi: 'लक्षद्वीप' },
  { code: 'PY', name: 'Puducherry', nameHi: 'पुडुचेरी' }
];

// Districts for major states (sample - you can expand this)
export const districtsByState = {
  'MH': [ // Maharashtra
    { name: 'Mumbai', nameHi: 'मुंबई' },
    { name: 'Pune', nameHi: 'पुणे' },
    { name: 'Nagpur', nameHi: 'नागपुर' },
    { name: 'Nashik', nameHi: 'नासिक' },
    { name: 'Aurangabad', nameHi: 'औरंगाबाद' },
    { name: 'Solapur', nameHi: 'सोलापुर' },
    { name: 'Thane', nameHi: 'ठाणे' },
    { name: 'Kolhapur', nameHi: 'कोल्हापुर' },
    { name: 'Sangli', nameHi: 'सांगली' },
    { name: 'Satara', nameHi: 'सतारा' }
  ],
  'UP': [ // Uttar Pradesh
    { name: 'Lucknow', nameHi: 'लखनऊ' },
    { name: 'Kanpur', nameHi: 'कानपुर' },
    { name: 'Agra', nameHi: 'आगरा' },
    { name: 'Varanasi', nameHi: 'वाराणसी' },
    { name: 'Allahabad', nameHi: 'इलाहाबाद' },
    { name: 'Meerut', nameHi: 'मेरठ' },
    { name: 'Ghaziabad', nameHi: 'गाजियाबाद' },
    { name: 'Noida', nameHi: 'नोएडा' },
    { name: 'Bareilly', nameHi: 'बरेली' },
    { name: 'Aligarh', nameHi: 'अलीगढ़' }
  ],
  'BR': [ // Bihar
    { name: 'Patna', nameHi: 'पटना' },
    { name: 'Gaya', nameHi: 'गया' },
    { name: 'Bhagalpur', nameHi: 'भागलपुर' },
    { name: 'Muzaffarpur', nameHi: 'मुजफ्फरपुर' },
    { name: 'Purnia', nameHi: 'पूर्णिया' },
    { name: 'Darbhanga', nameHi: 'दरभंगा' },
    { name: 'Saran', nameHi: 'सारण' },
    { name: 'Siwan', nameHi: 'सिवान' },
    { name: 'Vaishali', nameHi: 'वैशाली' },
    { name: 'Samastipur', nameHi: 'समस्तीपुर' }
  ],
  'WB': [ // West Bengal
    { name: 'Kolkata', nameHi: 'कोलकाता' },
    { name: 'Howrah', nameHi: 'हावड़ा' },
    { name: 'Hooghly', nameHi: 'हुगली' },
    { name: 'Bardhaman', nameHi: 'बर्धमान' },
    { name: 'Nadia', nameHi: 'नदिया' },
    { name: 'Murshidabad', nameHi: 'मुर्शिदाबाद' },
    { name: 'Malda', nameHi: 'मालदा' },
    { name: 'Jalpaiguri', nameHi: 'जलपाईगुड़ी' },
    { name: 'Darjeeling', nameHi: 'दार्जिलिंग' },
    { name: 'Bankura', nameHi: 'बांकुड़ा' }
  ],
  'MP': [ // Madhya Pradesh
    { name: 'Bhopal', nameHi: 'भोपाल' },
    { name: 'Indore', nameHi: 'इंदौर' },
    { name: 'Gwalior', nameHi: 'ग्वालियर' },
    { name: 'Jabalpur', nameHi: 'जबलपुर' },
    { name: 'Ujjain', nameHi: 'उज्जैन' },
    { name: 'Sagar', nameHi: 'सागर' },
    { name: 'Ratlam', nameHi: 'रतलाम' },
    { name: 'Dewas', nameHi: 'देवास' },
    { name: 'Satna', nameHi: 'सतना' },
    { name: 'Rewa', nameHi: 'रीवा' }
  ],
  'TN': [ // Tamil Nadu
    { name: 'Chennai', nameHi: 'चेन्नई' },
    { name: 'Coimbatore', nameHi: 'कोयंबटूर' },
    { name: 'Madurai', nameHi: 'मदुरै' },
    { name: 'Tiruchirappalli', nameHi: 'तिरुचिरापल्ली' },
    { name: 'Salem', nameHi: 'सेलम' },
    { name: 'Tirunelveli', nameHi: 'तिरुनेलवेली' },
    { name: 'Erode', nameHi: 'ईरोड' },
    { name: 'Vellore', nameHi: 'वेल्लोर' },
    { name: 'Thanjavur', nameHi: 'थंजावुर' },
    { name: 'Dindigul', nameHi: 'दिंडीगुल' }
  ],
  'GJ': [ // Gujarat
    { name: 'Ahmedabad', nameHi: 'अहमदाबाद' },
    { name: 'Surat', nameHi: 'सूरत' },
    { name: 'Vadodara', nameHi: 'वडोदरा' },
    { name: 'Rajkot', nameHi: 'राजकोट' },
    { name: 'Bhavnagar', nameHi: 'भावनगर' },
    { name: 'Jamnagar', nameHi: 'जामनगर' },
    { name: 'Gandhinagar', nameHi: 'गांधीनगर' },
    { name: 'Anand', nameHi: 'आनंद' },
    { name: 'Mehsana', nameHi: 'मेहसाणा' },
    { name: 'Bharuch', nameHi: 'भरूच' }
  ],
  'KA': [ // Karnataka
    { name: 'Bangalore', nameHi: 'बैंगलोर' },
    { name: 'Mysore', nameHi: 'मैसूर' },
    { name: 'Hubli', nameHi: 'हुबली' },
    { name: 'Mangalore', nameHi: 'मंगलौर' },
    { name: 'Belgaum', nameHi: 'बेलगाम' },
    { name: 'Gulbarga', nameHi: 'गुलबर्गा' },
    { name: 'Davangere', nameHi: 'दावणगेरे' },
    { name: 'Shimoga', nameHi: 'शिमोगा' },
    { name: 'Tumkur', nameHi: 'तुमकुर' },
    { name: 'Raichur', nameHi: 'रायचूर' }
  ],
  'RJ': [ // Rajasthan
    { name: 'Jaipur', nameHi: 'जयपुर' },
    { name: 'Jodhpur', nameHi: 'जोधपुर' },
    { name: 'Kota', nameHi: 'कोटा' },
    { name: 'Bikaner', nameHi: 'बीकानेर' },
    { name: 'Ajmer', nameHi: 'अजमेर' },
    { name: 'Udaipur', nameHi: 'उदयपुर' },
    { name: 'Bhilwara', nameHi: 'भीलवाड़ा' },
    { name: 'Alwar', nameHi: 'अलवर' },
    { name: 'Bharatpur', nameHi: 'भरतपुर' },
    { name: 'Sikar', nameHi: 'सीकर' }
  ],
  'AP': [ // Andhra Pradesh
    { name: 'Visakhapatnam', nameHi: 'विशाखापत्तनम' },
    { name: 'Vijayawada', nameHi: 'विजयवाड़ा' },
    { name: 'Guntur', nameHi: 'गुंटूर' },
    { name: 'Nellore', nameHi: 'नेल्लोर' },
    { name: 'Kurnool', nameHi: 'कुर्नूल' },
    { name: 'Rajahmundry', nameHi: 'राजमुंदरी' },
    { name: 'Tirupati', nameHi: 'तिरुपति' },
    { name: 'Kakinada', nameHi: 'काकीनाडा' },
    { name: 'Anantapur', nameHi: 'अनंतपुर' },
    { name: 'Kadapa', nameHi: 'कडपा' }
  ],
  'PB': [ // Punjab
    { name: 'Ludhiana', nameHi: 'लुधियाना' },
    { name: 'Amritsar', nameHi: 'अमृतसर' },
    { name: 'Jalandhar', nameHi: 'जालंधर' },
    { name: 'Patiala', nameHi: 'पटियाला' },
    { name: 'Bathinda', nameHi: 'बठिंडा' },
    { name: 'Hoshiarpur', nameHi: 'होशियारपुर' },
    { name: 'Mohali', nameHi: 'मोहाली' },
    { name: 'Firozpur', nameHi: 'फिरोजपुर' },
    { name: 'Muktsar', nameHi: 'मुक्तसर' },
    { name: 'Sangrur', nameHi: 'संगरूर' }
  ],
  'HR': [ // Haryana
    { name: 'Gurgaon', nameHi: 'गुरुग्राम' },
    { name: 'Faridabad', nameHi: 'फरीदाबाद' },
    { name: 'Panipat', nameHi: 'पानीपत' },
    { name: 'Ambala', nameHi: 'अंबाला' },
    { name: 'Yamunanagar', nameHi: 'यमुनानगर' },
    { name: 'Rohtak', nameHi: 'रोहतक' },
    { name: 'Hisar', nameHi: 'हिसार' },
    { name: 'Karnal', nameHi: 'करनाल' },
    { name: 'Sonipat', nameHi: 'सोनीपत' },
    { name: 'Panchkula', nameHi: 'पंचकुला' }
  ],
  'OR': [ // Odisha
    { name: 'Bhubaneswar', nameHi: 'भुवनेश्वर' },
    { name: 'Cuttack', nameHi: 'कटक' },
    { name: 'Rourkela', nameHi: 'राउरकेला' },
    { name: 'Berhampur', nameHi: 'बेरहामपुर' },
    { name: 'Sambalpur', nameHi: 'संबलपुर' },
    { name: 'Puri', nameHi: 'पुरी' },
    { name: 'Balasore', nameHi: 'बालासोर' },
    { name: 'Bhadrak', nameHi: 'भद्रक' },
    { name: 'Baripada', nameHi: 'बारीपदा' },
    { name: 'Jharsuguda', nameHi: 'झारसुगुड़ा' }
  ],
  'KL': [ // Kerala
    { name: 'Thiruvananthapuram', nameHi: 'तिरुवनंतपुरम' },
    { name: 'Kochi', nameHi: 'कोच्चि' },
    { name: 'Kozhikode', nameHi: 'कोझिकोड' },
    { name: 'Thrissur', nameHi: 'त्रिशूर' },
    { name: 'Kollam', nameHi: 'कोल्लम' },
    { name: 'Alappuzha', nameHi: 'अलप्पुझा' },
    { name: 'Kannur', nameHi: 'कन्नूर' },
    { name: 'Kottayam', nameHi: 'कोट्टायम' },
    { name: 'Palakkad', nameHi: 'पालक्कड़' },
    { name: 'Malappuram', nameHi: 'मलप्पुरम' }
  ],
  'AS': [ // Assam
    { name: 'Guwahati', nameHi: 'गुवाहाटी' },
    { name: 'Silchar', nameHi: 'सिलचर' },
    { name: 'Dibrugarh', nameHi: 'डिब्रूगढ़' },
    { name: 'Jorhat', nameHi: 'जोरहाट' },
    { name: 'Nagaon', nameHi: 'नगांव' },
    { name: 'Tinsukia', nameHi: 'तिनसुकिया' },
    { name: 'Tezpur', nameHi: 'तेजपुर' },
    { name: 'Barpeta', nameHi: 'बरपेटा' },
    { name: 'Goalpara', nameHi: 'गोआलपारा' },
    { name: 'Dhubri', nameHi: 'धुबरी' }
  ],
  'CT': [ // Chhattisgarh
    { name: 'Raipur', nameHi: 'रायपुर' },
    { name: 'Bhilai', nameHi: 'भिलाई' },
    { name: 'Bilaspur', nameHi: 'बिलासपुर' },
    { name: 'Durg', nameHi: 'दुर्ग' },
    { name: 'Korba', nameHi: 'कोरबा' },
    { name: 'Raigarh', nameHi: 'रायगढ़' },
    { name: 'Jagdalpur', nameHi: 'जगदलपुर' },
    { name: 'Ambikapur', nameHi: 'अंबिकापुर' },
    { name: 'Dhamtari', nameHi: 'धमतरी' },
    { name: 'Rajnandgaon', nameHi: 'राजनांदगांव' }
  ],
  'JH': [ // Jharkhand
    { name: 'Ranchi', nameHi: 'रांची' },
    { name: 'Jamshedpur', nameHi: 'जमशेदपुर' },
    { name: 'Dhanbad', nameHi: 'धनबाद' },
    { name: 'Bokaro', nameHi: 'बोकारो' },
    { name: 'Hazaribagh', nameHi: 'हजारीबाग' },
    { name: 'Deoghar', nameHi: 'देवघर' },
    { name: 'Giridih', nameHi: 'गिरीडीह' },
    { name: 'Palamu', nameHi: 'पलामू' },
    { name: 'Sahibganj', nameHi: 'साहिबगंज' },
    { name: 'Dumka', nameHi: 'दुमका' }
  ],
  'TG': [ // Telangana
    { name: 'Hyderabad', nameHi: 'हैदराबाद' },
    { name: 'Warangal', nameHi: 'वारंगल' },
    { name: 'Nizamabad', nameHi: 'निजामाबाद' },
    { name: 'Karimnagar', nameHi: 'करीमनगर' },
    { name: 'Khammam', nameHi: 'खम्मम' },
    { name: 'Mahbubnagar', nameHi: 'महबूबनगर' },
    { name: 'Nalgonda', nameHi: 'नालगोंडा' },
    { name: 'Adilabad', nameHi: 'आदिलाबाद' },
    { name: 'Medak', nameHi: 'मेदक' },
    { name: 'Rangareddy', nameHi: 'रंगारेड्डी' }
  ]
};

// Get districts for a state
export const getDistrictsByState = (stateCode) => {
  return districtsByState[stateCode] || [];
};

// Get state by code
export const getStateByCode = (stateCode) => {
  return indianStates.find(state => state.code === stateCode);
};

