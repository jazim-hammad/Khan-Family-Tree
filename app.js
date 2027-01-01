const FOCUS_ID = "jazim-hammad-khan";
const ROOT_ID = "nathay-khan";

const branchLabels = {
  root: "Founding line",
  sharif: "Mohammad Sharif Khan branch",
  razia: "Razia Sultana branch",
  basheer: "Mohammad Bashir Khan branch",
  zakiya: "Zakiya Sultana branch",
  naseer: "Naseer Khan branch",
  qureshi: "Abdul Ghani's Qureshi family",
  partner: "Family by marriage",
};

const familyLineById = {
  "samina": "Ali family",
  "saba-hameed": "Hameed family",
  "huma-hameed": "Hameed family",
  "lalarukh-hameed": "Hameed family",
  "bushra-hamid": "Hameed family",
  "umair-hameed": "Hameed family",
  "syed-pervaiz-shafi": "Shafi family",
  "waseem-abbas": "Abbas family",
  "meesha-shafi": "Shafi family",
  "faris-shafi": "Shafi family",
  "mahmood-rahman": "Rahman family",
  "irfan-naheed": "Ali family",
  "marwareed-rehman": "Qazi family",
  "warisha-rehman": "Qazi family",
  "arooj-yousef": "Khalid family",
  "eesha-yousef": "Khalid family",
  "wania-yousef": "Khalid family",
  "yahya-usman": "Khalid family",
  "haris-jamil": "Khalid family",
  "hamis-jamil": "Khalid family",
  "ajwa-khawar": "Qazi family",
  "lajna-khawar": "Qazi family",
  "mahad-rehan": "Qazi family",
  "ayesha-nasir": "Qazi family",
  "dania-nasir": "Qazi family",
  "zahra-nasir": "Qazi family",
  "noor-nasir": "Qazi family",
  "qazi-abdul-aziz": "Qazi family",
  "mirza-abdul-hameed": "Mirza family",
  "mirza-abdul-majeed": "Mirza family",
  "deeba-firasat": "Qureshi family",
  "babar-firasat": "Qureshi family",
  "anum-firasat": "Qureshi family",
  "shahzad-naeem": "Qureshi family",
  "shahid-qudsia": "Qureshi family",
  "raheela-naveed": "Qureshi family",
  "naveed-raheela": "Qureshi family",
  "nabiha-naveed": "Qureshi family",
  "ibrahim-naveed": "Qureshi family",
  "khurram-shahid": "Qureshi family",
  "seemab-latif": "Qureshi family",
  "latif-seemab": "Qureshi family",
  "ayesha-wajahat": "Qureshi family",
  "wajahat-ayesha": "Qureshi family",
  "samina-abid": "Qureshi family",
  "wajahat-samim": "Qureshi family",
  "samahat-samim": "Qureshi family",
  "maria-samim": "Qureshi family",
  "saleh-wajahat": "Qureshi family",
  "tahir-iqbal": "Qureshi family",
  "haroon-tahir": "Qureshi family",
  "sumera-tahir": "Qureshi family",
  "ufaira-tahir": "Qureshi family",
  "maryam-tahir": "Qureshi family",
  "sarah-waseem": "Qureshi family",
  "eesha-waseem": "Qureshi family",
  "ahmed-shehroz-qureshi": "Qureshi family",
  "sajid-afia": "Qureshi family",
  "saleha-naeem": "Qureshi family",
  "gul-sajid": "Qureshi family",
  "ramzan-bibi": "Qureshi family",
  "hameed-akhtar": "Khan family",
  "abdullah-fatima": "Hashmi family",
  "musa-khan": "Khalid family",
  "muhib-imran": "Khalid family",
  "munzir-imran": "Khalid family",
  "delara-khan": "Khalid family",
  "danish-bilquees": "Qureshi family",
  "abdul-aziz-siddique": "Qureshi family",
  "safoora-begum": "Qureshi family",
  "abdul-majeed-qureshi": "Qureshi family",
  "bashir-ahmed-qureshi": "Qureshi family",
  "bilquees-abdul-ghani": "Qureshi family",
  "shafeeque-ahmed-qureshi": "Qureshi family",
  "jahan-ara-aziz-siddique": "Qureshi family",
  "hurmat-bano": "Qureshi family",
  "alia-bashir-ahmed-qureshi": "Qureshi family",
  "samahat-bashir-ahmed-qureshi": "Qureshi family",
  "qudsia-bashir-ahmed-qureshi": "Qureshi family",
  "abid-bashir-ahmed-qureshi": "Qureshi family",
  "sadia-bashir-ahmed-qureshi": "Qureshi family",
  "tahir-waseem-qureshi": "Qureshi family",
  "afia-bashir-ahmed-qureshi": "Qureshi family",
  "firasat-bashir-ahmed-qureshi": "Qureshi family",
  "nathay-khan": "Khan family",
  "wazeer-begum": "Khan family",
  "mohammad-sharif-khan": "Khan family",
  "razia-sultana": "Khan family",
  "mohammad-basheer-khan": "Khan family",
  "iqbal-begum": "Khan family",
  "zakiya-sultana": "Khan family",
  "naseer-khan": "Khan family",
  "dr-arshad-khan": "Khan family",
  "mohammad-ashraf": "Khan family",
  "sadia": "Khan family",
  "asifa": "Khan family",
  "shakeela": "Khan family",
  "fouzia": "Khan family",
  "amjad-pervaiz-khan": "Khan family",
  "tahira-ilyas": "Khan family",
  "nasira-zia": "Khan family",
  "tehsin-afza": "Khan family",
  "anjum": "Khan family",
  "hammad-amjad-khan": "Khan family",
  "farjad-amjad-khan": "Khan family",
  "atika-amjad": "Khan family",
  "arshia-amjad": "Khan family",
  "samiha-amjad": "Khan family",
  "azhar-iqbal-khan": "Khan family",
  "rashida-hameed": "Khan family",
  "farina-azhar-khan": "Khan family",
  "saad-azhar-khan": "Khan family",
  "tehmina-azhar-khan": "Khan family",
  "raziqa-azhar-khan": "Khan family",
  "jawad-azhar-khan": "Khan family",
  "aleeza-noor": "Khan family",
  "jazim-hammad-khan": "Khan family",
  "azlan-hammad": "Khan family",
  "mohammad-essa-farjad-khan": "Khan family",
  "mohammad-zakariyya-farjad-khan": "Khan family",
  "gulrez-khan": "Khan family",
  "nuzat-khan": "Khan family",
  "faisal-khan": "Khan family",
  "raheel-khan": "Khan family",

  "malik-taj-deen": "Malik family",
  "malik-salahuddin": "Malik family",
  "malik-ghayasuddin": "Malik family",
  "malik-ziauddin": "Malik family",
  "azra": "Malik family",
  "tahira": "Malik family",
  "shahida": "Malik family",
  "zahida": "Malik family",
  "qaisira": "Malik family",

  "hakim-ali": "Ali family",
  "muhammad-sadiq": "Ali family",
  "ameer-begum": "Ali family",
  "saeeda-begum": "Ali family",
  "nasir-ali": "Ali family",
  "rasheeda-begum": "Ali family",
  "abdul-ghani": "Qureshi family",
  "m-abid-ali": "Ali family",
  "m-jafer": "Ali family",
  "fareeda": "Ali family",
  "naheed-akhter": "Ali family",
  "rukhsana-kausar": "Ali family",
  "fakhara-parveen": "Ali family",
  "ghazala-parveen": "Ali family",
  "raheela-tabassum": "Ali family",
  "m-tariq": "Ali family",
  "sami-ul-haq": "Ali family",

  "dr-abdul-karim": "Qazi family",
  "dr-abdul-rehman": "Qazi family",
  "saima-karim": "Qazi family",
  "vanees-karim": "Qazi family",
  "sadaf-nazli": "Qazi family",
  "nasir-karim": "Qazi family",
  "abdul-aziz": "Qazi family",
  "hafsa-vanees": "Qazi family",
  "affan": "Qazi family",
  "shahmir": "Qazi family",

  "mohammad-khalid": "Khalid family",
  "shaila-khan": "Khalid family",
  "nudrat": "Khalid family",
  "imran-khalid": "Khalid family",
  "usman-khalid": "Khalid family",
  "nosheen-afza": "Khalid family",

  "faisal-bhatti": "Bhatti family",
  "imaan-bhatti": "Bhatti family",
  "sameen-bhatti": "Bhatti family",
  "aiza-bhatti": "Bhatti family",
  "zayan-bhatti": "Bhatti family",

  "nauman-qureshi": "Qureshi family",
  "mohammad-irfan-qureshi": "Qureshi family",
  "azaan": "Qureshi family",
  "inaya": "Qureshi family",
  "hannan": "Qureshi family",

  "talat-jameel-sohail": "Khan family",
  "tayaba": "Khan family",
  "madiha-sohail": "Khan family",
  "fahad-sohail": "Khan family",
  "sumbal-sohail": "Khan family",
  "zohaib-sohail": "Khan family",
  "uzair-sohail": "Khan family",
  "momin-khan": "Khan family",
  "zarwa-khan": "Khan family",
  "ashar-khan": "Khan family",
  "hamdan-khan": "Khan family",

  "basmah-athar": "Athar family",
  "khawar-aziz": "Aziz family",
  "rehan-ahmed": "Ahmed family",
  "halima-younes": "Younes family",
  "abdul-mueez": "Mueez family",
  "irum-fatima": "Fatima family",
  "shahzad-hashmi": "Hashmi family",
  "fatima-hashmi": "Hashmi family",
  "amjad-bilal-hashmi": "Hashmi family",
  "nafeesa-hashmi": "Hashmi family",
  "ghulam-fatima-hashmi": "Hashmi family",
  "syed-said-shah": "Shah family",
  "mohammad-saim": "Shah family",
  "mohammad-abdul-rehman-shah": "Shah family",
  "nazish-ijaz": "Ijaz family",
  "aavaiz-noor": "Khan family",
  "rijja-noor": "Khan family",
  "ayesha-noor-jawad": "Khan family",
  "maria-noor": "Khan family",
  "romaisa": "Khan family",
  "zoha": "Khan family",
  "fayaz": "Fayaz family",
  "subhan-madiha": "Fayaz family",
  "fatima-madiha": "Fayaz family",
  "inaam": "Inaam family",
  "khadija-sumbal": "Inaam family",
  "anabiya-afraima": "Inaam family",
};

const peopleList = [
  { id: "nathay-khan", name: "Nathay Khan", branch: "root", generation: 1 },
  { id: "wazeer-begum", name: "Nazeer Begum", branch: "root", generation: 1 },
  { id: "abdul-ghani", name: "Abdul Ghani", branch: "qureshi", generation: 1 },
  { id: "ramzan-bibi", name: "Ramzan Bibi", branch: "qureshi", generation: 1 },
  { id: "muhammad-sadiq", name: "Muhammad Sadiq", branch: "zakiya", generation: 1 },
  { id: "ameer-begum", name: "Ameer Begum", branch: "zakiya", generation: 1 },

  { id: "mohammad-sharif-khan", name: "Mohammad Sharif Khan", branch: "sharif", generation: 2 },
  { id: "razia-sultana", name: "Razia Sultana", branch: "razia", generation: 2 },
  { id: "malik-taj-deen", name: "Malik Taj Deen", branch: "partner", generation: 2 },
  { id: "mohammad-basheer-khan", name: "Mohammad Bashir Khan", branch: "basheer", generation: 2 },
  { id: "iqbal-begum", name: "Iqbal Begum", branch: "partner", generation: 2 },
  { id: "zakiya-sultana", name: "Zakiya Sultana", branch: "zakiya", generation: 2 },
  { id: "hakim-ali", name: "Hakam Ali", branch: "partner", generation: 2 },
  { id: "saeeda-begum", name: "Saeeda Begum", branch: "zakiya", generation: 2 },
  { id: "nasir-ali", name: "Nasir Ali", branch: "zakiya", generation: 2 },
  { id: "rasheeda-begum", name: "Rasheeda Begum", branch: "zakiya", generation: 2 },
  { id: "naseer-khan", name: "Naseer Khan", branch: "naseer", generation: 2 },
  { id: "fehmeeda", name: "Fehmeeda", branch: "partner", generation: 2 },

  { id: "dr-arshad-khan", name: "Dr. Arshad Khan", branch: "sharif", generation: 3 },
  { id: "jahan-ara", name: "Jahan Ara", branch: "partner", generation: 3 },
  { id: "mohammad-ashraf", name: "Mohammad Ashraf", branch: "sharif", generation: 3 },
  { id: "shamim", name: "Shamim", branch: "partner", generation: 3 },
  { id: "naaz", name: "Naaz", branch: "partner", generation: 3 },
  { id: "sadia", name: "Saadia Hameed", branch: "sharif", generation: 3 },
  { id: "hameed-akhtar", name: "Hameed Akhtar", branch: "partner", generation: 3 },
  { id: "asifa", name: "Asifa", branch: "sharif", generation: 3 },
  { id: "shakeela", name: "Shakeela", branch: "sharif", generation: 3 },
  { id: "fouzia", name: "Fouzia", branch: "sharif", generation: 3 },

  { id: "malik-salahuddin", name: "Malik Salahuddin", branch: "razia", generation: 3 },
  { id: "malik-ghayasuddin", name: "Malik Ghayasuddin", branch: "razia", generation: 3 },
  { id: "malik-ziauddin", name: "Malik Ziauddin", branch: "razia", generation: 3 },
  { id: "azra", name: "Azra", branch: "razia", generation: 3 },
  { id: "tahira", name: "Tahira", branch: "razia", generation: 3 },
  { id: "shahida", name: "Shahida", branch: "razia", generation: 3 },
  { id: "zahida", name: "Zahida", branch: "razia", generation: 3 },
  { id: "qaisira", name: "Qaisira", branch: "razia", generation: 3 },

  { id: "nasira-zia", name: "Nasira Zia", branch: "basheer", generation: 3 },
  { id: "dr-abdul-karim", name: "Dr. Abdul Karim", branch: "partner", generation: 3 },
  { id: "amjad-pervaiz-khan", name: "Amjad Pervaiz Khan", branch: "basheer", generation: 3, born: "15 May 1942" },
  { id: "tahira-ilyas", name: "Tahira Ilyas", branch: "partner", generation: 3, born: "1946" },
  { id: "tehsin-afza", name: "Tehsin Afza", branch: "basheer", generation: 3 },
  { id: "azhar-iqbal-khan", name: "Azhar Iqbal Khan", branch: "basheer", generation: 3 },
  { id: "rashida-hameed", name: "Rashida Azhar", branch: "partner", generation: 3 },
  { id: "talat-jameel-sohail", name: "Sohail Ahmed", branch: "basheer", generation: 3 },
  { id: "tayaba", name: "Tayyaba", branch: "partner", generation: 3 },
  { id: "anjum", name: "Anjum", branch: "basheer", generation: 3 },

  { id: "m-abid-ali", name: "M. Abid Ali", branch: "zakiya", generation: 3 },
  { id: "mohammad-khalid", name: "Mohammad Khalid", branch: "zakiya", generation: 3 },
  { id: "m-jafer", name: "M. Jafer", branch: "zakiya", generation: 3 },
  { id: "fareeda", name: "Fareeda", branch: "zakiya", generation: 3 },
  { id: "naheed-akhter", name: "Naheed Akhter", branch: "zakiya", generation: 3 },
  { id: "rukhsana-kausar", name: "Rukhsana Kausar", branch: "zakiya", generation: 3 },
  { id: "fakhara-parveen", name: "Fakhra Parveen", branch: "zakiya", generation: 3 },
  { id: "ghazala-parveen", name: "Ghazala Parveen", branch: "zakiya", generation: 3 },
  { id: "raheela-tabassum", name: "Raheela Tabassum", branch: "zakiya", generation: 3 },
  { id: "mohammad-irfan-qureshi", name: "Mohammad Irfan Qureshi", branch: "partner", generation: 3 },
  { id: "m-tariq", name: "M. Tariq", branch: "zakiya", generation: 3 },
  { id: "sami-ul-haq", name: "Sami-ul-Haq", branch: "zakiya", generation: 3 },

  { id: "gulrez-khan", name: "Gulrez Khan", branch: "naseer", generation: 3 },
  { id: "nuzat-khan", name: "Nuzat Khan", branch: "naseer", generation: 3 },
  { id: "faisal-khan", name: "Faisal Khan", branch: "naseer", generation: 3 },
  { id: "raheel-khan", name: "Raheel Khan", branch: "naseer", generation: 3 },

  { id: "dr-abdul-rehman", name: "Dr. Abdul Rehman", branch: "basheer", generation: 4 },
  { id: "saima-karim", name: "Saima Karim", branch: "basheer", generation: 4 },
  { id: "khawar-aziz", name: "Khawar Aziz", branch: "partner", generation: 4 },
  { id: "vanees-karim", name: "Vanees Karim", branch: "basheer", generation: 4 },
  { id: "sadaf-nazli", name: "Sadaf Nazli", branch: "basheer", generation: 4 },
  { id: "rehan-ahmed", name: "Rehan Ahmed", branch: "partner", generation: 4 },
  { id: "nasir-karim", name: "Nasir Karim", branch: "basheer", generation: 4 },
  { id: "halima-younes", name: "Halima Younes", branch: "partner", generation: 4 },

  { id: "hammad-amjad-khan", name: "Hammad Amjad Khan", branch: "basheer", generation: 4 },
  { id: "farjad-amjad-khan", name: "Farjad Amjad Khan", branch: "basheer", generation: 4 },
  { id: "saima-farjad", name: "Saima", branch: "partner", generation: 4 },
  { id: "atika-amjad", name: "Atika Amjad", branch: "basheer", generation: 4 },
  { id: "arshia-amjad", name: "Arshia Amjad", branch: "basheer", generation: 4 },
  { id: "faisal-bhatti", name: "Faisal Bhatti", branch: "partner", generation: 4 },
  { id: "samiha-amjad", name: "Samiha Amjad", branch: "basheer", generation: 4 },
  { id: "nauman-qureshi", name: "Nauman Qureshi", branch: "partner", generation: 4 },

  { id: "shaila-khan", name: "Shaila Khan", branch: "basheer", generation: 4 },
  { id: "nudrat", name: "Nudrat", branch: "basheer", generation: 4 },
  { id: "yousef", name: "Yousef", branch: "partner", generation: 4 },
  { id: "imran-khalid", name: "Imran Khalid", branch: "basheer", generation: 4 },
  { id: "samina", name: "Samina", branch: "zakiya", generation: 4 },
  { id: "musa-khan", name: "Musa Khan", branch: "basheer", generation: 5 },
  { id: "muhib-imran", name: "Muhib", branch: "basheer", generation: 5 },
  { id: "munzir-imran", name: "Munzir", branch: "basheer", generation: 5 },
  { id: "delara-khan", name: "Delara Khan", branch: "basheer", generation: 6 },
  { id: "usman-khalid", name: "Usman Khalid", branch: "basheer", generation: 4 },
  { id: "sumiera", name: "Sumiera", branch: "partner", generation: 4 },
  { id: "nosheen-afza", name: "Nosheen Afza", branch: "basheer", generation: 4 },
  { id: "jamil", name: "Jamil", branch: "partner", generation: 4 },

  { id: "farina-azhar-khan", name: "Farina Azhar Khan", branch: "basheer", generation: 4 },
  { id: "saad-azhar-khan", name: "Saad Azhar Khan", branch: "basheer", generation: 4 },
  { id: "irum-fatima", name: "Irum Fatima", branch: "partner", generation: 4 },
  { id: "tehmina-azhar-khan", name: "Tehmina Azhar Khan", branch: "basheer", generation: 4 },
  { id: "shahzad-hashmi", name: "Shahzad Hashmi", branch: "partner", generation: 4 },
  { id: "raziqa-azhar-khan", name: "Raziqa Azhar Khan", branch: "basheer", generation: 4 },
  { id: "syed-said-shah", name: "Syed Said Shah", branch: "partner", generation: 4 },
  { id: "jawad-azhar-khan", name: "Jawad Azhar Khan", branch: "basheer", generation: 4 },
  { id: "nazish-ijaz", name: "Nazish Ijaz", branch: "partner", generation: 4 },

  { id: "madiha-sohail", name: "Madiha Sohail Khan", branch: "basheer", generation: 4 },
  { id: "fayaz", name: "Fayaz", branch: "partner", generation: 4 },
  { id: "fahad-sohail", name: "Fahad Sohail", branch: "basheer", generation: 4 },
  { id: "sumbal-sohail", name: "Sumbal Sohail Khan", branch: "basheer", generation: 4 },
  { id: "inaam", name: "Inaam", branch: "partner", generation: 4 },
  { id: "zohaib-sohail", name: "Zohaib Sohail Khan", branch: "basheer", generation: 4 },
  { id: "rubina", name: "Rubina", branch: "partner", generation: 4 },
  { id: "uzair-sohail", name: "Uzair Sohail Khan", branch: "basheer", generation: 4 },
  { id: "afza-arif", name: "Afza Arif", branch: "partner", generation: 4 },

  { id: "abdul-aziz", name: "Abdul Aziz", branch: "basheer", generation: 5 },
  { id: "hafsa-vanees", name: "Hafsa Vanees", branch: "basheer", generation: 5 },
  { id: "abdul-mueez", name: "Abdul Moeez", branch: "partner", generation: 5 },
  { id: "affan", name: "Affan", branch: "basheer", generation: 5 },
  { id: "shahmir", name: "Shahmir", branch: "basheer", generation: 5 },

  { id: "mohammad-essa-farjad-khan", name: "Mohammad Essa Farjad Khan", branch: "basheer", generation: 5 },
  { id: "mohammad-zakariyya-farjad-khan", name: "Mohammad Zakariyya Farjad Khan", branch: "basheer", generation: 5 },

  { id: "aleeza-noor", name: "Aleeza Noor", branch: "basheer", generation: 5 },
  { id: "jazim-hammad-khan", name: "Jazim Hammad Khan", branch: "basheer", generation: 5, isFocus: true },
  { id: "basmah-athar", name: "Basmah Athar", branch: "partner", generation: 5 },
  { id: "azlan-hammad", name: "Azlan Hammad", branch: "basheer", generation: 5 },

  { id: "imaan-bhatti", name: "Imaan Bhatti", branch: "basheer", generation: 5 },
  { id: "sameen-bhatti", name: "Sameen Bhatti", branch: "basheer", generation: 5 },
  { id: "aiza-bhatti", name: "Aiza Bhatti", branch: "basheer", generation: 5 },
  { id: "zayan-bhatti", name: "Zayan Bhatti", branch: "basheer", generation: 5 },
  { id: "azaan", name: "Azaan", branch: "basheer", generation: 5 },
  { id: "inaya", name: "Inaya", branch: "basheer", generation: 5 },
  { id: "hannan", name: "Hannan", branch: "basheer", generation: 5 },

  { id: "aavaiz-noor", name: "Aavaiz Noor", branch: "basheer", generation: 5 },
  { id: "rijja-noor", name: "Rijja Noor", branch: "basheer", generation: 5 },
  { id: "fatima-hashmi", name: "Fatima Hashmi", branch: "basheer", generation: 5 },
  { id: "abdullah-fatima", name: "Abdullah", branch: "partner", generation: 5 },
  { id: "amjad-bilal-hashmi", name: "Amjad Bilal Hashmi", branch: "basheer", generation: 5 },
  { id: "nafeesa-hashmi", name: "Nafeesa Hashmi", branch: "basheer", generation: 5 },
  { id: "ghulam-fatima-hashmi", name: "Ghulam Fatima Hashmi", branch: "basheer", generation: 5 },
  { id: "mohammad-saim", name: "Mohammad Saim", branch: "basheer", generation: 5 },
  { id: "mohammad-abdul-rehman-shah", name: "Mohammad Abdul Rehman", branch: "basheer", generation: 5 },
  { id: "ayesha-noor-jawad", name: "Ayesha Noor", branch: "basheer", generation: 5 },
  { id: "maria-noor", name: "Maria Noor", branch: "basheer", generation: 5 },
  { id: "romaisa", name: "Romaisa", branch: "basheer", generation: 5 },
  { id: "zoha", name: "Zoha", branch: "basheer", generation: 5 },
  { id: "subhan-madiha", name: "Subhan", branch: "basheer", generation: 5 },
  { id: "fatima-madiha", name: "Fatima", branch: "basheer", generation: 5 },
  { id: "khadija-sumbal", name: "Khadija", branch: "basheer", generation: 5 },
  { id: "anabiya-afraima", name: "Anabiya Afraima", branch: "basheer", generation: 5 },
  { id: "momin-khan", name: "Momin Khan", branch: "basheer", generation: 5 },
  { id: "zarwa-khan", name: "Zarwa Khan", branch: "basheer", generation: 5 },
  { id: "ashar-khan", name: "Ashar Khan", branch: "basheer", generation: 5 },
  { id: "hamdan-khan", name: "Hamdan Khan", branch: "basheer", generation: 5 },

  // Abdul Ghani's family: relatives of both Iqbal Begum and Tahira Ilyas.
  { id: "abdul-aziz-siddique", name: "Abdul Aziz Siddique", branch: "qureshi", generation: 2 },
  { id: "safoora-begum", name: "Safoora Begum", branch: "qureshi", generation: 2 },
  { id: "abdul-majeed-qureshi", name: "Abdul Majeed Qureshi", branch: "qureshi", generation: 2 },
  { id: "bashir-ahmed-qureshi", name: "Bashir Ahmed Qureshi", branch: "qureshi", generation: 2 },
  { id: "bilquees-abdul-ghani", name: "Bilquees", branch: "qureshi", generation: 2 },
  { id: "danish-bilquees", name: "Danish", branch: "qureshi", generation: 3 },
  { id: "shafeeque-ahmed-qureshi", name: "Shafeeque Ahmed Qureshi", branch: "qureshi", generation: 2 },
  { id: "jahan-ara-aziz-siddique", name: "Jahan Ara", branch: "qureshi", generation: 2 },
  { id: "hurmat-bano", name: "Hurmat Bano", branch: "qureshi", generation: 2 },
  { id: "alia-bashir-ahmed-qureshi", name: "Alia", branch: "qureshi", generation: 3 },
  { id: "samahat-bashir-ahmed-qureshi", name: "Samahat", branch: "qureshi", generation: 3 },
  { id: "qudsia-bashir-ahmed-qureshi", name: "Qudsia", branch: "qureshi", generation: 3 },
  { id: "abid-bashir-ahmed-qureshi", name: "Abid Samim", branch: "qureshi", generation: 3 },
  { id: "sadia-bashir-ahmed-qureshi", name: "Sadia", branch: "qureshi", generation: 3 },
  { id: "tahir-waseem-qureshi", name: "Tahir Waseem", branch: "qureshi", generation: 3 },
  { id: "afia-bashir-ahmed-qureshi", name: "Afia", branch: "qureshi", generation: 3 },
  { id: "firasat-bashir-ahmed-qureshi", name: "Firasat Tanveer", branch: "qureshi", generation: 3 },

  // Added in update 12.
  { id: "saba-hameed", name: "Saba Hameed", branch: "sharif", generation: 4 },
  { id: "huma-hameed", name: "Huma Hameed", branch: "sharif", generation: 4 },
  { id: "lalarukh-hameed", name: "Lalarukh Hameed", branch: "sharif", generation: 4 },
  { id: "bushra-hamid", name: "Bushra Hamid", branch: "sharif", generation: 4 },
  { id: "umair-hameed", name: "Umair Hameed", branch: "sharif", generation: 4 },
  { id: "syed-pervaiz-shafi", name: "Syed Pervaiz Shafi", branch: "partner", generation: 4 },
  { id: "waseem-abbas", name: "Waseem Abbas", branch: "partner", generation: 4 },
  { id: "meesha-shafi", name: "Meesha Shafi", branch: "sharif", generation: 5 },
  { id: "faris-shafi", name: "Faris Shafi", branch: "sharif", generation: 5 },
  { id: "mahmood-rahman", name: "Mahmood Rahman", branch: "partner", generation: 5 },
  { id: "irfan-naheed", name: "Irfan", branch: "zakiya", generation: 4 },
  { id: "marwareed-rehman", name: "Marwareed Rehman", branch: "basheer", generation: 5 },
  { id: "warisha-rehman", name: "Warisha Rehman", branch: "basheer", generation: 5 },
  { id: "arooj-yousef", name: "Arooj", branch: "basheer", generation: 5 },
  { id: "eesha-yousef", name: "Eesha", branch: "basheer", generation: 5 },
  { id: "wania-yousef", name: "Wania", branch: "basheer", generation: 5 },
  { id: "yahya-usman", name: "Yahya", branch: "basheer", generation: 5 },
  { id: "haris-jamil", name: "Haris", branch: "basheer", generation: 5 },
  { id: "hamis-jamil", name: "Hamis", branch: "basheer", generation: 5 },
  { id: "ajwa-khawar", name: "Ajwa", branch: "basheer", generation: 5 },
  { id: "lajna-khawar", name: "Lajna", branch: "basheer", generation: 5 },
  { id: "mahad-rehan", name: "Mahad", branch: "basheer", generation: 5 },
  { id: "ayesha-nasir", name: "Ayesha", branch: "basheer", generation: 5 },
  { id: "dania-nasir", name: "Dania", branch: "basheer", generation: 5 },
  { id: "zahra-nasir", name: "Zahra", branch: "basheer", generation: 5 },
  { id: "noor-nasir", name: "Noor", branch: "basheer", generation: 5 },
  { id: "qazi-abdul-aziz", name: "Qazi Abdul Aziz", branch: "basheer", generation: 2 },
  { id: "mirza-abdul-hameed", name: "Mirza Abdul Hameed", branch: "basheer", generation: 2 },
  { id: "mirza-abdul-majeed", name: "Mirza Abdul Majeed", branch: "basheer", generation: 1 },
  { id: "deeba-firasat", name: "Deeba", branch: "qureshi", generation: 3 },
  { id: "babar-firasat", name: "Babar Firasat", branch: "qureshi", generation: 4 },
  { id: "anum-firasat", name: "Anum Firasat", branch: "qureshi", generation: 4 },
  { id: "shahzad-naeem", name: "Shahzad Naeem", branch: "qureshi", generation: 4 },
  { id: "shahid-qudsia", name: "Shahid", branch: "qureshi", generation: 3 },
  { id: "raheela-naveed", name: "Raheela Naveed", branch: "qureshi", generation: 4 },
  { id: "naveed-raheela", name: "Naveed", branch: "qureshi", generation: 4 },
  { id: "nabiha-naveed", name: "Nabiha Naveed", branch: "qureshi", generation: 5 },
  { id: "ibrahim-naveed", name: "Ibrahim", branch: "qureshi", generation: 5 },
  { id: "khurram-shahid", name: "Khurram", branch: "qureshi", generation: 4 },
  { id: "seemab-latif", name: "Seemab Latif", branch: "qureshi", generation: 4 },
  { id: "latif-seemab", name: "Latif", branch: "qureshi", generation: 4 },
  { id: "ayesha-wajahat", name: "Ayesha Wajahat", branch: "qureshi", generation: 4 },
  { id: "wajahat-ayesha", name: "Wajahat", branch: "qureshi", generation: 4 },
  { id: "samina-abid", name: "Samina Abid", branch: "qureshi", generation: 3 },
  { id: "wajahat-samim", name: "Wajahat Samim", branch: "qureshi", generation: 4 },
  { id: "samahat-samim", name: "Samahat Samim", branch: "qureshi", generation: 4 },
  { id: "maria-samim", name: "Maria Samim", branch: "qureshi", generation: 4 },
  { id: "saleh-wajahat", name: "Sameh", branch: "qureshi", generation: 5 },
  { id: "tahir-iqbal", name: "Tahir Iqbal", branch: "qureshi", generation: 3 },
  { id: "haroon-tahir", name: "Haroon", branch: "qureshi", generation: 4 },
  { id: "sumera-tahir", name: "Sumera", branch: "qureshi", generation: 4 },
  { id: "ufaira-tahir", name: "Ufaira", branch: "qureshi", generation: 4 },
  { id: "maryam-tahir", name: "Maryam", branch: "qureshi", generation: 4 },
  { id: "sarah-waseem", name: "Sarah", branch: "qureshi", generation: 4 },
  { id: "eesha-waseem", name: "Eesha", branch: "qureshi", generation: 4 },
  { id: "ahmed-shehroz-qureshi", name: "Ahmed Shehroz Qureshi", branch: "qureshi", generation: 4 },
  { id: "sajid-afia", name: "Sajid", branch: "qureshi", generation: 3 },
  { id: "saleha-naeem", name: "Saleha Naeem", branch: "qureshi", generation: 4 },
  { id: "gul-sajid", name: "Gul", branch: "qureshi", generation: 4 },
];

const unions = [
  {
    id: "nathay-wazeer",
    partners: ["nathay-khan", "wazeer-begum"],
    children: ["mohammad-sharif-khan", "razia-sultana", "mohammad-basheer-khan", "zakiya-sultana", "naseer-khan"],
  },
  {
    id: "abdul-ghani-iqbal",
    partners: ["abdul-ghani", "ramzan-bibi"],
    children: ["abdul-aziz-siddique", "safoora-begum", "abdul-majeed-qureshi", "bashir-ahmed-qureshi", "iqbal-begum", "bilquees-abdul-ghani", "shafeeque-ahmed-qureshi"],
  },
  { id: "aziz-jahan-ara", partners: ["abdul-aziz-siddique", "jahan-ara-aziz-siddique"], children: [] },
  {
    id: "bashir-ahmed-hurmat",
    partners: ["bashir-ahmed-qureshi", "hurmat-bano"],
    children: ["tahira-ilyas", "alia-bashir-ahmed-qureshi", "samahat-bashir-ahmed-qureshi", "qudsia-bashir-ahmed-qureshi", "abid-bashir-ahmed-qureshi", "sadia-bashir-ahmed-qureshi", "tahir-waseem-qureshi", "afia-bashir-ahmed-qureshi", "firasat-bashir-ahmed-qureshi"],
  },
  {
    id: "sadiq-ameer",
    partners: ["muhammad-sadiq", "ameer-begum"],
    children: ["hakim-ali", "saeeda-begum", "nasir-ali", "rasheeda-begum"],
  },
  {
    id: "sharif-unknown",
    partners: ["mohammad-sharif-khan"],
    spouseLabel: "Spouse unknown",
    children: ["dr-arshad-khan", "mohammad-ashraf", "sadia", "asifa", "shakeela", "fouzia"],
  },
  { id: "sadia-hameed", partners: ["sadia", "hameed-akhtar"], children: ["saba-hameed", "huma-hameed", "lalarukh-hameed", "bushra-hamid", "umair-hameed"] },
  { id: "dr-arshad-jahan", partners: ["dr-arshad-khan", "jahan-ara"], children: [] },
  { id: "ashraf-shamim", partners: ["mohammad-ashraf", "shamim"], children: [] },
  { id: "ashraf-naaz", partners: ["mohammad-ashraf", "naaz"], children: [] },
  {
    id: "razia-malik",
    partners: ["razia-sultana", "malik-taj-deen"],
    children: ["malik-salahuddin", "malik-ghayasuddin", "malik-ziauddin", "azra", "tahira", "shahida", "zahida", "qaisira"],
  },
  {
    id: "basheer-iqbal",
    partners: ["mohammad-basheer-khan", "iqbal-begum"],
    children: ["nasira-zia", "amjad-pervaiz-khan", "tehsin-afza", "azhar-iqbal-khan", "talat-jameel-sohail", "anjum"],
  },
  {
    id: "nasira-karim",
    partners: ["nasira-zia", "dr-abdul-karim"],
    children: ["dr-abdul-rehman", "saima-karim", "vanees-karim", "sadaf-nazli", "nasir-karim"],
  },
  { id: "abdul-rehman-shaila", partners: ["dr-abdul-rehman", "shaila-khan"], children: ["marwareed-rehman", "warisha-rehman"], cross: true },
  { id: "saima-karim-khawar", partners: ["saima-karim", "khawar-aziz"], children: ["ajwa-khawar", "lajna-khawar"] },
  { id: "vanees-atika", partners: ["vanees-karim", "atika-amjad"], children: ["abdul-aziz", "hafsa-vanees", "affan", "shahmir"], cross: true },
  { id: "sadaf-rehan", partners: ["sadaf-nazli", "rehan-ahmed"], children: ["mahad-rehan"] },
  { id: "nasir-halima", partners: ["nasir-karim", "halima-younes"], children: ["ayesha-nasir", "dania-nasir", "zahra-nasir", "noor-nasir"] },
  {
    id: "amjad-tahira",
    partners: ["amjad-pervaiz-khan", "tahira-ilyas"],
    children: ["hammad-amjad-khan", "farjad-amjad-khan", "atika-amjad", "arshia-amjad", "samiha-amjad"],
  },
  { id: "hammad-farina", partners: ["hammad-amjad-khan", "farina-azhar-khan"], children: ["aleeza-noor", "jazim-hammad-khan", "azlan-hammad"], cross: true },
  { id: "aleeza-abdul-aziz", partners: ["aleeza-noor", "abdul-aziz"], children: [], cross: true },
  { id: "jazim-basmah", partners: ["jazim-hammad-khan", "basmah-athar"], children: [] },
  { id: "farjad-saima", partners: ["farjad-amjad-khan", "saima-farjad"], children: ["mohammad-essa-farjad-khan", "mohammad-zakariyya-farjad-khan"] },
  { id: "hafsa-abdul-mueez", partners: ["hafsa-vanees", "abdul-mueez"], children: [] },
  { id: "arshia-faisal", partners: ["arshia-amjad", "faisal-bhatti"], children: ["imaan-bhatti", "sameen-bhatti", "aiza-bhatti", "zayan-bhatti"] },
  { id: "raheela-irfan", partners: ["raheela-tabassum", "mohammad-irfan-qureshi"], children: ["nauman-qureshi"], cross: true },
  { id: "samiha-nauman", partners: ["samiha-amjad", "nauman-qureshi"], children: ["azaan", "inaya", "hannan"] },
  {
    id: "tehsin-khalid",
    partners: ["tehsin-afza", "mohammad-khalid"],
    children: ["shaila-khan", "nudrat", "imran-khalid", "usman-khalid", "nosheen-afza"],
    cross: true,
  },
  { id: "nudrat-yousef", partners: ["nudrat", "yousef"], children: ["arooj-yousef", "eesha-yousef", "wania-yousef"] },
  { id: "imran-samina", partners: ["imran-khalid", "samina"], children: ["musa-khan", "muhib-imran", "munzir-imran"] },
  { id: "musa-children", partners: ["musa-khan", "anum-firasat"], children: ["delara-khan"] },
  { id: "fatima-abdullah", partners: ["fatima-hashmi", "abdullah-fatima"], children: [] },
  { id: "bilquees-children", partners: ["bilquees-abdul-ghani"], children: ["danish-bilquees"] },
  { id: "usman-sumiera", partners: ["usman-khalid", "sumiera"], children: ["yahya-usman"] },
  { id: "nosheen-jamil", partners: ["nosheen-afza", "jamil"], children: ["haris-jamil", "hamis-jamil"] },
  {
    id: "azhar-rashida",
    partners: ["azhar-iqbal-khan", "rashida-hameed"],
    children: ["farina-azhar-khan", "saad-azhar-khan", "tehmina-azhar-khan", "raziqa-azhar-khan", "jawad-azhar-khan"],
  },
  { id: "saad-irum", partners: ["saad-azhar-khan", "irum-fatima"], children: ["aavaiz-noor", "rijja-noor"] },
  { id: "tehmina-shahzad", partners: ["tehmina-azhar-khan", "shahzad-hashmi"], children: ["fatima-hashmi", "amjad-bilal-hashmi", "nafeesa-hashmi", "ghulam-fatima-hashmi"] },
  { id: "raziqa-said", partners: ["raziqa-azhar-khan", "syed-said-shah"], children: ["mohammad-saim", "mohammad-abdul-rehman-shah"] },
  { id: "jawad-nazish", partners: ["jawad-azhar-khan", "nazish-ijaz"], children: ["ayesha-noor-jawad", "maria-noor", "romaisa", "zoha"] },
  {
    id: "sohail-tayaba",
    partners: ["talat-jameel-sohail", "tayaba"],
    children: ["madiha-sohail", "fahad-sohail", "sumbal-sohail", "zohaib-sohail", "uzair-sohail"],
  },
  { id: "madiha-fayaz", partners: ["madiha-sohail", "fayaz"], children: ["subhan-madiha", "fatima-madiha"] },
  { id: "sumbal-inaam", partners: ["sumbal-sohail", "inaam"], children: ["khadija-sumbal", "anabiya-afraima"] },
  { id: "zohaib-rubina", partners: ["zohaib-sohail", "rubina"], children: ["momin-khan"] },
  { id: "uzair-afza", partners: ["uzair-sohail", "afza-arif"], children: ["zarwa-khan", "ashar-khan", "hamdan-khan"] },
  {
    id: "zakiya-hakim",
    partners: ["zakiya-sultana", "hakim-ali"],
    children: [
      "m-abid-ali",
      "mohammad-khalid",
      "m-jafer",
      "fareeda",
      "naheed-akhter",
      "rukhsana-kausar",
      "fakhara-parveen",
      "ghazala-parveen",
      "raheela-tabassum",
      "m-tariq",
      "sami-ul-haq",
    ],
  },
  { id: "naseer-fehmeeda", partners: ["naseer-khan", "fehmeeda"], children: ["gulrez-khan", "nuzat-khan", "faisal-khan", "raheel-khan"] },
  { id: "saba-shafi", partners: ["saba-hameed", "syed-pervaiz-shafi"], children: ["meesha-shafi", "faris-shafi"], former: true },
  { id: "saba-waseem", partners: ["saba-hameed", "waseem-abbas"], children: [], former: true },
  { id: "meesha-mahmood", partners: ["meesha-shafi", "mahmood-rahman"], children: [] },
  { id: "naheed-children", partners: ["naheed-akhter"], children: ["samina", "irfan-naheed"] },
  { id: "qazi-children", partners: ["qazi-abdul-aziz"], children: ["jahan-ara-aziz-siddique", "dr-abdul-karim"] },
  { id: "mirza-majeed-children", partners: ["mirza-abdul-majeed"], children: ["mirza-abdul-hameed"] },
  { id: "mirza-hameed-children", partners: ["mirza-abdul-hameed"], children: ["rashida-hameed"] },
  { id: "alia-children", partners: ["alia-bashir-ahmed-qureshi"], children: ["shahzad-naeem"] },
  { id: "qudsia-shahid", partners: ["qudsia-bashir-ahmed-qureshi", "shahid-qudsia"], children: ["raheela-naveed", "khurram-shahid", "seemab-latif", "ayesha-wajahat"] },
  { id: "raheela-naveed-family", partners: ["raheela-naveed", "naveed-raheela"], children: ["nabiha-naveed", "ibrahim-naveed"] },
  { id: "seemab-latif-family", partners: ["seemab-latif", "latif-seemab"], children: [] },
  { id: "ayesha-wajahat-family", partners: ["ayesha-wajahat", "wajahat-ayesha"], children: [] },
  { id: "abid-samina", partners: ["abid-bashir-ahmed-qureshi", "samina-abid"], children: ["wajahat-samim", "samahat-samim", "maria-samim"] },
  { id: "sadia-tahir", partners: ["sadia-bashir-ahmed-qureshi", "tahir-iqbal"], children: ["haroon-tahir", "sumera-tahir", "ufaira-tahir", "maryam-tahir"] },
  { id: "tahir-waseem-children", partners: ["tahir-waseem-qureshi"], children: ["sarah-waseem", "eesha-waseem", "ahmed-shehroz-qureshi"] },
  { id: "afia-sajid", partners: ["afia-bashir-ahmed-qureshi", "sajid-afia"], children: ["saleha-naeem", "gul-sajid", "abdul-mueez"] },
  { id: "firasat-deeba", partners: ["firasat-bashir-ahmed-qureshi", "deeba-firasat"], children: ["babar-firasat", "anum-firasat"] },
  { id: "babar-nabiha", partners: ["babar-firasat", "nabiha-naveed"], children: [] },
  { id: "shahzad-saleha", partners: ["shahzad-naeem", "saleha-naeem"], children: [] },
  { id: "wajahat-maryam", partners: ["wajahat-samim", "maryam-tahir"], children: ["saleh-wajahat"] },
];

// Historical sources and family testimony are deliberately kept separate from graph links.
// Full passport scans and passport numbers are not published in this public repository.
const historicalRecords = {
  "anjum": {
    "history": [
      [
        "Family account",
        "Son of Mohammad Bashir Khan and Iqbal Begum. He did not marry and had no children. He may have died young, but this is not certain."
      ]
    ]
  },
  "mirza-abdul-majeed": {
    "history": [
      [
        "Family account",
        "Father of Mirza Abdul Hameed and grandfather of Rashida Azhar. He is a different person from Abdul Majeed Qureshi."
      ]
    ]
  },
  "mirza-abdul-hameed": {
    "history": [
      [
        "Family account",
        "Father of Rashida Azhar. The Mirza family were neighbours in old Lahore; no blood link to the Khan family is known from before she married Azhar Iqbal Khan. Her mother and her many brothers and sisters are still to be named."
      ],
      [
        "Not the same person",
        "He is not Hameed Akhtar, Saadia Hameed's husband."
      ]
    ]
  },
  "qazi-abdul-aziz": {
    "history": [
      [
        "Family account",
        "Father of Dr. Abdul Karim and his older sister Jahan Ara, who married Abdul Aziz Siddique. He had many other children whose names are not known. The younger Abdul Aziz in this tree, his great-grandson, was named after him."
      ]
    ]
  },
  "abdul-mueez": {
    "aliases": [
      "Abdul Mueez"
    ]
  },
  "anum-firasat": {
    "history": [
      [
        "Family account",
        "Married Musa Khan. Their daughter Delara joins the Qureshi and Khalid families."
      ]
    ]
  },
  "deeba-firasat": {
    "history": [
      [
        "Name",
        "Known in the family as Deeba Mamijan. Her full name is not known yet."
      ]
    ]
  },
  "maryam-tahir": {
    "history": [
      [
        "Family account",
        "Also written Mayram. She married her first cousin Wajahat Samim."
      ]
    ]
  },
  "samina-abid": {
    "history": [
      [
        "Family account",
        "She is a different person from Samina, Imran Khalid's wife."
      ]
    ]
  },
  "maria-samim": {
    "history": [
      [
        "Family account",
        "She is married; her husband's name is not known yet."
      ]
    ]
  },
  "samahat-samim": {
    "history": [
      [
        "Family account",
        "Named like his late uncle Samahat, but a different person. He is married; his wife's name is not known yet."
      ]
    ]
  },
  "raheela-naveed": {
    "history": [
      [
        "Family account",
        "She is a different person from Raheela Tabassum."
      ]
    ]
  },
  "sadia-bashir-ahmed-qureshi": {
    "history": [
      [
        "List may not be complete",
        "The family thinks there may be a fifth child. She is a different person from Saadia Hameed, Mohammad Sharif Khan's daughter."
      ]
    ]
  },
  "qudsia-bashir-ahmed-qureshi": {
    "history": [
      [
        "List not complete",
        "She and Shahid had more children than the four named here."
      ]
    ]
  },
  "sadaf-nazli": {
    "history": [
      [
        "List not complete",
        "She and Rehan Ahmed also have a daughter whose name is not known yet."
      ]
    ]
  },
  "saima-karim": {
    "history": [
      [
        "List not complete",
        "She and Khawar Aziz have more children whose names are not known yet. Lajna is the youngest."
      ]
    ]
  },
  "nosheen-afza": {
    "history": [
      [
        "List not complete",
        "She and Jamil also have a daughter whose name is not known yet."
      ]
    ]
  },
  "usman-khalid": {
    "history": [
      [
        "List not complete",
        "He and Sumiera have one more child whose name is not known yet."
      ]
    ]
  },
  "nudrat": {
    "history": [
      [
        "List not complete",
        "She and Yousef have one more child whose name is not known yet."
      ]
    ]
  },
  "irfan-naheed": {
    "history": [
      [
        "Family account",
        "He is a different person from Mohammad Irfan Qureshi, Raheela Tabassum's husband."
      ]
    ]
  },
  "samina": {
    "history": [
      [
        "Family account",
        "Daughter of Naheed Akhter. She and her husband Imran Khalid are first cousins: their parents Naheed Akhter and Mohammad Khalid were sister and brother."
      ]
    ]
  },
  "waseem-abbas": {
    "occupation": "Actor"
  },
  "lalarukh-hameed": {
    "occupation": "Actress"
  },
  "huma-hameed": {
    "occupation": "Actress"
  },
  "faris-shafi": {
    "occupation": "Musician"
  },
  "meesha-shafi": {
    "occupation": "Singer and actress"
  },
  "saba-hameed": {
    "occupation": "Actress and director",
    "history": [
      [
        "Public record",
        "Published biographies confirm her parents, Hameed Akhtar and Saadia, and her two children with Syed Pervaiz Shafi, Meesha and Faris. Both of her marriages have ended."
      ]
    ]
  },
  "afza-arif": {
    "photo": "afza-arif"
  },
  "uzair-sohail": {
    "photo": "uzair-sohail"
  },
  "rubina": {
    "photo": "rubina"
  },
  "zohaib-sohail": {
    "photo": "zohaib-sohail"
  },
  "imaan-bhatti": {
    "photo": "imaan-bhatti"
  },
  "sameen-bhatti": {
    "photo": "sameen-bhatti"
  },
  "shahmir": {
    "photo": "shahmir"
  },
  "affan": {
    "photo": "affan"
  },
  "hafsa-vanees": {
    "photo": "hafsa-vanees"
  },
  "vanees-karim": {
    "photo": "vanees-karim"
  },
  "basmah-athar": {
    "photo": "basmah-athar"
  },
  "hameed-akhtar": {
    "history": [
      [
        "Public record",
        "Hameed Akhtar, born Akhtar Ali, was a journalist and columnist and secretary-general of the Progressive Writers Association in Pakistan. Published biographies name his wife as Saadia and his daughters Saba, Huma and Lalarukh. The link to Mohammad Sharif Khan comes from the family."
      ]
    ],
    "born": "12 March 1923",
    "died": "17 October 2011, Lahore",
    "occupation": "Writer and newspaper columnist",
    "photo": "hameed-akhtar"
  },
  "abdul-aziz": {
    "photo": "abdul-aziz"
  },
  "jawad-azhar-khan": {
    "photo": "jawad-azhar-khan"
  },
  "ramzan-bibi": {
    "history": [
      [
        "Family account",
        "Wife of Abdul Ghani. She was the grandmother of both Amjad Pervaiz Khan and Tahira Ilyas. She and Abdul Ghani lived in Narowal. Her parents and her birth and death dates are not known."
      ],
      [
        "Mother of seven, family account",
        "The family confirms she was the mother of all seven of Abdul Ghani's children."
      ],
      [
        "Ramzan Ashiana, family account",
        "The family house in Raj Garh, Lahore, was named after her and is said to have been registered in her name."
      ]
    ]
  },
  "saad-azhar-khan": {
    "formerNames": [
      "Arsalan Azhar"
    ]
  },
  "sadia": {
    "photo": "sadia",
    "aliases": [
      "Sadia"
    ],
    "history": [
      [
        "Children",
        "She and Hameed Akhtar had five children: Saba, Huma, Lalarukh, Bushra and Umair. Published biographies describe her as a film producer."
      ],
      [
        "Family account",
        "Daughter of Mohammad Sharif Khan. The family says she has passed away; the date is not known."
      ]
    ]
  },
  "amjad-bilal-hashmi": {
    "photo": "amjad-bilal-hashmi"
  },
  "fatima-hashmi": {
    "formerNames": [
      "Hadiya"
    ],
    "history": [
      [
        "Marriage, family account",
        "Married Abdullah in December 2026."
      ]
    ],
    "photo": "fatima-hashmi"
  },
  "shahzad-hashmi": {
    "photo": "shahzad-hashmi"
  },
  "tehmina-azhar-khan": {
    "photo": "tehmina-azhar-khan"
  },
  "saima-farjad": {
    "photo": "saima-farjad"
  },
  "samiha-amjad": {
    "photo": "samiha-amjad"
  },
  "aleeza-noor": {
    "photo": "aleeza-noor"
  },
  "jazim-hammad-khan": {
    "photo": "jazim-hammad-khan"
  },
  "farina-azhar-khan": {
    "photo": "farina-azhar-khan"
  },
  "firasat-bashir-ahmed-qureshi": {
    "photo": "firasat-bashir-ahmed-qureshi",
    "history": [
      [
        "Children",
        "He and Deeba have two children, Babar and Anum."
      ],
      [
        "Family account",
        "Youngest of the nine children and a brother of Tahira Ilyas."
      ]
    ]
  },
  "alia-bashir-ahmed-qureshi": {
    "history": [
      [
        "List not complete",
        "Her son Shahzad is named here. She had other children, and her husband's name is not confirmed."
      ]
    ],
    "photo": "alia-bashir-ahmed-qureshi"
  },
  "abid-bashir-ahmed-qureshi": {
    "photo": "abid-bashir-ahmed-qureshi",
    "history": [
      [
        "Family account",
        "Fifth of the nine children and a brother of Tahira Ilyas."
      ]
    ]
  },
  "tayaba": {
    "formerNames": [
      "Kishwar"
    ],
    "photo": "tayaba",
    "aliases": [
      "Tayaba",
      "Tayyaba Sohail"
    ]
  },
  "talat-jameel-sohail": {
    "photo": "talat-jameel-sohail",
    "formerNames": [
      "Talat Jameel"
    ],
    "aliases": [
      "Suhail"
    ],
    "history": [
      [
        "Family account",
        "The family knows him as Sohail Ahmed, the youngest brother of Amjad and Azhar. His earlier name was Talat Jameel."
      ]
    ]
  },
  "rashida-hameed": {
    "photo": "rashida-hameed",
    "aliases": [
      "Rashida Hameed"
    ],
    "history": [
      [
        "Name",
        "Her later passports and a birth certificate for one of her children give her name as Rashida Azhar. This tree used to show Rashida Hameed. Her father was Mirza Abdul Hameed, which may explain it, but her name before marriage is not confirmed."
      ]
    ]
  },
  "dr-abdul-karim": {
    "photo": "dr-abdul-karim",
    "history": [
      [
        "Family account",
        "Husband of Nasira Zia. The family says he was the younger brother of Jahan Ara, wife of Abdul Aziz Siddique."
      ]
    ]
  },
  "samahat-bashir-ahmed-qureshi": {
    "photo": "samahat-bashir-ahmed-qureshi",
    "history": [
      [
        "Family account",
        "Third of Bashir Ahmed Qureshi and Hurmat Bano's nine children, and a brother of Tahira Ilyas. The family says he has passed away; the date is not known."
      ]
    ]
  },
  "hurmat-bano": {
    "photo": "hurmat-bano",
    "history": [
      [
        "Family account",
        "Wife of Bashir Ahmed Qureshi and mother of nine, the eldest of them Tahira Ilyas. Her parents and birthplace are not known."
      ]
    ]
  },
  "jahan-ara-aziz-siddique": {
    "photo": "jahan-ara-aziz-siddique",
    "history": [
      [
        "Family account",
        "Wife of Abdul Aziz Siddique, known in the family as Bari Chachiji. The family says she was the older sister of Dr. Abdul Karim, Nasira Zia's husband. Their father was Qazi Abdul Aziz. She is a different person from the Jahan Ara married to Dr. Arshad Khan."
      ]
    ]
  },
  "abdul-aziz-siddique": {
    "photo": "abdul-aziz-siddique",
    "history": [
      [
        "Family account",
        "Eldest of Abdul Ghani's seven children. He is a different person from the younger Abdul Aziz in this tree."
      ]
    ]
  },
  "safoora-begum": {
    "photo": "safoora-begum",
    "history": [
      [
        "Family account",
        "Second of Abdul Ghani's seven children, known in the family as Bari Khalaji. She did not marry and lived with her sister Bilquees in Raj Garh, Lahore."
      ]
    ]
  },
  "abdul-majeed-qureshi": {
    "photo": "abdul-majeed-qureshi",
    "history": [
      [
        "Family account",
        "Third of Abdul Ghani's seven children."
      ]
    ]
  },
  "bashir-ahmed-qureshi": {
    "born": "About 1905 (uncertain, family account)",
    "photo": "bashir-ahmed-qureshi",
    "history": [
      [
        "Birth year uncertain",
        "Tahira Ilyas thinks he was born in about 1905. This is her estimate. No birth record has been found."
      ],
      [
        "Ramzan Ashiana, family account",
        "He bought this house in Raj Garh, Lahore, with money from his father, Abdul Ghani. It was named after his mother, Ramzan Bibi. The date and the property papers have not been found."
      ],
      [
        "Family account",
        "Fourth of Abdul Ghani's seven children and the next older brother of Iqbal Begum. Father of Tahira Ilyas. He is a different person from Mohammad Bashir Khan, Iqbal's husband."
      ]
    ]
  },
  "bilquees-abdul-ghani": {
    "photo": "bilquees-abdul-ghani",
    "aliases": [
      "Bilqees"
    ],
    "history": [
      [
        "Family account",
        "Sixth of Abdul Ghani's seven children. Lived in Raj Garh, Lahore."
      ]
    ]
  },
  "shafeeque-ahmed-qureshi": {
    "photo": "shafeeque-ahmed-qureshi",
    "occupation": "Aeronautical engineer (family account)",
    "history": [
      [
        "Family account",
        "Youngest of Abdul Ghani's seven children. The family says he was an aeronautical engineer who flew on aircraft carrying President Ayub Khan. His employer, role and dates are not known."
      ]
    ]
  },
  "tahira-ilyas": {
    "photo": "tahira-ilyas",
    "birthplace": "Narowal (family account)",
    "aliases": [
      "Tahira Amjad"
    ],
    "history": [
      [
        "Family account",
        "Eldest of the nine children of Bashir Ahmed Qureshi and Hurmat Bano. She married Amjad Pervaiz Khan in November 1967, and they first lived in Chuharkana, now Farooqabad."
      ],
      [
        "First cousins",
        "Her father, Bashir Ahmed Qureshi, and Amjad's mother, Iqbal Begum, were brother and sister, both children of Abdul Ghani."
      ]
    ]
  },
  "hammad-amjad-khan": {
    "photo": "hammad-amjad-khan"
  },
  "farjad-amjad-khan": {
    "photo": "farjad-amjad-khan"
  },
  "atika-amjad": {
    "photo": "atika-amjad"
  },
  "nathay-khan": {
    "died": "Before November 1967 (family account)",
    "aliases": [
      "Mian Nathey Khan",
      "Mian Nathay Khan"
    ],
    "history": [
      [
        "Fish business in Kenya, family account",
        "Tahira Ilyas remembers that the family had a fish business in Kenya. Who owned it, its name, where it was and when it ran are not known."
      ],
      [
        "Death, family account",
        "Tahira Ilyas says he had died before her marriage in November 1967. The date is not known."
      ],
      [
        "Named in a passport",
        "His son Mohammad Bashir Khan's Pakistani passport, issued 15 February 1979, writes the father's name as Mian Nathey Khan. Mian may be a title of respect."
      ],
      [
        "Lahore, family account",
        "The family says Nathay Khan and Muhammad Sadiq were cousins and that both lived in Mohallah Said Mitha, inside Lohari Gate, Lahore. How they were cousins is not known. It is not proof of the family's ancestral village."
      ],
      [
        "Family account",
        "The family names five children: Mohammad Sharif Khan, Razia Sultana, Mohammad Bashir Khan, Zakiya Sultana and Naseer Khan. His own parents, birthplace and migration date are not yet documented."
      ],
      [
        "Research lead",
        "Zakiya's 1940 passport records her birthplace as Kisumu, Kenya Colony, in 1918. If the family relationship is correct, this establishes an early Kenyan connection for the immediate family; it does not establish when Nathay arrived. Tahira Ilyas says his eldest son Sharif was born in Kenya in about 1900, which would place the family there much earlier. No document for that has been found."
      ],
      [
        "Still searching",
        "The family is looking for him in Kenyan estate notices, old newspapers, and fishing and trade registers. Nothing about him has been confirmed from these yet."
      ]
    ]
  },
  "wazeer-begum": {
    "died": "1970s, after February 1975 (family account)",
    "aliases": [
      "Naseer Begum",
      "Jeeran"
    ],
    "history": [
      [
        "Family account",
        "Remembered in the family as Jeeran, or Pua Jeeran. She was alive when Amjad and Tahira married in 1967, and died after February 1975, before the end of the 1970s."
      ],
      [
        "Family account",
        "Mother of Nathay Khan's five children in the family tree. Her own birthplace and parents remain unknown."
      ],
      [
        "Name",
        "Jazim's father, chachu and grandmother all give her name as Nazeer Begum. Earlier versions of this tree had Wazeer Begum. No document showing her name has been found yet."
      ]
    ]
  },
  "abdul-ghani": {
    "photo": "abdul-ghani",
    "occupation": "Overseer, Public Works Department (P.W.D.)",
    "history": [
      [
        "Home and marriage, family account",
        "He and his wife Ramzan Bibi lived in Narowal. He gave the money for Ramzan Ashiana, the family house in Raj Garh, Lahore."
      ],
      [
        "Family account",
        "He had seven children. In order: Abdul Aziz Siddique, Safoora Begum, Abdul Majeed, Bashir Ahmed, Iqbal Begum, Bilquees and Shafeeque Ahmed. He is an ancestor of Jazim's family twice over, through Iqbal Begum and through Tahira Ilyas."
      ],
      [
        "Documented relationship",
        "Iqbal Begum's British Indian passport was issued at Peshawar on 19 April 1940. On page 5, under the printed heading for father's name and address, it says Mr. Abdul Ghani, address as above. The address above is care of Mr. Abdul Ghani, Overseer, P.W.D., Tank, D.I. Khan, North-West Frontier Province (now Khyber Pakhtunkhwa, Pakistan). The family also confirms he was her father."
      ],
      [
        "Research lead",
        "His birthplace, dates, parents and service history remain unknown. Search PWD personnel, postings and pension files; the address is not necessarily his ancestral village."
      ]
    ]
  },
  "iqbal-begum": {
    "photo": "iqbal-begum",
    "born": "July 1919",
    "birthplace": "Multan district",
    "history": [
      [
        "Later passport",
        "Her 1979 Pakistani passport also records her birth as July 1919 in Multan district, and names Mohammad Bashir Khan."
      ],
      [
        "Hajj, Umrah and Qatar",
        "Passports record Hajj with her husband in 1979, visits to Qatar in 1979, 1981 and 1982, and Umrah in early 1982. She made Umrah again in January 1984."
      ],
      [
        "Source — British Indian passport",
        "Issued at Peshawar on 19 April 1940. Page 2 records birthplace (appears to read Multan), July 1919 and domicile Peshawar, N.W.F.P. Page 5 gives her father's name as Mr. Abdul Ghani. Her home address is care of him, as PWD overseer in Tank, D.I. Khan."
      ],
      [
        "Travel record",
        "Passport pp. 7, 9–10: Mombasa immigration stamp dated 18 May 1940; British India endorsement and Kenya re-entry permit for Iqbal and four children, both dated 26 August 1946 at Mombasa; Bombay permission to land dated 3 September 1946. This was a documented journey, not necessarily permanent migration."
      ],
      [
        "Children's entries — partly uncertain",
        "Page 2 records Nasira Zia (1941), a name possibly Amjed/Ahmed (6 May 1942), Tehsin (1944), and Asad/Assad Parvez (1946). The birth date beside that last name matches the one in Azhar Iqbal Khan's own passport, and the family confirms Asad Parvez was his childhood name."
      ]
    ]
  },
  "mohammad-basheer-khan": {
    "photo": "mohammad-basheer-khan",
    "born": "15 September 1915",
    "birthplace": "Unresolved: Lahore (1979 passport) or Kenya (family account)",
    "occupation": "Paint business, Lahore",
    "aliases": [
      "Mohamed Bashir Khan",
      "Mohamed Basheer Khan",
      "Mohammad Basheer Khan"
    ],
    "history": [
      [
        "Two accounts of his birthplace",
        "His 1979 passport records Lahore. Tahira Ilyas, his daughter-in-law, says he was born in Kenya. Both are kept until a birth record is found. His birth date, 15 September 1915, comes from the passport."
      ],
      [
        "His own passport",
        "His Pakistani passport, issued 15 February 1979, names his father as Mian Nathey Khan and his birthplace as Lahore. A stamped note on page 7 corrects his birth date to 15 September 1915. It is a later record, not a birth certificate."
      ],
      [
        "Business",
        "The passport lists his profession as business and his address as care of Khanson's Paint Dealer, Ferozepur Road, Lahore. The family also remembers the shop as Khan Sons. When it began is not known."
      ],
      [
        "Hajj and Umrah",
        "Passports record that he and Iqbal Begum went on Hajj in 1979 and Umrah in early 1982, and stayed in Doha from 11 March to 29 April 1982. A family photo shows them in garlands; it is undated, so it may or may not be from the 1979 Hajj."
      ],
      [
        "Documented relationship",
        "Amjad Pervaiz Khan's 1983 Pakistani passport identifies his father as Mohammad Bashir Khan and gives Amjad's birthplace as Nakuru."
      ],
      [
        "Family account",
        "Son of Nathay Khan and Nazeer Begum; worked for the railway in Kenya, reportedly Mombasa. Exact employment history is not confirmed."
      ],
      [
        "Possible Gazette evidence",
        "31 Jan 1935, p. 160: Mohamed Bashir Khan — K.U.R., Nairobi (expunged voters list). 13 Dec 1938, p. 152, K129: Khan, Mohamed Basheer — clerk, Box 42, Nakuru. Neither entry has yet been proven to refer to our ancestor. Born in 1915, he would have been 19 in January 1935 and 23 in December 1938, so the Nakuru clerk fits better. Entries for the same name in 1927 and 1930 are too early to be him."
      ],
      [
        "Research lead",
        "Locate his original British Indian passport, railway service or pension file and children's birth registrations to find the family's ancestral address and confirm his work in Kenya."
      ]
    ]
  },
  "mohammad-sharif-khan": {
    "born": "About 1900 (family estimate)",
    "birthplace": "Kenya (family account)",
    "aliases": [
      "Mohamed Shariff Khan",
      "Mohamed Sharif Khan"
    ],
    "history": [
      [
        "Eldest child, family account",
        "Tahira Ilyas says he was the eldest, about 15 years older than his brother Mohammad Bashir Khan, and was born in Kenya. That puts his birth at about 1900."
      ],
      [
        "Return to Pakistan, family account",
        "His branch of the family says he and his family came back from Kenya to Pakistan after Partition. The year is not known."
      ],
      [
        "Family account",
        "Brother of Mohammad Bashir Khan and Zakiya Sultana."
      ],
      [
        "Possible Gazette evidence",
        "Mohamed Shariff Khan — pier clerk, Transportation Department, Kenya and Uganda Railway, Kisumu: 20 Dec 1927 p. 118; 15 Mar 1930 p. 118; 31 Jan 1935 p. 14; 7 Dec 1936 p. 13. A man born in about 1900 would fit these entries, but the precise identity is unconfirmed."
      ],
      [
        "Possible Gazette evidence",
        "13 Dec 1938 p. 156, M173: Mohamed Shariff Khan — clerk, Box 42, Nakuru. The shared Box 42 with the Bashir candidate is suggestive but may have been an institutional postal address."
      ]
    ]
  },
  "amjad-pervaiz-khan": {
    "photo": "amjad-pervaiz-khan",
    "born": "15 May 1942",
    "died": "8 August 1988, Lahore",
    "birthplace": "Nakuru, Kenya",
    "occupation": "Electrical engineer; WAPDA overseer (family account)",
    "aliases": [
      "Amjad Perwaiz Khan",
      "Amjad Parvez Khan",
      "Amjad Pervaiz"
    ],
    "reportedNames": [
      "Muhammad Ashfaq Khan",
      "Mohammad Ashfaq Khan"
    ],
    "history": [
      [
        "WAPDA medal",
        "A medal from the West Pakistan Water and Power Development Authority names Mr Amjad Pervaiz, for meritorious services on the Indus Basin Project, inaugurated November 1967. It does not say which canal or works he served on."
      ],
      [
        "Which canal? Not confirmed",
        "The Qadirabad–Balloki Link Canal is the strongest candidate, because it was built in the 1960s and he was living near it, at Chuharkana. The family also remembers a canal in Rahim Yar Khan. No record of his posting has been found."
      ],
      [
        "School certificate",
        "Passed the matriculation examination of March 1957 from No. 4 Government High School, Peshawar Cantt. The University of Peshawar certificate, dated 31 May 1957, gives his birth date as 15 May 1942 and his father as Mohammad Bashir Khan."
      ],
      [
        "Electrician's certificate",
        "A Government of Pakistan Technical Training Scheme certificate shows he passed the final trade test as an electrician, with credit, on 30 April 1962. The centre looks like Moghalpura, Lahore, but the handwriting is not certain. The family says he studied for his FSc at Islamia College, Peshawar, and then trained at the Technical Training Centre on Canal Road, Lahore."
      ],
      [
        "Early work and marriage, family account",
        "Worked as an overseer at WAPDA House, Lahore. He married Tahira Ilyas in November 1967 and moved into a company house in Chuharkana, now Farooqabad."
      ],
      [
        "Death",
        "A hospital certificate records his death in Lahore on 8 August 1988. He was 46."
      ],
      [
        "Work in Doha, family account",
        "Worked as an electrical engineer on the Sheraton hotel in Doha, Qatar, known for its pyramid shape. The hotel opened in February 1982. The family remembers his employer in Qatar as SED and says he inspected electrical wiring in buildings. His exact role, employer and dates are not yet documented."
      ],
      [
        "Documented source",
        "Pakistani passport issued Doha on 4 April 1983 names Amjad Pervaiz Khan, father Mohammad Bashir Khan, birthplace Nakuru (written Nakuro), and date of birth 15 May 1942."
      ],
      [
        "Reported birth name — unverified",
        "Family testimony says his birth certificate originally named him Muhammad Ashfaq Khan. A family member recalled personally seeing the certificate. The original has not yet been obtained."
      ],
      [
        "Conflicting birth dates",
        "The earlier family tree recorded 5 May 1942; Iqbal Begum's passport p. 2 lists a child whose name appears Amjed/Ahmed with 6 May 1942. The 1957 school certificate and the 1983 passport both say 15 May 1942, so that date is shown. His birth registration has not been found."
      ],
      [
        "Research lead",
        "Search the Nakuru birth registers under both names and all plausible May 1942 dates."
      ]
    ]
  },
  "nasira-zia": {
    "photo": "nasira-zia",
    "born": "1941 (passport entry)",
    "history": [
      [
        "Historical source",
        "Iqbal Begum's British Indian passport, p. 2, lists a child whose name appears Nasira Zia; 1941 is the tentative transcription."
      ]
    ]
  },
  "tehsin-afza": {
    "photo": "tehsin-afza",
    "born": "1944 (passport entry)",
    "history": [
      [
        "Historical source",
        "Iqbal Begum's British Indian passport p. 2 lists the name Tehsin (spelling uncertain), apparently born 1944."
      ]
    ]
  },
  "azhar-iqbal-khan": {
    "formerNames": [
      "Asad Parvez",
      "Assad Parvez"
    ],
    "photo": "azhar-iqbal-khan",
    "born": "1946",
    "birthplace": "Nakuru, Kenya",
    "occupation": "Auto engineer",
    "history": [
      [
        "Documented relationship",
        "A Punjab birth certificate for one of his children, registered late in 2013, names his father as Muhammad Bashir Khan."
      ],
      [
        "Passports",
        "His own passports record his birth in Nakuru, Kenya, in 1946, his father as Mohammad Bashir Khan and his profession as auto engineer."
      ],
      [
        "Childhood name",
        "The family confirms he was called Asad Parvez as a child. Iqbal Begum's 1940 passport lists a child by that name whose birth date matches his own passport. The exact spelling is not certain."
      ]
    ]
  },
  "zakiya-sultana": {
    "born": "1918",
    "died": "1996 (family account)",
    "birthplace": "Kisumu, Kenya Colony",
    "aliases": [
      "Zakia Sultana"
    ],
    "history": [
      [
        "Documented source",
        "British Indian passport issued Lahore on 2 April 1940, pp. 1–2: Mst. Zakiya Sultana, wife of Hakam Ali, born at Kisumu, Kenya Colony, in 1918; domicile Lahore. The family tribute instead states 1920, so the passport year is preferred for display."
      ],
      [
        "Marriage documented",
        "Her 1940 passport already describes her as Hakam Ali's wife; this establishes marriage by that date, not the exact wedding date."
      ],
      [
        "Husband's particulars",
        "Page 5 records Rajput under her husband's particulars, and an address in Said Mitha, Lahore. Lane name appears Kucha Kheme Dozan (handwriting tentative). This applies to Hakam's family rather than proving Nathay Khan's caste or ancestral home."
      ],
      [
        "Children",
        "Passport p. 2 lists Abid Ali, Mohamed Khalid, Mohamed Jaffar, Farida Akhtar and Nahida Akhtar with birth entries between 1940 and 1946."
      ]
    ]
  },
  "hakim-ali": {
    "born": "8 June 1916",
    "died": "1974",
    "birthplace": "Unresolved: Lahore (family biography) or possibly Kenya",
    "occupation": "Typist / trained stenographer, Nairobi Commissioner’s office (family account)",
    "aliases": [
      "Hakim Ali"
    ],
    "history": [
      [
        "Another account of his work",
        "A second family account says he trained as a laboratory technician at King George VI Hospital, joined the Kenya government laboratory in 1939, and later worked in Nowshera (1950) and Peshawar (1952). It differs from the biography below, and neither has been confirmed by service records."
      ],
      [
        "Source — family biography",
        "Hakam Ali (1916–1974), son of Muhammad Sadiq (1897–1968) and Ameer Begum (1902–1972), married Zakia Sultana. Biography supplied by family member Imran Khalid."
      ],
      [
        "Kenya chapter — family account",
        "Born 8 June 1916 in Lahore; moved to Kenya with his father in 1920, attended school in Nairobi, completed London Matriculation and trained as a stenographer. He worked as a typist in the Nairobi Commissioner’s office and reportedly played volleyball for East Africa."
      ],
      [
        "Marriage documented",
        "Zakiya's British Indian passport issued in Lahore on 2 April 1940 specifically names Hakam Ali as her husband."
      ],
      [
        "Return — family account",
        "In 1947, before Partition, Muhammad Sadiq retired and the family returned to its ancestral house in Sayed Mitha Bazaar, Lahore, near Lohari Gate. Zakiya's passport p. 5 records the husband's particulars, including Rajput and the Said Mitha address."
      ],
      [
        "Siblings",
        "Fehmeeda Begum, Saeeda Begum, Nasir Ali and Rasheeda Begum according to the tribute. Fehmeeda may be Naseer Khan's wife of the same name; this possible link is not drawn pending confirmation."
      ]
    ]
  },
  "muhammad-sadiq": {
    "born": "1897",
    "died": "1968",
    "possibleParent": {
      "name": "Wazir Mohammad",
      "text": "Possible father, not confirmed. The family believes this was his father's name. A Mohamed Sadik Wazir Mohamed also appears in the Kenya Gazette from 1927 to 1938, first at the Government Press in Nairobi and then as a bookbinder. He is not counted in the tree."
    },
    "history": [
      [
        "Link to Nathay Khan, family account",
        "The family says he and Nathay Khan were cousins and that both lived in Mohallah Said Mitha, inside Lohari Gate, Lahore. Their shared ancestor is not known, so the tree does not draw that link."
      ],
      [
        "Family account",
        "Father of Hakam Ali. Migrated to Kenya in 1920, retired in 1947 and returned to his ancestral house in Sayed Mitha Bazaar, Lahore, before Partition."
      ],
      [
        "Strong possible Gazette match",
        "Mohamed Sadik Wazir Mohamed — Government Press, Nairobi: 20 Dec 1927 p. 94; 15 Mar 1930 p. 100; 31 Jan 1935 p. 102; 7 Dec 1936 p. 95. 13 Dec 1938 p. 36, M306: Mohamed Sadiq Wazir Mohamed — bookbinder, Box 128, Nairobi, beside Mrs Amir Begum at the same address. The family remembers him working at the Government Press and as a bookbinder, which fits. These are strong possible matches, not confirmed identities."
      ],
      [
        "Research lead",
        "Wazir Mohamed may be part of a patronymic, but his precise relationship is not proved; no father node has been added. Confirm Muhammad Sadiq's occupation and investigate Government Press service and pension records."
      ]
    ]
  },
  "ameer-begum": {
    "born": "1902",
    "died": "1972",
    "history": [
      [
        "Family account",
        "Wife of Muhammad Sadiq and mother of Hakam Ali, according to the family biography."
      ],
      [
        "Strong possible Gazette match",
        "13 Dec 1938, p. 36, M307: Mohamed Sadiq, Amir Begum (Mrs.) — Box 128, Nairobi. Immediately follows the Mohamed Sadiq Wazir Mohamed bookbinder entry. The matching couple and address are suggestive, not documentary proof of identity."
      ],
      [
        "Possible earlier entry",
        "31 Jan 1935 p. 161 lists Mohamed Sadiq (Mrs.) c/o Government Press, Nairobi, in the expunged register; reason unknown."
      ]
    ]
  },
  "saeeda-begum": {
    "history": [
      [
        "Family account",
        "Sister of Hakam Ali, named in Imran Khalid's family biography."
      ]
    ]
  },
  "nasir-ali": {
    "history": [
      [
        "Family account",
        "Brother of Hakam Ali, named in the family biography. Not to be confused with Naseer Khan."
      ]
    ]
  },
  "rasheeda-begum": {
    "history": [
      [
        "Family account",
        "Sister of Hakam Ali, named in the family biography."
      ]
    ]
  },
  "fehmeeda": {
    "history": [
      [
        "Unresolved relationship",
        "Hakam Ali's biography names a sister Fehmeeda Begum. She may be this Fehmeeda, wife of Naseer Khan, but identity is unconfirmed. No extra parent link has been added."
      ]
    ]
  },
  "m-abid-ali": {
    "born": "9 October 1940",
    "died": "2024 (family account)",
    "aliases": [
      "Abid Ali"
    ],
    "history": [
      [
        "Source",
        "Zakiya Sultana's British Indian passport p. 2 lists Abid Ali, 9 October 1940. Hakam Ali's family biography records his lifespan 1940–2024."
      ]
    ]
  },
  "mohammad-khalid": {
    "born": "1942 (passport entry)",
    "history": [
      [
        "Source",
        "Zakiya Sultana's British Indian passport p. 2 lists Mohamed Khalid, apparently 1942."
      ]
    ]
  },
  "m-jafer": {
    "born": "1943 (passport entry)",
    "aliases": [
      "Muhammad Jaffer",
      "Mohamed Jaffar"
    ],
    "history": [
      [
        "Source",
        "Zakiya Sultana's British Indian passport p. 2 lists Mohamed Jaffar, apparently 1943."
      ]
    ]
  },
  "fareeda": {
    "born": "17 June 1944",
    "died": "Age five (family account)",
    "aliases": [
      "Farida Akhtar",
      "Fareeda Akhtar"
    ],
    "history": [
      [
        "Source",
        "Zakiya Sultana's passport p. 2 lists Farida Akhtar, 17 June 1944; family biography says Fareeda died at age five. Exact death date remains unknown."
      ]
    ]
  },
  "naheed-akhter": {
    "born": "1946 (passport entry)",
    "aliases": [
      "Naheeda Akhtar",
      "Naheed Akhtar"
    ],
    "history": [
      [
        "Children, family account",
        "The family names her daughter Samina, who married Imran Khalid, and her son Irfan, who is married with children. She had one more child whose name is not known yet. Her husband's name is not known."
      ],
      [
        "Source",
        "Zakiya Sultana's British Indian passport p. 2 lists Nahida Akhtar, apparently 1946."
      ]
    ]
  },
  "fakhara-parveen": {
    "aliases": [
      "Fakhara Parveen"
    ],
    "history": [
      [
        "Name discrepancy",
        "The family confirms her name is Fakhra Parveen. An earlier version of this tree spelled it Fakhara, and a family biography says Fakhra Jabeen; all mean the same person."
      ]
    ]
  }
};
for (const person of peopleList) {
  if (historicalRecords[person.id]) Object.assign(person, historicalRecords[person.id]);
}

// Whole photos, shown in the details panel of everyone listed in ids.
const familyPhotos = [
  { file: "abdul-ghani-and-children", caption: "Seated, left to right: Abdul Majeed Qureshi, Abdul Ghani, Abdul Aziz Siddique and Bashir Ahmed Qureshi. In front: Bilquees and Shafeeque Ahmed.", ids: ["abdul-ghani", "abdul-majeed-qureshi", "abdul-aziz-siddique", "bashir-ahmed-qureshi", "bilquees-abdul-ghani", "shafeeque-ahmed-qureshi"] },
  { file: "amjad-with-baby-hammad", caption: "Amjad Pervaiz Khan holding his son Hammad.", ids: ["amjad-pervaiz-khan", "hammad-amjad-khan"] },
  { file: "bashir-iqbal-garlands", caption: "Mohammad Bashir Khan and Iqbal Begum in garlands, with Sohail on the left and Tayyaba on the right.", ids: ["mohammad-basheer-khan", "iqbal-begum", "talat-jameel-sohail", "tayaba"] },
  { file: "rashida-farina-azhar", caption: "Rashida and Azhar Iqbal Khan with their daughter Farina.", ids: ["rashida-hameed", "farina-azhar-khan", "azhar-iqbal-khan"] },
  { file: "rashida-azhar-iqbal-family", caption: "Left to right: Rashida, Azhar Iqbal Khan, Iqbal Begum, Sohail, Tayyaba and Tahira.", ids: ["iqbal-begum", "rashida-hameed", "azhar-iqbal-khan", "talat-jameel-sohail", "tayaba", "tahira-ilyas"] },
  { file: "tahira-with-family", caption: "Back: Farjad, Samiha, little Aleeza and Hammad. Front: Saima, Tahira and Farina.", ids: ["tahira-ilyas", "farjad-amjad-khan", "samiha-amjad", "hammad-amjad-khan", "saima-farjad", "farina-azhar-khan", "aleeza-noor"] },
  { file: "rashida-with-grandchildren", caption: "Rashida with her grandchildren: Amjad Bilal in black, baby Jazim in white, Aleeza in yellow and Fatima in blue.", ids: ["rashida-hameed", "amjad-bilal-hashmi", "jazim-hammad-khan", "aleeza-noor", "fatima-hashmi"] },
  { file: "cake-cutting", caption: "Cutting the cake, left to right: Jazim, Aleeza, Tehmina, Amjad Bilal, Fatima and Shahzad Hashmi.", ids: ["jazim-hammad-khan", "aleeza-noor", "tehmina-azhar-khan", "amjad-bilal-hashmi", "fatima-hashmi", "shahzad-hashmi"] },
  { file: "hameed-and-saadia", caption: "Hameed Akhtar and Saadia Hameed.", ids: ["hameed-akhtar", "sadia"] },
  { file: "jazim-and-basmah", caption: "Basmah and Jazim.", ids: ["basmah-athar", "jazim-hammad-khan"] },
  { file: "abdul-aziz-and-aleeza", caption: "Abdul Aziz and Aleeza Noor.", ids: ["abdul-aziz", "aleeza-noor"] },
  { file: "cousins-in-philadelphia", caption: "Left to right: Sameen, Imaan, Hafsa and Aleeza Noor.", ids: ["sameen-bhatti", "imaan-bhatti", "hafsa-vanees", "aleeza-noor"] },
  { file: "liberty-bell-visit", caption: "Left to right: Aleeza Noor, Shahmir (back), Tahira (front), Hafsa, Vanees Karim, Sameen, Imaan, Atika, Abdul Aziz and Affan.", ids: ["aleeza-noor", "shahmir", "tahira-ilyas", "hafsa-vanees", "vanees-karim", "sameen-bhatti", "imaan-bhatti", "atika-amjad", "abdul-aziz", "affan"] },
];

// The family's moves, oldest first. "proof" says how sure we are of each one.
const journey = [
  { when: "About 1900", where: "Kenya", text: "Mohammad Sharif Khan is born, the eldest child of Nathay Khan and Nazeer Begum. It is the earliest the family remembers being in Kenya; no document has been found.", proof: "Family account", ids: ["mohammad-sharif-khan", "nathay-khan", "wazeer-begum"] },
  { when: "September 1915", where: "Lahore or Kenya", text: "Mohammad Bashir Khan is born. His passport says Lahore, but the family says Kenya.", proof: "Passport and family account", ids: ["mohammad-basheer-khan", "nathay-khan"] },
  { when: "1916", where: "Lahore, or possibly Kenya", text: "Hakam Ali is born. He later marries Nathay Khan's daughter Zakiya.", proof: "Family account", ids: ["hakim-ali"] },
  { when: "1918", where: "Kisumu, Kenya", text: "Zakiya Sultana is born by Lake Victoria. Her passport is the earliest document found so far that places the family in Kenya.", proof: "Passport", ids: ["zakiya-sultana"] },
  { when: "1919", where: "Multan", text: "Iqbal Begum is born, the daughter of Abdul Ghani.", proof: "Passport", ids: ["iqbal-begum", "abdul-ghani"] },
  { when: "1920", where: "Lahore to Kenya", text: "Muhammad Sadiq moves to Kenya with his young son Hakam Ali.", proof: "Family account", ids: ["muhammad-sadiq", "hakim-ali"] },
  { when: "1938", where: "Nakuru, Kenya", text: "Two clerks, Mohamed Basheer Khan and Mohamed Shariff Khan, are listed at the same postal box in the Kenya Gazette. Other railway staff used that box too, but they may be the brothers in this tree.", proof: "Possible match", ids: ["mohammad-basheer-khan", "mohammad-sharif-khan"] },
  { when: "April 1940", where: "Lahore and Peshawar", text: "Zakiya and Iqbal are given passports for Kenya, 17 days apart.", proof: "Passport", ids: ["zakiya-sultana", "iqbal-begum"] },
  { when: "18 May 1940", where: "Mombasa, Kenya", text: "Iqbal Begum's passport is stamped by the immigration office at the port.", proof: "Passport", ids: ["iqbal-begum"] },
  { when: "May 1942", where: "Nakuru, Kenya", text: "Amjad Pervaiz Khan is born, the son of Mohammad Bashir Khan.", proof: "Passport", ids: ["amjad-pervaiz-khan", "mohammad-basheer-khan"] },
  { when: "1946", where: "Nakuru, Kenya", text: "Azhar Iqbal Khan is born, the son of Mohammad Bashir Khan and Iqbal Begum.", proof: "Passport", ids: ["azhar-iqbal-khan", "mohammad-basheer-khan", "iqbal-begum"] },
  { when: "1946", where: "Narowal", text: "Tahira Ilyas is born, the eldest of Bashir Ahmed Qureshi and Hurmat Bano's nine children.", proof: "Family account", ids: ["tahira-ilyas", "bashir-ahmed-qureshi", "hurmat-bano"] },
  { when: "September 1946", where: "Mombasa to Bombay", text: "Iqbal Begum travels to India with four children, holding a permit to return to Kenya.", proof: "Passport", ids: ["iqbal-begum"] },
  { when: "1947", where: "Kenya to Lahore", text: "Muhammad Sadiq retires, and Hakam Ali's family goes home with him to the old city.", proof: "Family account", ids: ["muhammad-sadiq", "hakim-ali", "zakiya-sultana"] },
  { when: "After Partition", where: "Kenya to Pakistan", text: "Mohammad Sharif Khan and his family return. The year is not known.", proof: "Family account", ids: ["mohammad-sharif-khan"] },
  { when: "March 1957", where: "Peshawar", text: "Amjad Pervaiz Khan passes his matriculation from No. 4 Government High School.", proof: "School certificate", ids: ["amjad-pervaiz-khan"] },
  { when: "April 1962", where: "Lahore", text: "Amjad Pervaiz Khan passes his final trade test as an electrician, with credit.", proof: "Training certificate", ids: ["amjad-pervaiz-khan"] },
  { when: "Before November 1967", where: "Place not known", text: "Nathay Khan dies, some time before Amjad and Tahira marry.", proof: "Family account", ids: ["nathay-khan"] },
  { when: "November 1967", where: "Chuharkana, now Farooqabad", text: "Amjad marries his cousin Tahira, and they move into a company house. A WAPDA medal honours his service on the Indus Basin Project, inaugurated the same month.", proof: "Medal and family account", ids: ["amjad-pervaiz-khan", "tahira-ilyas"] },
  { when: "1975 to 1979", where: "Place not known", text: "Nazeer Begum dies, some time after February 1975.", proof: "Family account", ids: ["wazeer-begum"] },
  { when: "1979", where: "Hajj", text: "Mohammad Bashir Khan and Iqbal Begum perform Hajj together.", proof: "Passports", ids: ["mohammad-basheer-khan", "iqbal-begum"] },
  { when: "Early 1980s", where: "Doha, Qatar", text: "Amjad Pervaiz Khan, now an electrical engineer, works on the pyramid-shaped Sheraton hotel. His Pakistani passport is issued in Doha in April 1983.", proof: "Passport and family account", ids: ["amjad-pervaiz-khan"] },
  { when: "Early 1982", where: "Umrah and Doha", text: "Mohammad Bashir Khan and Iqbal Begum perform Umrah, then spend seven weeks in Doha.", proof: "Passports", ids: ["mohammad-basheer-khan", "iqbal-begum"] },
  { when: "August 1988", where: "Lahore", text: "Amjad Pervaiz Khan dies in Lahore, aged 46.", proof: "Hospital certificate", ids: ["amjad-pervaiz-khan"] },
  { when: "Date not known", where: "Kenya", text: "The family runs a fish business. Its owner, name and location are not known.", proof: "Family account", ids: ["nathay-khan"] },
  { when: "Date not known", where: "Raj Garh, Lahore", text: "Bashir Ahmed Qureshi buys a family house with money from his father, Abdul Ghani. It is named Ramzan Ashiana after his mother, Ramzan Bibi.", proof: "Family account", ids: ["bashir-ahmed-qureshi", "abdul-ghani", "ramzan-bibi"] },
];

/* ---------- Family links ---------- */

const people = new Map(peopleList.map((person) => [person.id, person]));
const childUnions = new Map();
const partnerUnions = new Map();
for (const union of unions) {
  for (const id of union.children) push(childUnions, id, union);
  for (const id of union.partners) push(partnerUnions, id, union);
}

// Everyone descended from Nathay Khan. Others join the river by marriage.
const descendants = new Set([ROOT_ID]);
(function collect(id) {
  for (const childId of getChildren(id)) {
    if (descendants.has(childId)) continue;
    descendants.add(childId);
    collect(childId);
  }
})(ROOT_ID);

const crossPartners = new Map();
for (const union of unions) {
  const [first, second] = union.partners;
  if (second && descendants.has(first) && descendants.has(second)) {
    crossPartners.set(first, second);
    crossPartners.set(second, first);
  }
}

// Cousins who married within a family that joined by marriage, such as the Qureshis.
for (const union of unions) {
  const [first, second] = union.partners;
  if (!second || descendants.has(first) || descendants.has(second)) continue;
  const shared = new Set(getAncestors(first));
  if (!getAncestors(second).some((id) => shared.has(id))) continue;
  crossPartners.set(first, second);
  crossPartners.set(second, first);
}

const marriedIn = (id, shown = () => true) => !descendants.has(id) && getSpouseIds(id).some((spouseId) => descendants.has(spouseId) && shown(spouseId));
const birthParent = (id) => (childUnions.get(id) || [])[0]?.partners[0];

// True when this person already belongs to a family drawn elsewhere on the tree, as Tahira's
// father does: he sits among Abdul Ghani's children, beside his sister Iqbal Begum.
function inDrawnFamily(id) {
  const parentId = birthParent(id);
  if (!parentId || descendants.has(id)) return false;
  return getChildren(parentId).some((childId) => childId !== id && marriedIn(childId)) || inDrawnFamily(parentId);
}

/* ---------- Page state ---------- */

const $ = (id) => document.getElementById(id);
const linksEl = $("links");
const nodesEl = $("nodes");
const viewport = $("viewport");
const world = $("world");
const searchInput = $("searchInput");
const searchResults = $("searchResults");
const detailPanel = $("detailPanel");
const dock = $("dock");
const generationsEl = $("generations");
const branchNamesEl = $("branchNames");
const journeyPanel = $("journeyPanel");
const calmMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const CARD = { width: 208, height: 70, spouse: 42, spouseGap: 6 };
const GAP = { x: 26, side: 34, row: 264, stack: 10 };
const ZOOM = { min: 0.08, max: 1.5 };
const MAIN_OPEN = [ROOT_ID, "mohammad-basheer-khan", "amjad-pervaiz-khan", "azhar-iqbal-khan", "hammad-amjad-khan"];
const BRANCH_ROOTS = {
  sharif: "mohammad-sharif-khan",
  razia: "razia-sultana",
  basheer: "mohammad-basheer-khan",
  zakiya: "zakiya-sultana",
  naseer: "naseer-khan",
  qureshi: "abdul-ghani",
};
// Where each branch is named on the full map, if not on its first person.
const BRANCH_LABEL_AT = { qureshi: "bashir-ahmed-qureshi" };
const VIEWS = [
  ["main", "Main line"],
  ["sharif", "Sharif"],
  ["razia", "Razia"],
  ["basheer", "Bashir"],
  ["zakiya", "Zakiya"],
  ["naseer", "Naseer"],
  ["qureshi", "Qureshi"],
  ["all", "Everyone"],
  ["direct", "Direct ancestors"],
  ["connected", "Marriages within the family"],
];

const state = { view: "main", selectedId: null, path: null, open: new Set(MAIN_OPEN), included: null, zoom: 0.6, panX: 0, panY: 0 };
let layout = new Map(); // id -> { x, y, height, anchor }
let toggles = []; // { id, x, y, count, isOpen }
let streams = []; // { from, to, x1, y1, x2, y2, kind }
const nodeEls = new Map();


function init() {
  renderStats();
  renderDock();
  bindControls();
  bindGestures();
  renderJourney();
  startCurrents();
  const linkedId = decodeURIComponent(location.hash.slice(1));
  setView("main");
  if (people.has(linkedId)) selectPerson(linkedId);
}

function setView(view) {
  state.view = view;
  state.selectedId = null;
  state.path = null;
  state.included = null;
  setLink(null);
  const everyone = peopleList.map((person) => person.id);

  if (view === "main") state.open = new Set(MAIN_OPEN);
  else if (view === "all") state.open = new Set(everyone);
  else if (view === "direct") {
    state.included = new Set([FOCUS_ID, ...getAncestors(FOCUS_ID), ...getSiblings(FOCUS_ID), ...getSpouseIds(FOCUS_ID)]);
    state.open = new Set(everyone);
  } else if (view === "connected") {
    state.included = new Set();
    for (const id of crossPartners.keys()) {
      for (const relative of [id, ...getAncestors(id), ...getChildren(id)]) state.included.add(relative);
    }
    state.open = new Set(everyone);
  } else if (view === "qureshi") {
    // Abdul Ghani's whole family, with the grandchildren's families closed. Tahira's husband is the
    // only one of the Khans shown besides Iqbal Begum's husband; the rest are in the Bashir view.
    const root = BRANCH_ROOTS.qureshi;
    const family = getDescendants(root).filter((id) => !descendants.has(id));
    const spouses = [root, ...family].flatMap(getSpouseIds).filter((id) => !descendants.has(id));
    state.included = new Set([ROOT_ID, ...getSpouseIds(ROOT_ID), root, ...family, ...spouses, ...getSpouseIds("iqbal-begum"), ...getSpouseIds("tahira-ilyas")]);
    state.open = new Set([ROOT_ID, ...getSpouseIds("iqbal-begum"), root, ...getChildren(root)]);
  } else {
    const root = BRANCH_ROOTS[view];
    state.open = new Set([ROOT_ID, root, ...getDescendants(root)]);
  }

  hideDetails();
  render();
  const branchRoot = BRANCH_ROOTS[view];
  frame(branchRoot ? [branchRoot, ...getSpouseIds(branchRoot), ...getDescendants(branchRoot)] : [...layout.keys()], branchRoot || ROOT_ID, view === "qureshi" && window.innerWidth > 760 ? 0.4 : undefined);
}

const FOCUS_PARENT = "hammad-amjad-khan";
const siblingOrder = arrangeSiblings();

/* ---------- Layout: children sit under their parents ---------- */

function buildLayout() {
  const shown = (id) => !state.included || state.included.has(id);
  const placed = new Set();
  layout = new Map();
  toggles = [];
  streams = [];

  const joinsTree = (id) => marriedIn(id, shown);

  // Is this member of a drawn family on screen right now?
  function isVisible(id) {
    const parentId = birthParent(id);
    if (!shown(id) || !shown(parentId)) return false;
    if (inDrawnFamily(parentId)) return state.open.has(parentId) && isVisible(parentId);
    return state.open.has(parentId) || getChildren(id).some(joinsTree);
  }

  function makeUnit(id) {
    placed.add(id);
    const unit = { id, stacked: [], side: [], kin: [], kids: [], inLaws: [] };
    let childCount = 0;
    const childIds = [];

    for (const union of partnerUnions.get(id) || []) {
      for (const partnerId of union.partners) {
        if (partnerId === id || placed.has(partnerId) || !shown(partnerId) || descendants.has(partnerId) || crossPartners.get(id) === partnerId) continue;
        placed.add(partnerId);
        const birth = (childUnions.get(partnerId) || [])[0];
        const inLawIds = birth ? birth.partners.filter(shown) : [];
        if (inLawIds.length && descendants.has(id) && inDrawnFamily(inLawIds[0])) {
          // Their parents are on the tree already, as someone else's relatives.
          if (isVisible(inLawIds[0])) {
            unit.side.push(partnerId);
            farBirths.push({ parentId: inLawIds[0], childId: partnerId });
          } else unit.stacked.push(partnerId);
          continue;
        }
        if (!inLawIds.length || !descendants.has(id)) {
          unit.stacked.push(partnerId);
          continue;
        }
        unit.side.push(partnerId);
        inLawIds.forEach((inLawId) => placed.add(inLawId));
        // A sister drawn under her husband, elsewhere on the tree, is not repeated here.
        const withHusband = (childId) => getSpouseIds(childId).some((spouseId) => !descendants.has(spouseId) && childUnions.has(spouseId) && partnerUnions.get(childId).some((item) => item.partners[0] === spouseId));
        const siblings = birth.children.filter((childId) => childId !== partnerId && shown(childId) && !withHusband(childId));
        const isOpen = state.open.has(inLawIds[0]) && siblings.length > 0;
        // Closed families still show anyone whose own child married back into the tree.
        const visible = siblings.filter((siblingId) => isOpen || getChildren(siblingId).some(joinsTree));
        const kin = visible.map(makeUnit);
        unit.kin.push(...kin.filter((item) => !item.kids.length), ...kin.filter((item) => item.kids.length));
        unit.inLaws.push({ ids: inLawIds, partnerId, siblings, visible, isOpen });
      }
      if (unionAnchor(union, shown) === id) {
        const visible = union.children.filter(shown);
        // Someone who married into the tree is drawn beside their spouse instead.
        const here = descendants.has(id) ? visible : visible.filter((childId) => !joinsTree(childId));
        if (here.length) childCount += visible.length;
        childIds.push(...here);
      }
    }

    unit.childCount = childCount;
    unit.isOpen = state.open.has(id);
    if (unit.isOpen) {
      const order = siblingOrder.get(id) || childIds;
      const kids = [...childIds].sort((a, b) => order.indexOf(a) - order.indexOf(b)).map(makeUnit);
      unit.kids = people.get(id).generation === 4 ? kids : groupSingles(kids);
    }
    return unit;
  }

  // Children with no family of their own share a column, which keeps wide rows compact.
  function groupSingles(kids) {
    const isSingle = (kid) => !kid.stacked.length && !kid.side.length && !kid.childCount && !crossPartners.has(kid.id);
    const singles = kids.filter(isSingle);
    if (singles.length < 2) return kids;
    const columns = [];
    for (let index = 0; index < singles.length; index += 3) {
      const [first, ...below] = singles.slice(index, index + 3);
      first.below = below;
      columns.push(first);
    }
    return [...kids.filter((kid) => !isSingle(kid)), ...columns];
  }

  farBirths.length = 0;
  const root = makeUnit(ROOT_ID);
  measure(root);
  position(root, 0, 0);

  // The unit with its children, then any relatives of a spouse in the free space to the right.
  function measure(unit) {
    const contour = measureOwn(unit);
    for (const kin of unit.kin) {
      const kinContour = measure(kin);
      kin.dx = -Infinity;
      kinContour.forEach(([left], depth) => {
        if (contour[depth]) kin.dx = Math.max(kin.dx, contour[depth][1] + GAP.x + (depth ? 26 : 0) - left);
      });
      kinContour.forEach(([left, right], depth) => {
        if (!contour[depth]) contour[depth] = [left + kin.dx, right + kin.dx];
        else contour[depth][1] = Math.max(contour[depth][1], right + kin.dx);
      });
    }
    return contour;
  }

  function measureOwn(unit) {
    const half = CARD.width / 2;
    unit.left = -half;
    unit.right = half;
    if (unit.side.length) {
      unit.left = -(CARD.width + GAP.side / 2);
      unit.right = CARD.width + GAP.side / 2;
    }

    const generation = people.get(unit.id).generation;
    const bareLeaves = unit.kids.length > 2 && generation === 4 && !unit.kids.some((kid) => kid.side.length || getChildren(kid.id).length);
    const contour = [[unit.left, unit.right]];

    if (bareLeaves) {
      unit.columns = unit.kids.length > 3 ? 2 : 1;
      const width = unit.columns * CARD.width + (unit.columns - 1) * GAP.x;
      contour.push([-width / 2, width / 2]);
      return contour;
    }
    if (!unit.kids.length) return contour;

    const merged = [];
    const offsets = [];
    unit.kids.forEach((kid, index) => {
      const kidContour = measure(kid);
      let shift = 0;
      if (index) {
        shift = -Infinity;
        kidContour.forEach(([left], depth) => {
          if (merged[depth]) shift = Math.max(shift, merged[depth][1] + GAP.x + (depth ? 26 : 0) - left);
        });
      }
      offsets.push(shift);
      kidContour.forEach(([left, right], depth) => {
        if (!merged[depth]) merged[depth] = [left + shift, right + shift];
        else merged[depth][1] = Math.max(merged[depth][1], right + shift);
      });
    });
    const middle = (offsets[0] + offsets[offsets.length - 1]) / 2;
    unit.kids.forEach((kid, index) => (kid.dx = offsets[index] - middle));
    merged.forEach(([left, right]) => contour.push([left - middle, right - middle]));
    return contour;
  }

  function put(id, centreX, y, height = CARD.height) {
    layout.set(id, { x: centreX - CARD.width / 2, y, height });
  }

  function stack(ids, centreX, y) {
    ids.forEach((id, index) => put(id, centreX, y + CARD.height + CARD.spouseGap + index * (CARD.spouse + CARD.spouseGap), CARD.spouse));
    return y + CARD.height + ids.length * (CARD.spouse + CARD.spouseGap);
  }

  function position(unit, centreX, y) {
    const pairShift = unit.side.length ? (CARD.width + GAP.side) / 2 : 0;
    const ownX = centreX - pairShift;
    put(unit.id, ownX, y);
    const bottom = stack(unit.stacked, ownX, y);

    unit.side.forEach((partnerId) => {
      put(partnerId, centreX + pairShift, y);
      streams.push({ kind: "marriage", from: unit.id, to: partnerId, x1: ownX + CARD.width / 2, y1: y + CARD.height / 2, x2: centreX + pairShift - CARD.width / 2, y2: y + CARD.height / 2 });
    });
    unit.kin.forEach((kin) => position(kin, centreX + kin.dx, y));

    if (unit.inLaws.length) lateUnits.push({ unit, y });
    const sourceY = bottom + 16;
    if (unit.childCount) toggles.push({ id: unit.id, x: centreX, y: sourceY, count: unit.childCount, isOpen: unit.isOpen });

    if (unit.columns) {
      const nextY = Array(unit.columns).fill(y + GAP.row);
      unit.kids.forEach((kid, index) => {
        const column = index % unit.columns;
        const row = Math.floor(index / unit.columns);
        const kidX = centreX + (column - (unit.columns - 1) / 2) * (CARD.width + GAP.x);
        const kidY = nextY[column];
        position(kid, kidX, kidY);
        nextY[column] += CARD.height + kid.stacked.length * (CARD.spouse + CARD.spouseGap) + GAP.stack;
        const fromY = row ? kidY - GAP.stack : sourceY + 12;
        streams.push({ kind: "child", from: unit.id, to: kid.id, x1: row ? kidX : centreX, y1: fromY, x2: kidX, y2: kidY });
      });
      return;
    }
    unit.kids.forEach((kid) => {
      const kidShift = kid.side.length ? (CARD.width + GAP.side) / 2 : 0;
      const kidX = centreX + kid.dx;
      position(kid, kidX, y + GAP.row);
      streams.push({ kind: "child", from: unit.id, to: kid.id, x1: centreX, y1: sourceY + 12, x2: kidX - kidShift, y2: y + GAP.row });
      (kid.below || []).forEach((single, index) => {
        const singleY = y + GAP.row + (index + 1) * (CARD.height + GAP.stack);
        put(single.id, kidX, singleY);
        streams.push({ kind: "child", from: unit.id, to: single.id, x1: kidX, y1: singleY - GAP.stack, x2: kidX, y2: singleY });
      });
    });
  }
}

const lateUnits = [];
const farBirths = []; // people who married in, whose parents are drawn elsewhere on the tree

// The free place on a row nearest to where we want a card.
function freeSpot(wanted, rowY) {
  const taken = [...layout.values()].filter((box) => Math.abs(box.y - rowY) < CARD.height);
  for (let offset = 0; offset < 400; offset += 1) {
    const free = [wanted + offset * 20, wanted - offset * 20].find((x) => taken.every((box) => Math.abs(box.x - x) >= CARD.width + 44));
    if (free !== undefined) return free;
  }
  return wanted;
}

// Parents of people who married in go on the row above, in the nearest free space.
function placeInLaws() {
  for (const { unit, y } of lateUnits.splice(0)) {
    for (const group of unit.inLaws) {
      const [mainId, ...others] = group.ids;
      const rowY = y - GAP.row;
      const x = freeSpot(layout.get(group.partnerId).x, rowY);
      layout.set(mainId, { x, y: rowY, height: CARD.height });
      others.forEach((id, index) =>
        layout.set(id, { x, y: rowY + CARD.height + CARD.spouseGap + index * (CARD.spouse + CARD.spouseGap), height: CARD.spouse }),
      );
      const bottom = rowY + CARD.height + others.length * (CARD.spouse + CARD.spouseGap);
      const centre = x + CARD.width / 2;
      const hasToggle = group.siblings.length > 0;
      if (hasToggle) toggles.push({ id: mainId, x: centre, y: bottom + 16, count: group.siblings.length + 1, isOpen: group.isOpen });
      const startY = hasToggle ? bottom + 28 : bottom;
      for (const childId of [group.partnerId, ...group.visible]) {
        const box = layout.get(childId);
        streams.push({ kind: "child", from: mainId, to: childId, x1: centre, y1: startY, x2: box.x + CARD.width / 2, y2: box.y });
      }
      // Grandparents and earlier, one row up each time.
      let childId = mainId;
      for (let parentId = birthParent(childId); parentId && !layout.has(parentId) && (!state.included || state.included.has(parentId)); parentId = birthParent(childId)) {
        const child = layout.get(childId);
        const parentY = child.y - GAP.row;
        const parentX = freeSpot(child.x, parentY);
        layout.set(parentId, { x: parentX, y: parentY, height: CARD.height });
        streams.push({ kind: "child", from: parentId, to: childId, x1: parentX + CARD.width / 2, y1: parentY + CARD.height, x2: child.x + CARD.width / 2, y2: child.y });
        childId = parentId;
      }
    }
  }
}

function addFarBirths() {
  for (const { parentId, childId } of farBirths) {
    const parent = layout.get(parentId);
    const child = layout.get(childId);
    if (!parent || !child) continue;
    const toggle = toggles.find((item) => item.id === parentId);
    const spouses = getSpouseIds(parentId).filter((id) => layout.has(id)).length;
    const startY = toggle ? toggle.y + 12 : parent.y + CARD.height + spouses * (CARD.spouse + CARD.spouseGap);
    streams.push({ kind: "child", from: parentId, to: childId, x1: parent.x + CARD.width / 2, y1: startY, x2: child.x + CARD.width / 2, y2: child.y });
  }
}

function addCrossMarriages() {
  const done = new Set();
  for (const [first, second] of crossPartners) {
    if (done.has(second) || !layout.has(first) || !layout.has(second)) continue;
    done.add(first);
    const [a, b] = [layout.get(first), layout.get(second)].sort((one, two) => one.x - two.x);
    streams.push({ kind: "cross", from: first, to: second, x1: a.x + CARD.width - 24, y1: a.y, x2: b.x + 24, y2: b.y });
  }
}

// Siblings are arranged so that cousins who married sit as close together as possible.
// Nathay Khan's own children always keep the order they have in the data.
function arrangeSiblings() {
  const order = new Map();
  for (const id of descendants) {
    const ids = (partnerUnions.get(id) || []).filter((union) => unionAnchor(union) === id).flatMap((union) => union.children);
    if (ids.length) order.set(id, ids);
  }
  const pairs = [...crossPartners].filter(([first, second]) => first < second && descendants.has(first));
  const cost = () => {
    const position = new Map();
    (function walk(id) {
      const kids = order.get(id) || [];
      const start = position.size;
      kids.forEach(walk);
      position.set(id, kids.length ? (start + position.size) / 2 : position.size);
    })(ROOT_ID);
    return pairs.reduce((sum, [first, second]) => {
      const weight = first === FOCUS_PARENT || second === FOCUS_PARENT ? 4 : 1;
      return sum + weight * Math.abs(position.get(first) - position.get(second));
    }, 0);
  };

  let best = cost();
  for (let round = 0, improved = true; improved && round < 6; round += 1) {
    improved = false;
    for (const [parentId, original] of order) {
      if (parentId === ROOT_ID) continue;
      for (const id of original) {
        const current = order.get(parentId);
        const others = current.filter((childId) => childId !== id);
        let choice = current;
        for (let slot = 0; slot <= others.length; slot += 1) {
          const attempt = [...others.slice(0, slot), id, ...others.slice(slot)];
          order.set(parentId, attempt);
          const attemptCost = cost();
          if (attemptCost < best - 0.001) {
            best = attemptCost;
            choice = attempt;
            improved = true;
          }
        }
        order.set(parentId, choice);
      }
    }
  }
  return order;
}

function unionAnchor(union, shown = () => true) {
  const blood = union.partners.filter((id) => descendants.has(id) && shown(id));
  if (blood.length < 2) return blood[0] || union.partners.find(shown);
  const childLine = familyLineById[union.children[0]];
  return blood.find((id) => familyLineById[id] === childLine) || blood[0];
}

// Nathay Khan down to this person, one ancestor per generation.
function bloodLine(id) {
  const line = [id];
  let current = id;
  while (childUnions.has(current)) {
    current = unionAnchor(childUnions.get(current)[0]);
    line.unshift(current);
  }
  return line;
}

/* ---------- Drawing ---------- */

function render() {
  const before = new Map([...layout].map(([id, box]) => [id, box]));
  buildLayout();
  placeInLaws();
  addFarBirths();
  addCrossMarriages();
  renderStreams();
  renderNodes(before);
  renderToggles();
  renderDockState();
}

function branchOf(id) {
  const person = people.get(id);
  if (person.branch !== "partner") return person.branch;
  const partnerId = getSpouseIds(id).find((spouseId) => people.get(spouseId).branch !== "partner");
  return partnerId ? people.get(partnerId).branch : "root";
}

function highlighted() {
  if (state.path) return state.path;
  if (!state.selectedId) return null;
  const id = state.selectedId;
  return new Set([id, ...getAncestors(id), ...getSpouseIds(id), ...getChildren(id)]);
}

function renderNodes(before) {
  const lit = highlighted();
  for (const [id, element] of nodeEls) {
    if (layout.has(id)) continue;
    element.remove();
    nodeEls.delete(id);
  }

  for (const [id, box] of layout) {
    const person = people.get(id);
    let element = nodeEls.get(id);
    if (!element) {
      element = document.createElement("button");
      element.type = "button";
      element.dataset.id = id;
      element.innerHTML = `${facePhoto(person)}<span class="node-name">${escapeHtml(person.name)}</span>${nodeNote(id)}`;
      nodesEl.append(element);
      nodeEls.set(id, element);
      const parentId = childUnions.has(id) ? unionAnchor(childUnions.get(id)[0]) : null;
      const start = before.get(parentId) || layout.get(parentId) || box;
      element.style.transform = `translate(${start.x}px, ${start.y}px) scale(0.9)`;
      element.style.opacity = "0";
      element.offsetWidth; // start the glide from the parent
    }
    const isSpouse = box.height === CARD.spouse;
    element.className = [
      "person-node",
      `branch-${branchOf(id)}`,
      isSpouse ? "is-spouse" : "",
      people.get(id).photo ? "has-photo" : "",
      id === state.selectedId ? "is-selected" : "",
      lit?.has(id) ? "is-lit" : "",
      lit && !lit.has(id) ? "is-muted" : "",
      id === FOCUS_ID ? "is-focus" : "",
    ].join(" ");
    element.style.height = `${box.height}px`;
    element.style.transform = `translate(${box.x}px, ${box.y}px)`;
    element.style.opacity = "";
  }
}

// "photo" in a person's record is a file name in photos/: name.jpg for the
// details panel and name-face.jpg, a small square crop, for the card.
function facePhoto(person) {
  return person.photo ? `<img class="node-photo" src="photos/${person.photo}-face.jpg" alt="" draggable="false" />` : "";
}

function nodeNote(id) {
  const person = people.get(id);
  const crossId = crossPartners.get(id);
  const years = lifeYears(person);
  const parts = [];
  if (crossId) parts.push(`married ${people.get(crossId).name}`);
  else if (years) parts.push(years);
  return parts.length ? `<span class="node-note">${escapeHtml(parts.join(" · "))}</span>` : "";
}

function lifeYears(person) {
  const year = (value) => {
    const found = String(value || "").match(/^(about |before )?.*?(\d{4}s?)/i);
    return found ? `${(found[1] || "").toLowerCase()}${found[2]}` : "";
  };
  const born = year(person.born);
  const died = year(person.died);
  if (born && died) return `${born}–${died}`;
  if (born) return `born ${born}`;
  return died ? `died ${died}` : "";
}

function renderToggles() {
  nodesEl.querySelectorAll(".toggle").forEach((element) => element.remove());
  const lit = highlighted();
  for (const toggle of toggles) {
    const element = document.createElement("button");
    element.type = "button";
    element.className = `toggle branch-${branchOf(toggle.id)}${toggle.isOpen ? " is-open" : ""}${lit && !lit.has(toggle.id) ? " is-muted" : ""}`;
    element.dataset.toggle = toggle.id;
    element.style.left = `${toggle.x}px`;
    element.style.top = `${toggle.y}px`;
    element.setAttribute("aria-expanded", String(toggle.isOpen));
    element.setAttribute("aria-label", `${toggle.isOpen ? "Hide" : "Show"} children of ${people.get(toggle.id).name}`);
    element.textContent = toggle.isOpen ? "–" : `${toggle.count} ${toggle.count === 1 ? "child" : "children"}`;
    nodesEl.append(element);
  }
}

function renderStreams() {
  const lit = highlighted();
  const shapes = streams.map((stream) => {
    const isLit = lit?.has(stream.from) && lit.has(stream.to);
    const branch = stream.kind === "cross" ? "cross" : branchOf(descendants.has(stream.from) ? stream.to : stream.from);
    const classes = `stream ${stream.kind} branch-${branch}${isLit ? " is-lit" : ""}${lit && !isLit ? " is-muted" : ""}`;
    if (stream.kind === "marriage") return `<path class="${classes} thread" d="M ${stream.x1} ${stream.y1} L ${stream.x2} ${stream.y2}"/>`;
    if (stream.kind === "cross") {
      const lift = Math.min(150, 46 + Math.abs(stream.x2 - stream.x1) * 0.08);
      return `<path class="${classes} thread" d="M ${stream.x1} ${stream.y1} C ${stream.x1 + 30} ${stream.y1 - lift}, ${stream.x2 - 30} ${stream.y2 - lift}, ${stream.x2} ${stream.y2}"/>`;
    }
    const current = isLit ? `<path class="current" d="${centreLine(stream)}"/>` : "";
    return `<path class="${classes}" d="${ribbon(stream)}"/>${current}`;
  });
  linksEl.innerHTML = shapes.join("");
  linksEl.classList.remove("is-fresh");
  linksEl.getBoundingClientRect();
  linksEl.classList.add("is-fresh");
}

function centreLine({ x1, y1, x2, y2 }) {
  const middle = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2}`;
}

// A stream that starts wide at the parents and narrows towards the child.
function ribbon({ x1, y1, x2, y2 }) {
  const wide = 8;
  const thin = 2.4;
  const middle = (y1 + y2) / 2;
  const lean = Math.sign(x2 - x1) * 5;
  return `M ${x1 - wide} ${y1} C ${x1 - wide} ${middle + lean}, ${x2 - thin} ${middle + lean}, ${x2 - thin} ${y2} L ${x2 + thin} ${y2} C ${x2 + thin} ${middle - lean}, ${x1 + wide} ${middle - lean}, ${x1 + wide} ${y1} Z`;
}

/* ---------- Moving around ---------- */

function applyTransform(glide = false) {
  world.classList.toggle("is-gliding", glide);
  world.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  renderGenerations(glide);
  renderBranchNames(glide);
}

// When cards are too small to read, name the branches instead.
function renderBranchNames(glide) {
  if (!branchNamesEl.children.length) {
    branchNamesEl.innerHTML = Object.entries(BRANCH_ROOTS).map(([branch, id]) => `<li class="branch-${branch}" data-root="${BRANCH_LABEL_AT[branch] || id}">${escapeHtml(people.get(BRANCH_LABEL_AT[branch] || id).name)}</li>`).join("");
  }
  branchNamesEl.classList.toggle("is-shown", state.zoom < 0.34 && state.view === "all" && !highlighted());
  for (const item of branchNamesEl.children) {
    const box = layout.get(item.dataset.root);
    item.hidden = !box;
    if (!box) continue;
    item.classList.toggle("is-gliding", glide);
    item.style.transform = `translate(${state.panX + (box.x + CARD.width / 2) * state.zoom}px, ${state.panY + (box.y + box.height / 2) * state.zoom}px) translate(-50%, -50%)`;
  }
}

function renderGenerations(glide) {
  if (!generationsEl.children.length) {
    const words = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh"];
    const count = Math.max(...peopleList.map((person) => person.generation));
    generationsEl.innerHTML = words.slice(0, count).map((word) => `<li>${word} generation</li>`).join("");
  }
  const last = Math.max(...[...layout.keys()].map((id) => people.get(id).generation));
  [...generationsEl.children].forEach((item, index) => {
    item.hidden = index >= last || GAP.row * state.zoom < 70;
    item.classList.toggle("is-gliding", glide);
    item.style.transform = `translateY(${state.panY + index * GAP.row * state.zoom - 30}px)`;
  });
}

function safeArea() {
  const phone = window.innerWidth <= 760;
  const area = { left: 24, right: window.innerWidth - 24, top: phone ? 136 : 112, bottom: window.innerHeight - 92 };
  if (detailPanel.classList.contains("is-open")) {
    if (phone) area.bottom = window.innerHeight * 0.46;
    else area.right = window.innerWidth - 420;
  }
  return area;
}

function frame(ids, anchorId, smallest) {
  const boxes = ids.map((id) => layout.get(id)).filter(Boolean);
  if (!boxes.length) return;
  const left = Math.min(...boxes.map((box) => box.x));
  const right = Math.max(...boxes.map((box) => box.x + CARD.width));
  const top = Math.min(...boxes.map((box) => box.y));
  const bottom = Math.max(...boxes.map((box) => box.y + box.height));
  const area = safeArea();
  const fit = Math.min((area.right - area.left) / (right - left), (area.bottom - area.top) / (bottom - top), 1);
  const readable = window.innerWidth <= 760 ? 0.66 : 0.68;
  const wantsOverview = state.view === "all";

  state.zoom = clamp(Math.max(fit, smallest ?? (wantsOverview ? (window.innerWidth <= 760 ? 0.3 : 0) : readable)), ZOOM.min, ZOOM.max);
  const fits = fit >= state.zoom - 0.001;
  const anchor = layout.get(anchorId);
  const focusX = fits || !anchor ? (left + right) / 2 : anchor.x + CARD.width / 2;
  state.panX = (area.left + area.right) / 2 - focusX * state.zoom;
  state.panY = fits ? (area.top + area.bottom) / 2 - ((top + bottom) / 2) * state.zoom : area.top - top * state.zoom;
  applyTransform(true);
}

function centreOn(id, zoom) {
  const box = layout.get(id);
  if (!box) return;
  const area = safeArea();
  state.zoom = clamp(zoom, ZOOM.min, ZOOM.max);
  state.panX = (area.left + area.right) / 2 - (box.x + CARD.width / 2) * state.zoom;
  state.panY = (area.top + area.bottom) / 2 - (box.y + box.height / 2) * state.zoom;
  applyTransform(true);
}

function zoomAt(x, y, factor, glide = false) {
  const zoom = clamp(state.zoom * factor, ZOOM.min, ZOOM.max);
  state.panX = x - ((x - state.panX) / state.zoom) * zoom;
  state.panY = y - ((y - state.panY) / state.zoom) * zoom;
  state.zoom = zoom;
  applyTransform(glide);
}

function toggleBranch(id) {
  const old = layout.get(id);
  if (state.open.has(id)) state.open.delete(id);
  else state.open.add(id);
  render();
  const now = layout.get(id);
  // Keep the card you tapped still while the rest flows around it.
  state.panX += (old.x - now.x) * state.zoom;
  state.panY += (old.y - now.y) * state.zoom;
  applyTransform(true);
}

function showEveryoneIfHidden(ids) {
  if (!state.included || ids.every((id) => state.included.has(id))) return;
  state.included = null;
  state.view = "main";
  state.open = new Set(MAIN_OPEN);
}

function selectPerson(id) {
  closeJourney();
  showEveryoneIfHidden([id]);
  reveal(id);
  state.selectedId = id;
  state.path = null;
  render();
  renderDetails(id);
  centreOn(id, Math.max(state.zoom, 0.72));
  setLink(id);
}

/* ---------- Links to one person ---------- */

function setLink(id) {
  const link = id ? `#${id}` : location.pathname + location.search;
  if ((location.hash.slice(1) || null) !== id) history.pushState(null, "", link);
}

function openFromLink() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (people.has(id)) selectPerson(id);
  else if (state.selectedId || state.path) clearSelection();
}

async function copyLink(button) {
  try {
    await navigator.clipboard.writeText(location.href);
    button.textContent = "Link copied";
  } catch {
    button.textContent = "Copy the address from your browser";
  }
}

/* ---------- How two people are related ---------- */

// Every ancestor of a person with the steps back to them, closest route first.
function routesUp(id) {
  const routes = new Map([[id, [id]]]);
  const queue = [id];
  while (queue.length) {
    const current = queue.shift();
    for (const parentId of getParents(current)) {
      if (routes.has(parentId)) continue;
      routes.set(parentId, [...routes.get(current), parentId]);
      queue.push(parentId);
    }
  }
  return routes;
}

function bloodRelation(fromId, toId) {
  const from = routesUp(fromId);
  const to = routesUp(toId);
  let best = null;
  for (const [sharedId, up] of from) {
    const down = to.get(sharedId);
    if (!down) continue;
    const length = up.length + down.length;
    if (!best || length < best.length) best = { length, up, down };
  }
  if (!best) return null;
  return { word: kinWord(best.up.length - 1, best.down.length - 1), route: [...best.up, ...best.down.slice(0, -1).reverse()] };
}

function kinWord(up, down) {
  const greats = (count) => "great-".repeat(Math.max(0, count));
  if (!up && !down) return "the same person";
  if (!down) return up === 1 ? "parent" : `${greats(up - 2)}grandparent`;
  if (!up) return down === 1 ? "child" : `${greats(down - 2)}grandchild`;
  if (up === 1 && down === 1) return "brother or sister";
  if (down === 1) return `${greats(up - 2)}aunt or ${greats(up - 2)}uncle`;
  if (up === 1) return `${greats(down - 2)}niece or ${greats(down - 2)}nephew`;
  const degree = ["", "first", "second", "third", "fourth", "fifth"][Math.min(up, down) - 1];
  const removed = Math.abs(up - down);
  return `${degree} cousin${removed ? `, ${["", "once", "twice", "three times", "four times"][removed]} removed` : ""}`;
}

function describeRelation(fromId, toId) {
  const from = people.get(fromId).name;
  const to = people.get(toId).name;
  const blood = bloodRelation(fromId, toId);
  if (getSpouseIds(fromId).includes(toId)) {
    const also = blood ? ` They are also ${blood.word.replace("cousin", "cousins")}.` : "";
    const former = getSpouses(fromId).find((item) => item.id === toId).former;
    return { text: `${to} and ${from} ${former ? "were" : "are"} married.${also}`, route: blood ? blood.route : [fromId, toId] };
  }
  if (blood) return { text: `${to} is ${from}'s ${blood.word}.`, route: blood.route };

  const options = [];
  for (const spouseId of getSpouseIds(toId)) {
    const link = bloodRelation(fromId, spouseId);
    if (link) options.push({ text: `${to} ${getSpouses(toId).find((item) => item.id === spouseId).former ? "was" : "is"} married to ${people.get(spouseId).name}, who is ${from}'s ${link.word}.`, route: [...link.route, toId] });
  }
  for (const spouseId of getSpouseIds(fromId)) {
    const link = bloodRelation(spouseId, toId);
    if (link) options.push({ text: `${to} is the ${link.word} of ${from}'s spouse, ${people.get(spouseId).name}.`, route: [fromId, ...link.route] });
  }
  if (options.length) return options.sort((a, b) => a.route.length - b.route.length)[0];
  return { text: `${from} and ${to} are connected through marriage.`, route: shortestRoute(fromId, toId) };
}

function shortestRoute(fromId, toId) {
  const routes = new Map([[fromId, [fromId]]]);
  const queue = [fromId];
  while (queue.length) {
    const current = queue.shift();
    if (current === toId) return routes.get(current);
    for (const nextId of [...getParents(current), ...getSpouseIds(current), ...getChildren(current)]) {
      if (routes.has(nextId)) continue;
      routes.set(nextId, [...routes.get(current), nextId]);
      queue.push(nextId);
    }
  }
  return [fromId, toId];
}

function showRelation(fromId, toId) {
  const relation = describeRelation(fromId, toId);
  const { route } = relation;
  showEveryoneIfHidden(route);
  route.forEach(reveal);
  state.selectedId = null;
  state.path = new Set(route);
  // Streams leave from the parent on the tree's own side, so light that parent too.
  route.forEach((id, index) => {
    for (const nearId of [route[index - 1], route[index + 1]]) {
      const birth = (childUnions.get(id) || [])[0];
      if (birth?.partners.includes(nearId)) state.path.add(unionAnchor(birth));
    }
  });

  detailPanel.className = "detail-panel is-open branch-root";
  detailPanel.innerHTML = `
    <div class="detail-head relation-head">
      <h2>${escapeHtml(relation.text)}</h2>
      ${closeButton}
    </div>
    <section><h3>How they connect</h3><ol class="descent">${route.map((id, index) => `<li class="branch-${branchOf(id)}">${personButton(id)}${index ? `<small>${stepWord(route[index - 1], id)}</small>` : ""}</li>`).join("")}</ol></section>
    ${relationForm(fromId, "Compare with someone else")}
  `;
  detailPanel.scrollTop = 0;
  setLink(null);
  render();
  frame([...state.path], route[Math.floor(route.length / 2)], 0.2);
}

function stepWord(previousId, id) {
  const name = people.get(previousId).name;
  if (getParents(previousId).includes(id)) return `parent of ${escapeHtml(name)}`;
  if (getChildren(previousId).includes(id)) return `child of ${escapeHtml(name)}`;
  return `married to ${escapeHtml(name)}`;
}

function relationForm(fromId, label) {
  return `<section class="relate" data-from="${fromId}"><label for="relateInput">${escapeHtml(label)}</label><input id="relateInput" type="search" autocomplete="off" placeholder="Type a name" /><div class="relate-results"></div></section>`;
}

/* ---------- Our journey ---------- */

function renderJourney() {
  $("journeyList").innerHTML = journey
    .map((stop, index) => {
      const bend = index % 2 ? "M 74 0 C 74 45, 26 55, 26 100" : "M 26 0 C 26 45, 74 55, 74 100";
      return `
        <li>
          <svg class="bend" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${bend}"/><path class="current" d="${bend}"/></svg>
          <div class="stop">
            <p class="when">${escapeHtml(stop.when)}</p>
            <h3>${escapeHtml(stop.where)}</h3>
            <p>${escapeHtml(stop.text)}</p>
            <p class="proof${stop.proof === "Possible match" ? " is-unsure" : ""}">${escapeHtml(stop.proof)}</p>
            <div class="people-row">${stop.ids.map(personButton).join("")}</div>
          </div>
        </li>`;
    })
    .join("");
}

function openJourney() {
  journeyPanel.classList.add("is-open");
  journeyPanel.scrollTop = 0;
  $("journeyClose").focus();
}

function closeJourney() {
  journeyPanel.classList.remove("is-open");
}

// Open whatever has to be open for this person to be on screen.
function reveal(id) {
  if (descendants.has(id)) {
    bloodLine(id).slice(0, -1).forEach((ancestorId) => state.open.add(ancestorId));
    return;
  }
  const spouses = getSpouseIds(id);
  const spouseInTree = spouses.find((spouseId) => descendants.has(spouseId));
  if (spouseInTree) return reveal(spouseInTree);

  // Someone drawn under a spouse who has parents on the tree.
  const host = spouses.find((spouseId) => crossPartners.get(id) !== spouseId && childUnions.has(spouseId) && partnerUnions.get(id).some((union) => union.partners[0] === spouseId));
  if (host) return reveal(host);

  const drawn = inDrawnFamily(id);
  const child = getChildren(id).find((childId) => marriedIn(childId));
  if (!drawn && child) return reveal(child);

  const parentId = birthParent(id);
  if (parentId && (drawn || !getChildren(id).length)) {
    state.open.add(parentId);
    const sibling = getChildren(parentId).find((childId) => marriedIn(childId));
    return reveal(!inDrawnFamily(parentId) && sibling ? sibling : parentId);
  }
  if (getChildren(id).length) reveal(getChildren(id)[0]);
}

function clearSelection() {
  state.selectedId = null;
  state.path = null;
  hideDetails();
  render();
  setLink(null);
}

function bindControls() {
  $("journeyButton").addEventListener("click", openJourney);
  $("journeyClose").addEventListener("click", () => {
    closeJourney();
    $("journeyButton").focus();
  });
  journeyPanel.addEventListener("click", (event) => {
    const link = event.target.closest("[data-select-id]");
    if (link) selectPerson(link.dataset.selectId);
  });
  window.addEventListener("popstate", openFromLink);
  dock.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-view]");
    if (chip) setView(chip.dataset.view);
  });
  $("homeButton").addEventListener("click", () => setView("main"));
  $("zoomOut").addEventListener("click", () => zoomAt(window.innerWidth / 2, window.innerHeight / 2, 0.78, true));
  $("zoomIn").addEventListener("click", () => zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1.28, true));
  $("zoomFit").addEventListener("click", () => frame([...layout.keys()], state.selectedId || ROOT_ID));

  searchInput.addEventListener("input", renderSearch);
  searchInput.addEventListener("focus", renderSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSearch();
    if (event.key === "Enter") searchResults.querySelector("button")?.click();
    if (event.key === "ArrowDown") {
      event.preventDefault();
      searchResults.querySelector("button")?.focus();
    }
  });
  searchResults.addEventListener("click", (event) => {
    const result = event.target.closest("[data-select-id]");
    if (!result) return;
    closeSearch();
    searchInput.value = "";
    selectPerson(result.dataset.selectId);
  });

  detailPanel.addEventListener("click", (event) => {
    if (event.target.closest(".detail-close")) clearSelection();
    const copy = event.target.closest(".copy-link");
    if (copy) copyLink(copy);
    const relative = event.target.closest("[data-relate-id]");
    if (relative) {
      showRelation(relative.closest(".relate").dataset.from, relative.dataset.relateId);
      return;
    }
    const link = event.target.closest("[data-select-id]");
    if (link) selectPerson(link.dataset.selectId);
  });
  detailPanel.addEventListener("input", (event) => {
    const form = event.target.closest(".relate");
    if (!form) return;
    const found = findPeople(event.target.value).filter((person) => person.id !== form.dataset.from).slice(0, 5);
    form.querySelector(".relate-results").innerHTML = found.map((person) => resultButton(person, "relate-id")).join("");
    form.scrollIntoView({ block: "nearest" });
  });
  detailPanel.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.id === "relateInput") detailPanel.querySelector("[data-relate-id]")?.click();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || document.activeElement === searchInput) return;
    if (journeyPanel.classList.contains("is-open")) closeJourney();
    else if (state.selectedId || state.path) clearSelection();
  });
  window.addEventListener("resize", () => (state.selectedId ? centreOn(state.selectedId, state.zoom) : frame([...layout.keys()], BRANCH_ROOTS[state.view] || ROOT_ID)));
}

function bindGestures() {
  const pointers = new Map();
  let gesture = null;
  let tapTarget = null;
  let moved = false;

  const activate = (target) => {
    if (target?.dataset.toggle) toggleBranch(target.dataset.toggle);
    else if (target?.dataset.id) selectPerson(target.dataset.id);
  };

  // Keyboard activation. Taps are handled below so that dragging never opens a card.
  nodesEl.addEventListener("click", (event) => {
    if (event.detail === 0) activate(event.target.closest("button"));
  });

  const begin = () => {
    const points = [...pointers.values()];
    if (points.length >= 2) {
      const [a, b] = points;
      gesture = { distance: Math.max(12, Math.hypot(a.x - b.x, a.y - b.y)), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    } else gesture = points.length ? { ...points[0] } : null;
  };

  viewport.addEventListener("pointerdown", (event) => {
    if (event.button > 0) return;
    closeSearch();
    searchInput.blur();
    if (!pointers.size) {
      tapTarget = event.target.closest("button");
      moved = false;
    } else moved = true;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY });
    viewport.setPointerCapture?.(event.pointerId);
    begin();
  });

  viewport.addEventListener("pointermove", (event) => {
    const point = pointers.get(event.pointerId);
    if (!point) return;
    point.x = event.clientX;
    point.y = event.clientY;
    if (!moved && Math.hypot(point.x - point.startX, point.y - point.startY) < 6) return;
    if (!moved) {
      moved = true;
      begin();
      viewport.classList.add("is-dragging");
    }
    const points = [...pointers.values()];
    if (points.length >= 2) {
      const [a, b] = points;
      const distance = Math.max(12, Math.hypot(a.x - b.x, a.y - b.y));
      const x = (a.x + b.x) / 2;
      const y = (a.y + b.y) / 2;
      state.panX += x - gesture.x;
      state.panY += y - gesture.y;
      zoomAt(x, y, distance / gesture.distance);
      gesture = { distance, x, y };
      return;
    }
    state.panX += point.x - gesture.x;
    state.panY += point.y - gesture.y;
    gesture = { x: point.x, y: point.y };
    applyTransform();
  });

  const end = (event) => {
    if (!pointers.delete(event.pointerId)) return;
    if (!pointers.size) {
      viewport.classList.remove("is-dragging");
      if (!moved && event.type === "pointerup") activate(tapTarget);
      tapTarget = null;
    }
    begin();
  };
  viewport.addEventListener("pointerup", end);
  viewport.addEventListener("pointercancel", end);
  viewport.addEventListener("scroll", () => viewport.scrollTo(0, 0));
  viewport.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      zoomAt(event.clientX, event.clientY, Math.exp(-clamp(event.deltaY, -120, 120) * 0.0014));
    },
    { passive: false },
  );
}

/* ---------- Header, dock and search ---------- */

function renderStats() {
  const marriages = unions.filter((union) => union.partners.length >= 2 || union.spouseLabel).length;
  const generations = Math.max(...peopleList.map((person) => person.generation));
  $("stats").textContent = `${peopleList.length} people, ${marriages} marriages, ${generations} generations`;
}

function renderDock() {
  dock.innerHTML = VIEWS.map(([view, label]) => {
    const dot = BRANCH_ROOTS[view] ? `<i class="dot branch-${view}" aria-hidden="true"></i>` : "";
    return `<button type="button" data-view="${view}">${dot}${escapeHtml(label)}</button>`;
  }).join("");
}

function renderDockState() {
  dock.querySelectorAll("[data-view]").forEach((chip) => {
    const isActive = chip.dataset.view === state.view;
    chip.setAttribute("aria-pressed", String(isActive));
    if (isActive) dock.scrollTo({ left: chip.offsetLeft - dock.clientWidth / 2 + chip.offsetWidth / 2, behavior: calmMotion.matches ? "auto" : "smooth" });
  });
}

function closeSearch() {
  searchResults.classList.remove("is-open");
}

function renderSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    closeSearch();
    return;
  }

  const matches = findPeople(query).slice(0, 8);
  searchResults.innerHTML = matches.length
    ? matches.map((person) => resultButton(person, "select-id")).join("")
    : `<p>No one by that name yet. Try a first name or another spelling.</p>`;
  searchResults.classList.add("is-open");
}

function resultButton(person, key) {
  return `<button type="button" data-${key}="${person.id}"><i class="dot branch-${branchOf(person.id)}" aria-hidden="true"></i><span>${escapeHtml(person.name)}<small>${escapeHtml(searchNote(person))}</small></span></button>`;
}

function findPeople(text) {
  const query = text.trim().toLowerCase();
  if (!query) return [];
  return peopleList
    .map((person) => {
      const name = person.name.toLowerCase();
      const otherNames = [...(person.aliases || []), ...(person.formerNames || []), ...(person.reportedNames || [])].join(" ").toLowerCase();
      const spouses = getSpouses(person.id).map((item) => item.name || item.label).join(" ").toLowerCase();
      let score = null;
      if (name.startsWith(query)) score = 0;
      else if (name.includes(query) || otherNames.includes(query)) score = 1;
      else if (spouses.includes(query)) score = 2;
      else if (getFamilyLineLabel(person.id).toLowerCase().includes(query)) score = 3;
      else if ((branchLabels[person.branch] || "").toLowerCase().includes(query)) score = 4;
      return { person, score };
    })
    .filter((item) => item.score !== null)
    .sort((a, b) => a.score - b.score || a.person.name.localeCompare(b.person.name))
    .map((item) => item.person);
}

// Several people share a first name, so say whose child or spouse each one is.
function searchNote(person) {
  const parents = getParents(person.id).map((id) => people.get(id).name);
  if (parents.length) return `Child of ${parents.join(" and ")}`;
  const spouses = getSpouses(person.id).map((item) => item.name).filter(Boolean);
  if (spouses.length) return `Married ${spouses.join(" and ")}`;
  const children = getChildren(person.id).map((id) => people.get(id).name);
  return children.length ? `Parent of ${children.join(" and ")}` : getFamilyLineLabel(person.id);
}

/* ---------- Person details ---------- */

const closeButton = `<button class="detail-close" type="button" aria-label="Close details"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button>`;

function renderDetails(id) {
  const person = people.get(id);
  const line = bloodLine(id);
  const facts = [
    ["Born", [person.born, person.birthplace].filter(Boolean).join(", ")],
    ["Died", person.died],
    ["Work", person.occupation],
    ["Earlier name", person.formerNames?.join(", ")],
    ["Also known as", person.aliases?.join(", ")],
    ["Reported birth name, unverified", person.reportedNames?.[0]],
  ].filter(([, value]) => value);
  const spouses = getSpouses(id);

  detailPanel.className = `detail-panel is-open branch-${branchOf(id)}`;
  detailPanel.innerHTML = `
    <div class="detail-head">
      ${person.photo ? `<img class="portrait" src="photos/${person.photo}.jpg" alt="Portrait of ${escapeHtml(person.name)}" />` : `<span class="medallion" aria-hidden="true">${escapeHtml(initials(person.name))}</span>`}
      <div>
        <h2>${escapeHtml(person.name)}</h2>
        <p>${escapeHtml(getFamilyLineLabel(id))}</p>
      </div>
      ${closeButton}
    </div>
    ${line.length > 1 ? `<section><h3>Line from ${escapeHtml(people.get(line[0]).name)}</h3><ol class="descent">${line.map((lineId) => `<li>${lineId === id ? `<strong>${escapeHtml(people.get(lineId).name)}</strong>` : personButton(lineId)}</li>`).join("")}</ol></section>` : ""}
    ${facts.length ? `<dl>${facts.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>` : ""}
    ${peopleRow("Parents", getParents(id).map(personButton))}
    ${person.possibleParent ? `<section class="possible-parent"><h3>Possible father</h3><strong>${escapeHtml(person.possibleParent.name)}</strong><p>${escapeHtml(person.possibleParent.text)}</p></section>` : ""}
    ${peopleRow("Former spouse", spouses.filter((item) => item.former).map((item) => personButton(item.id)))}
    ${peopleRow(spouses.filter((item) => !item.former).length > 1 ? "Spouses" : "Spouse", spouses.filter((item) => !item.former).map((item) => (item.id ? personButton(item.id) : `<span>${escapeHtml(item.label)}</span>`)))}
    ${peopleRow("Children", getChildren(id).map(personButton))}
    ${peopleRow("Brothers and sisters", getSiblings(id).map(personButton))}
    ${familyPhotos.filter((photo) => photo.ids.includes(id)).map((photo) => `<figure class="family-photo"><a href="photos/family/${photo.file}.jpg" target="_blank" rel="noopener" aria-label="Open the full photo"><img src="photos/family/${photo.file}.jpg" alt="${escapeHtml(photo.caption)}" /></a><figcaption>${escapeHtml(photo.caption)}</figcaption></figure>`).join("")}
    ${person.history?.length ? `<details><summary>Sources and research (${person.history.length})</summary>${person.history.map(([label, text]) => `<div class="source"><h4>${escapeHtml(label)}</h4><p>${escapeHtml(text)}</p></div>`).join("")}</details>` : ""}
    ${relationForm(id, `How is ${person.name} related to someone?`)}
    <button class="copy-link" type="button">Copy a link to this person</button>
  `;
  detailPanel.scrollTop = 0;
}

function hideDetails() {
  detailPanel.classList.remove("is-open");
}

function peopleRow(label, items) {
  return items.length ? `<section><h3>${label}</h3><div class="people-row">${items.join("")}</div></section>` : "";
}

function personButton(id) {
  return `<button class="name-button" type="button" data-select-id="${id}">${escapeHtml(people.get(id).name)}</button>`;
}

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("");
}

/* ---------- Relationships ---------- */

// False when a spouse is not confirmed as the parent of that child.
function isParentIn(union, parentId, childId) {
  const known = union.onlyParentOf?.[parentId];
  return !known || known.includes(childId);
}

function getParents(id) {
  return unique((childUnions.get(id) || []).flatMap((union) => union.partners.filter((parentId) => isParentIn(union, parentId, id))));
}

function getChildren(id) {
  return unique((partnerUnions.get(id) || []).flatMap((union) => union.children.filter((childId) => isParentIn(union, id, childId))));
}

function getSpouses(id) {
  return (partnerUnions.get(id) || []).flatMap((union) => {
    const others = union.partners.filter((partnerId) => partnerId !== id);
    if (!others.length) return union.spouseLabel ? [{ label: union.spouseLabel }] : [];
    return others.map((partnerId) => ({ id: partnerId, name: people.get(partnerId).name, former: union.former }));
  });
}

function getSpouseIds(id) {
  return getSpouses(id).map((item) => item.id).filter(Boolean);
}

function getSiblings(id) {
  return unique(getParents(id).flatMap(getChildren)).filter((childId) => childId !== id);
}

function getAncestors(id, found = new Set()) {
  for (const parentId of getParents(id)) {
    if (found.has(parentId)) continue;
    found.add(parentId);
    getAncestors(parentId, found);
  }
  return [...found];
}

function getDescendants(id, found = new Set()) {
  for (const childId of getChildren(id)) {
    if (found.has(childId)) continue;
    found.add(childId);
    getDescendants(childId, found);
  }
  return [...found];
}

function getFamilyLineLabel(id) {
  return familyLineById[id] || branchLabels[people.get(id)?.branch] || "Family line unknown";
}

/* ---------- Helpers ---------- */

function push(map, key, value) {
  if (!map.has(key)) map.set(key, []);
  map.get(key).push(value);
}

function unique(items) {
  return [...new Set(items)];
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ---------- Background: slow currents, one per branch ---------- */

function startCurrents() {
  const canvas = $("waterCanvas");
  const context = canvas.getContext("2d");
  const colours = ["232,170,98", "222,138,166", "106,219,207", "173,158,236", "160,206,128"];
  let lastDraw = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    draw(performance.now());
  }

  function draw(time) {
    const { width, height } = canvas;
    const t = calmMotion.matches ? 0 : time / 9000;
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1.2;
    colours.forEach((colour, band) => {
      for (let strand = 0; strand < 7; strand += 1) {
        const base = height * (0.12 + band * 0.19) + strand * 11;
        context.strokeStyle = `rgba(${colour}, ${0.15 - strand * 0.017})`;
        context.beginPath();
        for (let x = -40; x <= width + 40; x += 36) {
          const y = base + Math.sin(x / 310 + band * 1.7 + t + strand * 0.09) * 46 + Math.sin(x / 127 - t * 1.4 + band + strand * 0.16) * 13;
          if (x === -40) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
    });
  }

  function tick(time) {
    if (!document.hidden && !calmMotion.matches && time - lastDraw > 40) {
      lastDraw = time;
      draw(time);
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(tick);
}

init();
