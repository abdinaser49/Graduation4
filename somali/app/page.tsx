'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface Question {
  id: number;
  chapter: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const quizQuestions: Question[] = [
  {
    id: 1,
    chapter: 'Introduction',
    question: 'Waa maxay cinwaanka daraasadda?',
    options: [
      'Generative AI for Higher Education in Somalia: Balancing Innovation with Ethical Perspectives and Challenges.',
      'AI in Africa: Opportunities and Challenges in the 21st Century.',
      'The impact of ChatGPT in Mogadishu Schools.',
      'Technology and Education in Somalia: A New Framework.'
    ],
    correctAnswer: 0,
    explanation: 'Cinwaanka daraasadda waa Generative AI for Higher Education in Somalia: Balancing Innovation with Ethical Perspectives and Challenges.'
  },
  {
    id: 2,
    chapter: 'Introduction',
    question: 'Waa maxay Generative AI?',
    options: [
      'Waa sirdoon macmal ah oo bartay qaab-dhismeedka xogta si uu u abuuro nuxur cusub.',
      'Waa barnaamij kombiyuutar oo xisaabiyo nambarada kaliya.',
      'Waa qalab internet-ka lagu baadho sidda Google.',
      'Waa nooc ka mid ah aaladaha lagu keydiyo xogta.'
    ],
    correctAnswer: 0,
    explanation: 'Waa sirdoon macmal ah oo bartay qaab-dhismeedka xogta si uu u abuuro nuxur cusub.'
  },
  {
    id: 3,
    chapter: 'Introduction',
    question: 'Maxaa ka duwan Generative AI iyo AI-gii hore?',
    options: [
      'AI-gii hore wuxuu sameyn jiray saadaalin iyo kala soocid, halka Generative AI uu abuuro wax cusub.',
      'AI-gii hore wuu ka jawaabi jiray su\'aalo, halka kan cudub aanu awoodin.',
      'Labaduba waa isku mid laakiin magaca ayaa kala duwan.',
      'Generative AI wuxuu isticmaalaa koronto in ka yar AI-gii hore.'
    ],
    correctAnswer: 0,
    explanation: 'AI-gii hore wuxuu sameyn jiray saadaalin iyo kala soocid, halka Generative AI uu abuuro wax cusub.'
  },
  {
    id: 4,
    chapter: 'Introduction',
    question: 'Goormuu ChatGPT soo baxay?',
    options: [
      'Sanadkii 2022.',
      'Sanadkii 2019.',
      'Sanadkii 2020.',
      'Sanadkii 2023.'
    ],
    correctAnswer: 0,
    explanation: 'Sanadkii 2022.'
  },
  {
    id: 5,
    chapter: 'Problem Statement',
    question: 'Waa maxay dhibaatada ugu weyn ee daraasaddu ka hadlaysay?',
    options: [
      'Sida loo dheellitiri karo faa\'iidooyinka AI iyo arrimaha anshaxa iyo caqabadaha ka jira jaamacadaha Soomaaliya.',
      'Sida internet-ka dalka loogu baahin karo guud ahaan gobolada.',
      'Sida jaamacadaha loo siin lahaa qalab cusub oo AI ah.',
      'Sida loo joojin karo isticmaalka ChatGPT ee ardayda Soomaaliyeed.'
    ],
    correctAnswer: 0,
    explanation: 'Sida loo dheellitiri karo faa\'iidooyinka AI iyo arrimaha anshaxa iyo caqabadaha ka jira jaamacadaha Soomaaliya.'
  },
  {
    id: 6,
    chapter: 'Problem Statement',
    question: 'Waa maxay Problem Statement-ka?',
    options: [
      'Isticmaalka AI waa mid kooban oo aan nidaamsanayn, jaamacaduhuna ma laha siyaasado cad.',
      'Ardayda oo aan haysan moobaylo ay ku galaan AI.',
      'Dawladda oo gabi ahaanba mamnuucday barashada teknoolojiyadda.',
      'Internet-ka Soomaaliya oo aad u gaabiya.'
    ],
    correctAnswer: 0,
    explanation: 'Isticmaalka AI waa mid kooban oo aan nidaamsanayn, jaamacaduhuna ma laha siyaasado cad.'
  },
  {
    id: 7,
    chapter: 'Objectives',
    question: 'Waa maxay ujeeddada guud?',
    options: [
      'In la baaro isticmaalka Generative AI ee waxbarashada sare ee Soomaaliya iyadoo la isku dheellitirayo hal-abuurka, anshaxa iyo caqabadaha.',
      'In la dhiso jaamacad weyn oo baraneysa Generative AI kaliya.',
      'In lacag laga dhex sameeyo isticmaalka ChatGPT.',
      'In ardayda loogu badalo in ay isticmaalaan AI bedelkii ay caadi ahaan u fikiri lahaayeen.'
    ],
    correctAnswer: 0,
    explanation: 'In la baaro isticmaalka Generative AI ee waxbarashada sare ee Soomaaliya iyadoo la isku dheellitirayo hal-abuurka, anshaxa iyo caqabadaha.'
  },
  {
    id: 8,
    chapter: 'Objectives',
    question: 'Waa maxay ujeeddada koowaad?',
    options: [
      'In la ogaado heerka korsashada AI ee jaamacadaha Soomaaliya.',
      'In la ogaado imisa computer oo yaalla jaamacadaha.',
      'In la soo saaro magacyada maclimiinta isticmaala AI.',
      'In dowladda xog laga siiyo saameynta internet-ka.'
    ],
    correctAnswer: 0,
    explanation: 'In la ogaado heerka korsashada AI ee jaamacadaha Soomaaliya.'
  },
  {
    id: 9,
    chapter: 'Objectives',
    question: 'Waa maxay ujeeddada labaad?',
    options: [
      'In la qiimeeyo saamaynta AI ku leedahay waxbarashada iyo wax dhigista.',
      'In la abuuro shabakad u gaar ah jaamacadaha.',
      'In la dhimo kharashka ardayda kaga baxa buugaagta.',
      'In shaqaalaha jaamacadaha labaro sida website loo sameeyo.'
    ],
    correctAnswer: 0,
    explanation: 'In la qiimeeyo saamaynta AI ku leedahay waxbarashada iyo wax dhigista.'
  },
  {
    id: 10,
    chapter: 'Objectives',
    question: 'Waa maxay ujeeddada saddexaad?',
    options: [
      'In la baaro arrimaha anshaxa iyo caqabadaha AI.',
      'In ardayda qishka ka ilaaliso in ay imtixaanka ku dhacaan.',
      'In la gooyo isgaarsiinta internet-ka waqtiga imtixaanada.',
      'In jaamacadaha laga dhaero barashada AI-ga.'
    ],
    correctAnswer: 0,
    explanation: 'In la baaro arrimaha anshaxa iyo caqabadaha AI.'
  },
  {
    id: 11,
    chapter: 'Research Gap',
    question: 'Waa maxay Research Gap?',
    options: [
      'Daraasado kooban ayaa laga sameeyay Soomaaliya, mana jirin daraasad si isku mar ah u eegaysa hal-abuurka, anshaxa iyo caqabadaha AI.',
      'In majiraan cid aqoon uleh AI meel kasta uu joogo Soomaaliya.',
      'Dawladii hore oosameysay cilmi-baaris dhameystiran balse luntay.',
      'In ardaydu iska diideen in lala sameeyo waraysi cilmiyeed.'
    ],
    correctAnswer: 0,
    explanation: 'Daraasado kooban ayaa laga sameeyay Soomaaliya, mana jirin daraasad si isku mar ah u eegaysa hal-abuurka, anshaxa iyo caqabadaha AI.'
  },
  {
    id: 12,
    chapter: 'Methodology',
    question: 'Magaalooyinkee ayaa daraasadda laga sameeyay?',
    options: [
      'Muqdisho, Hargeysa, Garowe iyo Kismaayo.',
      'Muqdisho iyo Hargeysa kaliya.',
      'Soomaaliya oo idil baadiyaha iyo magaalada.',
      'Kismaayo iyo Baydhabo kaliya.'
    ],
    correctAnswer: 0,
    explanation: 'Muqdisho, Hargeysa, Garowe iyo Kismaayo.'
  },
  {
    id: 13,
    chapter: 'Methodology',
    question: 'Waa maxay Research Design-ka?',
    options: [
      'Quantitative Approach.',
      'Qualitative Approach.',
      'Mixed Methods Design.',
      'Experimental Database Design.'
    ],
    correctAnswer: 0,
    explanation: 'Quantitative Approach.'
  },
  {
    id: 14,
    chapter: 'Methodology',
    question: 'Population-ku immisa ayuu ahaa?',
    options: [
      '200 qof.',
      '133 qof.',
      '500 qof.',
      '1,000 qof.'
    ],
    correctAnswer: 0,
    explanation: '200 qof.'
  },
  {
    id: 15,
    chapter: 'Methodology',
    question: 'Sample-ku immisa ayuu ahaa?',
    options: [
      '133 respondents.',
      '200 respondents.',
      '100 respondents.',
      '50 respondents.'
    ],
    correctAnswer: 0,
    explanation: '133 respondents.'
  },
  {
    id: 16,
    chapter: 'Methodology',
    question: 'Waa maxay Sampling Technique-ka?',
    options: [
      'Convenience Random Sampling.',
      'Cluster Sampling Method.',
      'Stratified Random Sampling.',
      'Purposive Sampling.'
    ],
    correctAnswer: 0,
    explanation: 'Convenience Random Sampling.'
  },
  {
    id: 17,
    chapter: 'Data Collection',
    question: 'Maxay yihiin Primary Data?',
    options: [
      'Questionnaires iyo Interviews.',
      'Buugaag hore oo maktabada yaalay.',
      'Macluumaad laga soo guuriyay Wikipedia.',
      'Joornaalada caalamiga ah ee internet-ka ku jira.'
    ],
    correctAnswer: 0,
    explanation: 'Questionnaires iyo Interviews.'
  },
  {
    id: 18,
    chapter: 'Data Collection',
    question: 'Maxay yihiin Secondary Data?',
    options: [
      'Buugaag, maqaallo hore iyo internet.',
      'Xogta dadka laga weydiiyay suuqyada.',
      'Xafiisyada dowladda macluumaadkhooda qarsoon.',
      'Tijaabooyin lagu sameeyay Computer lab-iska dhexdiisa.'
    ],
    correctAnswer: 0,
    explanation: 'Buugaag, maqaallo hore iyo internet.'
  },
  {
    id: 19,
    chapter: 'Data Analysis',
    question: 'Maxaa loo isticmaalay SPSS Version 27?',
    options: [
      'In lagu falanqeeyo xogta iyadoo la adeegsanayo frequencies, charts iyo Multiple Linear Regression.',
      'In lagu qoro buuga dhammaadkiisa.',
      'In ardayda loogu dirto email-lada.',
      'In laga dhiso website cusub.'
    ],
    correctAnswer: 0,
    explanation: 'In lagu falanqeeyo xogta iyadoo la adeegsanayo frequencies, charts iyo Multiple Linear Regression.'
  },
  {
    id: 20,
    chapter: 'Validity & Reliability',
    question: 'Sidee loo hubiyay Validity?',
    options: [
      'Expert Judgment iyo Content Validity Index (CVI) oo ugu yaraan 75%.',
      'Split-Half Technique iyo Cronbach\'s Alpha.',
      'Waxaa la is waydiiyay oo isku jawaabay hal qof.',
      'Lama hubin validity gabi ahaanba daraasaddan.'
    ],
    correctAnswer: 0,
    explanation: 'Expert Judgment iyo Content Validity Index (CVI) oo ugu yaraan 75%.'
  },
  {
    id: 21,
    chapter: 'Validity & Reliability',
    question: 'Sidee loo hubiyay Reliability?',
    options: [
      'Split-Half Technique iyo Cronbach\'s Alpha.',
      'Data cleaning and filtering.',
      'Expert Judgment iyo Content Validity Index (CVI).',
      'Observation and case testing.'
    ],
    correctAnswer: 0,
    explanation: 'Split-Half Technique iyo Cronbach\'s Alpha.'
  },
  {
    id: 22,
    chapter: 'Results',
    question: 'Waa maxay natiijada Objective One?',
    options: [
      'Ardaydu way diyaar u yihiin isticmaalka AI, laakiin jaamacadaha waxaa haysta dhibaatooyin dhanka internet-ka, korontada iyo diyaar-garowga.',
      'Ardaydu aad bay u neceb yihiin AI jaamacaduhuna diyaar ayay u yihin.',
      'In aysan jirin wax dhibaato internet-ka ama korontada ah oo kajirta jaamacadaha.',
      'Ardayda majiraan kuwa maqleyna Generative AI waligoodba.'
    ],
    correctAnswer: 0,
    explanation: 'Ardaydu way diyaar u yihiin isticmaalka AI, laakiin jaamacadaha waxaa haysta dhibaatooyin dhanka internet-ka, korontada iyo diyaar-garowga.'
  },
  {
    id: 23,
    chapter: 'Results',
    question: 'Waa maxay natiijada Objective Two?',
    options: [
      'Dad badan waxay taageereen in AI lagu hago xeerar anshaxeed si looga hortago plagiarism.',
      'Dadku wey taageereen in aanan gabi ahaan la isticmaalin AI si aanay ardaydu kharash ufara badan ugalin.',
      'In laga daayo xeerarka oo qofkasto xor u noqdo inuu isticmaalo asigoon is dhawayn.',
      'AI-ga in laga dhigo meel kaliya oo laga baadhayo ciyaaraha isboortiska.'
    ],
    correctAnswer: 0,
    explanation: 'Dad badan waxay taageereen in AI lagu hago xeerar anshaxeed si looga hortago plagiarism.'
  },
  {
    id: 24,
    chapter: 'Results',
    question: 'Waa maxay natiijada Objective Three?',
    options: [
      'AI wuxuu kor u qaadi karaa tayada waxbarashada, laakiin waxaa jira walaac ku saabsan ku-tiirsanaanta badan ee AI.',
      'AI waxba u kordhin maayo tayada waxbarashada ee waa in la joojiiyo gabi ahanba.',
      'In ardaydu iskaga tagaan aqriska buugaagta maadama AI u sameyn karo waxkasto hada kadib.',
      'Lama ogaan natiijada saddexaad sababo xog l\'aan ah.'
    ],
    correctAnswer: 0,
    explanation: 'AI wuxuu kor u qaadi karaa tayada waxbarashada, laakiin waxaa jira walaac ku saabsan ku-tiirsanaanta badan ee AI.'
  },
  {
    id: 25,
    chapter: 'Conclusion',
    question: 'Waa maxay gunaanadka daraasadda?',
    options: [
      'Generative AI wuxuu leeyahay faa\'iidooyin badan oo waxbarashada sare ah, laakiin Soomaaliya waxay u baahan tahay siyaasado cad, tababar, iyo kaabayaal tiknoolajiyadeed si AI loogu isticmaalo si mas\'uuliyad leh.',
      'Daraasada waxay kusoo gaba gabaysay in AI uu yahay khatar dhanka amniga isagoo gabi ahaanba dalka in laga saaro lataliyay.',
      'In dowlada ay ku iibsato dhamaan barnaamijada AI ee caalamka kadibne uqabiso ardayda kaliya.',
      'In la tababaro kaliya macalimiinta kana ilaasho ardaydu inay istaacmalaan AI-ga.'
    ],
    correctAnswer: 0,
    explanation: 'Generative AI wuxuu leeyahay faa\'iidooyin badan oo waxbarashada sare ah, laakiin Soomaaliya waxay u baahan tahay siyaasado cad, tababar, iyo kaabayaal tiknoolajiyadeed si AI loogu isticmaalo si mas\'uuliyad leh.'
  },
  {
    id: 26,
    chapter: 'Framework',
    question: 'Waa maxay Independent Variable-ka koowaad?',
    options: [
      'Advanced AI Technologies.',
      'Basic Hardware Systems.',
      'Intelligent AI Systems.',
      'AI-Driven Digital Technologies.'
    ],
    correctAnswer: 0,
    explanation: 'Advanced AI Technologies.'
  },
  {
    id: 27,
    chapter: 'Framework',
    question: 'Waa maxay Independent Variable-ka labaad?',
    options: [
      'Intelligent AI Systems.',
      'Advanced AI Technologies.',
      'Quality of Internet in Somalia.',
      'Artificial Logical Operations.'
    ],
    correctAnswer: 0,
    explanation: 'Intelligent AI Systems.'
  },
  {
    id: 28,
    chapter: 'Framework',
    question: 'Waa maxay Independent Variable-ka saddexaad?',
    options: [
      'AI-Driven Digital Technologies.',
      'Predictive Algorithms.',
      'Higher Education Index.',
      'Generative Graphics Models.'
    ],
    correctAnswer: 0,
    explanation: 'AI-Driven Digital Technologies.'
  },
  {
    id: 29,
    chapter: 'Framework',
    question: 'Waa maxay Dependent Variable-ka?',
    options: [
      'Higher Education in Somalia: Balancing Innovation with Ethical Perspectives and Challenges.',
      'Economic Status of Somali Students and Universities.',
      'Performance and Exam Grades of College Students.',
      'Adoption rate of Artificial Intelligence across Sub-Saharan Africa.'
    ],
    correctAnswer: 0,
    explanation: 'Higher Education in Somalia: Balancing Innovation with Ethical Perspectives and Challenges.'
  },
  {
    id: 30,
    chapter: 'Conceptual Framework',
    question: 'Maxaa lagu sheegay Conceptual Framework-ka?',
    options: [
      'In saddexda Independent Variables ay saameyn ku leeyihiin tayada waxbarashada sare ee Soomaaliya.',
      'In Soomaaliya aysan u baahnayn wax Variables ah markay timaado teknoolojiyada AI.',
      'In korontadu kaliya tahay variable-ka saameynta geysanaya dhidibbada tacliinta sare.',
      'In tayada waxbarshadu tahay doorsoomaha isbadalku yahay dependent oo saamaynaya independent-ha.'
    ],
    correctAnswer: 0,
    explanation: 'In saddexda Independent Variables ay saameyn ku leeyihiin tayada waxbarashada sare ee Soomaaliya.'
  },
  {
    id: 31,
    chapter: 'Literature Review',
    question: 'Maxaa lagu sheegay Literature Review-ga?',
    options: [
      'In daraasado caalami ah la isticmaalay, laakiin Soomaaliya ay weli ka jirto cilmi-baaris yar oo ku saabsan Generative AI.',
      'In Soomaalya ay leedahay diiwaanka ugu badan ee cilmi-baarisyada AI ee Caalamka.',
      'In Afrika gabi ahaan aysan weligeed aqoonsan joogitaanka Machine Learning iyo AI.',
      'In maqaaladii la helay kuli ay isku khilafsanaayeen taageerada AI oo ay cadeyeen bur-burkiisa.'
    ],
    correctAnswer: 0,
    explanation: 'In daraasado caalami ah la isticmaalay, laakiin Soomaaliya ay weli ka jirto cilmi-baaris yar oo ku saabsan Generative AI.'
  },
  {
    id: 32,
    chapter: 'Methodology Details',
    question: 'Immisa qof ayaa Population-ka ahaa (Mar Labaad)?',
    options: [
      '200 qof.',
      '133 qof.',
      '500 qof.',
      '10,000 qof.'
    ],
    correctAnswer: 0,
    explanation: 'Immisa qof ayaa Population-ka ahaa? Jawaabtu waa 200 qof.'
  },
  {
    id: 33,
    chapter: 'Methodology Details',
    question: 'Immisa qof ayaa Sample-ka ahaa (Mar Labaad)?',
    options: [
      '133 respondents.',
      '200 respondents.',
      '130 respondents.',
      '220 respondents.'
    ],
    correctAnswer: 0,
    explanation: '133 respondents.'
  },
  {
    id: 34,
    chapter: 'Data Sampling',
    question: 'Qaaciddadee ayaa lagu xisaabiyay Sample-ka?',
    options: [
      'Slovin\'s Formula.',
      'Einstein\'s Relativity.',
      'Pythagorean Theorem.',
      'Pearson\'s Formula.'
    ],
    correctAnswer: 0,
    explanation: 'Slovin\'s Formula.'
  },
  {
    id: 35,
    chapter: 'Data Sources',
    question: 'Maxay ahaayeen ilaha xogta (Primary Data)?',
    options: [
      'Questionnaires iyo Interviews.',
      'Youtube Videos iyo Facebook posts.',
      'Google searching.',
      'Maktabaddaha Qadiimka ah.'
    ],
    correctAnswer: 0,
    explanation: 'Primary Data waa Questionnaires iyo Interviews.'
  },
  {
    id: 36,
    chapter: 'Data Sources',
    question: 'Maxay ahaayeen ilaha xogta (Secondary Data)?',
    options: [
      'Buugaag, maqaallo hore iyo internet.',
      'Xogta TV-yada kaliya.',
      'Xogwareysi qofeed lala sameeyay ardayda.',
      'Tijaabooyin lagu lafa guray goob joog.'
    ],
    correctAnswer: 0,
    explanation: 'Secondary Data waa Buugaag, maqaallo hore iyo internet.'
  },
  {
    id: 37,
    chapter: 'Tools',
    question: 'Software-kee ayaa lagu falanqeeyay xogta?',
    options: [
      'SPSS Version 27.',
      'Microsoft Excel 2013.',
      'Python Data Frameworks.',
      'Google Forms Analytics.'
    ],
    correctAnswer: 0,
    explanation: 'SPSS Version 27.'
  },
  {
    id: 38,
    chapter: 'Validation',
    question: 'Sidee loo hubiyay Validity-ga (Mid is-xusuusin ah)?',
    options: [
      'Expert Judgment iyo CVI oo ugu yaraan 75%.',
      'Ku-xirnaanta Wikipedia articles.',
      'Split-Half Technique.',
      'U-ku-gal indho indheyn ah.'
    ],
    correctAnswer: 0,
    explanation: 'Expert Judgment iyo CVI oo ugu yaraan 75%.'
  },
  {
    id: 39,
    chapter: 'Validation',
    question: 'Sidee loo hubiyay Reliability-ga (Mar labaad)?',
    options: [
      'Split-Half Technique iyo Cronbach\'s Alpha.',
      'CVI Validity Index.',
      'In ardayda quraanka la tijaabiyey labo jeer.',
      'Hubaal la\'aan is-dhexgal kooxeed.'
    ],
    correctAnswer: 0,
    explanation: 'Split-Half Technique iyo Cronbach\'s Alpha.'
  },
  {
    id: 40,
    chapter: 'Ethics',
    question: 'Waa maxay Ethical Consideration-ka?',
    options: [
      'In oggolaansho la helay, xogta ka qaybgalayaashana si qarsoodi ah loo ilaaliyay.',
      'In magacyada dadkii la waraystay lagu qoray buugga fadiidadiisa asigoon la helin rukhsad.',
      'In dowladda sirteeda la kashifay adigoo isticmaalaya AI.',
      'In ardaynimo awgeed aan laga warqabin ilaalinta sharciga ah.'
    ],
    correctAnswer: 0,
    explanation: 'In oggolaansho la helay, xogta ka qaybgalayaashana si qarsoodi ah loo ilaaliyay.'
  },
  {
    id: 41,
    chapter: 'Limitations',
    question: 'Waa maxay Limitations-ka daraasadda?',
    options: [
      'Waqti iyo kharash yari, maqaallo aan la heli karin, iyo jawaabo aan mararka qaar dhab ahayn oo ka yimid qaar ka mid ah ka qaybgalayaasha.',
      'Abaaro dalka ku dhuftay oo xarumihii tacliinta la xiray.',
      'Dowladda oo diiday in wax cilmi-baaris ah laga sameeyo dalka.',
      'Kaamirada gartay ee macalimiinta oo xog diidan.'
    ],
    correctAnswer: 0,
    explanation: 'Waqti iyo kharash yari, maqaallo aan la heli karin, iyo jawaabo aan mararka qaar dhab ahayn oo ka yimid qaar ka mid ah ka qaybgalayaasha.'
  },
  {
    id: 42,
    chapter: 'Findings',
    question: 'Maxay ahayd natiijada Objective One? (Ka feker dhanka kaabayaasha)',
    options: [
      'Ardaydu si fudud ayay u isticmaali karaan AI, laakiin jaamacaduhu diyaar uma aha dhinaca kaabayaasha.',
      'Ardaydu aad bay usii adkeeyeen in la barto AI balse jamaacadaha ayaa ogalaayeen.',
      'Jaamacadaha waxay hayeen Internet bilaash ah oo joogta ah mudo badan.',
      'Khibrad la\'aan baahsan oo xagga ardayda ah iyadoo jaamacaduhu diyaariyeen qalabka.'
    ],
    correctAnswer: 0,
    explanation: 'Ardaydu si fudud ayay u isticmaali karaan AI, laakiin jaamacaduhu diyaar uma aha dhinaca kaabayaasha.'
  },
  {
    id: 43,
    chapter: 'Findings',
    question: 'Maxay ahayd natiijada Objective Two? (Dhanka Anshaxa)',
    options: [
      'Dad badan waxay taageereen in AI lagu hago xeerar anshaxeed si looga hortago plagiarism.',
      'Wax la yiraahdo shuruuc muhiim ma ahan tknoolajiyada horumarsan gudaheeda.',
      'Waa in xarigga loo gooyo abuurista AI dalkoo idil isagoon waqti la dhumin.',
      'In lagu aamino shirkadaha software-ka ee adduunka kaliya.'
    ],
    correctAnswer: 0,
    explanation: 'Dad badan waxay taageereen in AI lagu hago xeerar anshaxeed si looga hortago plagiarism.'
  },
  {
    id: 44,
    chapter: 'Findings',
    question: 'Maxay ahayd natiijada Objective Three? (Walaaca)',
    options: [
      'AI wuxuu kor u qaadi karaa tayada waxbarashada, laakiin waxaa jira walaac ku saabsan ku-tiirsanaanta AI.',
      'Walaac maba jiro, mustaqbalka wuu fiican yahay AI wuxuu bedeli doonaa macalinka qof ahaan.',
      'AI tayada hoos ayuu u dhigayaa laakiin dakhliga jaamacadu wuxuu u kordhayaa.',
      'Kutiirsanaanta dhanka teknoolojiyadu waa qasab macnaheedu wax walaac ahi kama jiro.'
    ],
    correctAnswer: 0,
    explanation: 'AI wuxuu kor u qaadi karaa tayada waxbarashada, laakiin waxaa jira walaac ku saabsan ku-tiirsanaanta AI.'
  },
  {
    id: 45,
    chapter: 'Analysis Methods',
    question: 'Maxaa loo isticmaalay Multiple Linear Regression?',
    options: [
      'Si loo ogaado xiriirka u dhexeeya doorsoomayaasha iyo caqabadda kharashka.',
      'Si buugaagta midibkooda lay isugu waafajiyo.',
      'Si loo tuso ardayda muhiimka ah garaafadaha (charts) barnaamijka excel.',
      'Si la isu baaro saxnaanta grammar-ka qoraalka.'
    ],
    correctAnswer: 0,
    explanation: 'Si loo ogaado xiriirka u dhexeeya doorsoomayaasha iyo caqabadda kharashka.'
  },
  {
    id: 46,
    chapter: 'Regression Models',
    question: 'Maxay ka dhigan tahay Model 1?',
    options: [
      'In aaminsanaanta muhiimadda AI iyo tartanka caalamiga ahi ay saameyn ku leeyihiin aragtida kharashka.',
      'Model 1 wuxuu caddaynayaa in qalabka xafiiska uusan raad ku laheyn tayada barashada.',
      'In macalimiintu ay aad ugu xooggan yihiin habka loo qaato mushaarka bilaha ah.',
      'Model 1 wax saamayn ah kama bixinayo jaamacadaha aduunka wuxuuse matalaa Soomaaliya kaliya.'
    ],
    correctAnswer: 0,
    explanation: 'In aaminsanaanta muhiimadda AI iyo tartanka caalamiga ahi ay saameyn ku leeyihiin aragtida kharashka.'
  },
  {
    id: 47,
    chapter: 'Regression Models',
    question: 'Maxay ka dhigan tahay Model 2?',
    options: [
      'In muhiimadda AI iyo taageerada siyaasadaha AI ay saameyn ku leeyihiin caqabadda kharashka.',
      'In Internet-ka uu yahay asalka barashada tacliinta bulshada.',
      'In aan loo baahnayn sharciyo AI sababtoo ah kharash yaraan baa jira dalkeena.',
      'Model 2 wuxuu ku saabsan yahay qalabka xafiiska maamulka.'
    ],
    correctAnswer: 0,
    explanation: 'In muhiimadda AI iyo taageerada siyaasadaha AI ay saameyn ku leeyihiin caqabadda kharashka.'
  },
  {
    id: 48,
    chapter: 'Regression Models',
    question: 'Maxay ka dhigan tahay Model 3?',
    options: [
      'In qiimaha AI iyo aaminsanaanta inuu hagaajiyo cilmi-baarista ay saameyn ku leeyihiin caqabadda kharashka.',
      'Waxaa ku cad in Model-kan aanu wax xiriir ah la laheyn cilmi baarisyadii hore.',
      'In cilmi baarisku aysan weligeed hore u socon doonin kharashka dartiis.',
      'Model 3 wuxuu leeyahay saamayn madaxbanaan isagoon eegin xogta saxda ah.'
    ],
    correctAnswer: 0,
    explanation: 'In qiimaha AI iyo aaminsanaanta inuu hagaajiyo cilmi-baarista ay saameyn ku leeyihiin caqabadda kharashka.'
  },
  {
    id: 49,
    chapter: 'Regression Analysis',
    question: 'Maxay ka dhigan tahay R² = 0.183?',
    options: [
      'Waxay muujinaysaa in 18.3% isbeddelka caqabadda kharashka uu sharxayo model-ka saddexaad.',
      'Boqolkiiba dadka ku baasay imtixaankii lagu tijaabinayay iskuulaadka waa 18.3.',
      'Waxay ahayd 18.3% heerka dhicisnimada ardayda diidaya isticmaalka tiknoolojiyada.',
      'Waxay muujineysaa dhererinta garaafka kaliya loomana celin karo aragti kharash.'
    ],
    correctAnswer: 0,
    explanation: 'Waxay muujinaysaa in 18.3% isbeddelka caqabadda kharashka uu sharxayo model-ka saddexaad.'
  },
  {
    id: 50,
    chapter: 'Final Conclusion',
    question: 'Waa maxay gunaanadka ugu muhiimsan ee daraasadda?',
    options: [
      'Generative AI wuxuu leeyahay fursado waaweyn oo lagu horumarin karo waxbarashada sare ee Soomaaliya, laakiin waxaa loo baahan yahay siyaasado cad, tababar, ilaalinta anshaxa, iyo horumarinta kaabayaasha tiknoolajiyadda si si mas\'uuliyad leh loogu isticmaalo.',
      'In aan gebi ahaanba laga faa\'ideysan karin AI inta ay dowladu dhisayso adeeg casriga ah.',
      'Dhamaan jaamacaduhu waa in ay xirfaddan ku qiimeeyaan lacag aad u farabadan si looga naxo ardaga dan isbuuxada ah.',
      'Soomaaliya horumarkiisa dhanka cilmi-baarintu weligeed horey umari mayso sababo laxiriirta Generative AI tixgalin la aantiis.'
    ],
    correctAnswer: 0,
    explanation: 'Waa isku mid. Generative AI wuxuu leeyahay fursado waaweyn oo lagu horumarin karo waxbarashada sare ee Soomaaliya, laakiin waxaa loo baahan yahay siyaasado cad iyo tababar.'
  }
];

export default function QuizApp() {
  type ScreenState = 'start' | 'quiz' | 'results';
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [screen, setScreen] = useState<ScreenState>('start');
  const [playerName, setPlayerName] = useState('');
  const [leaderboard, setLeaderboard] = useState<{name: string, score: number}[]>([]);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Shuffle options for each question
    const randomizedQuestions = quizQuestions.map(q => {
      const opts = q.options.map((text, index) => ({ text, isCorrect: index === q.correctAnswer }));
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      return {
        ...q,
        options: opts.map(o => o.text),
        correctAnswer: opts.findIndex(o => o.isCorrect)
      };
    });
    setQuestions(randomizedQuestions);

    // Fetch Leaderboard
    const stored = localStorage.getItem('quizLeaderboard');
    if (stored) {
      try { setLeaderboard(JSON.parse(stored)); } catch(e) {}
    }
  }, []);

  const handleAnswerClick = (index: number) => {
    if (!answered) {
      setSelectedAnswer(index);
      setAnswered(true);
      
      const isCorrect = index === questions[currentQuestion].correctAnswer;
      let newScore = score;
      if (isCorrect) {
        newScore = score + 1;
        setScore(newScore);
      }

      // Automatically save to leaderboard if it is the last question
      if (currentQuestion + 1 >= questions.length) {
        const newLeaderboard = [...leaderboard, { name: playerName, score: newScore }].sort((a, b) => b.score - a.score);
        setLeaderboard(newLeaderboard);
        localStorage.setItem('quizLeaderboard', JSON.stringify(newLeaderboard));
      }
    }
  };

  const handleNext = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setScreen('results');
    }
  };

  useEffect(() => {
    if (!isClient || questions.length === 0) return;
    
    let timer: NodeJS.Timeout;
    if (screen === 'quiz' && answered) {
      // Dhaqso halo furo: Fast auto-transition (1.2 seconds)
      timer = setTimeout(() => {
        handleNext();
      }, 1200); 
    }
    return () => clearTimeout(timer);
  }, [answered, selectedAnswer, currentQuestion, questions, isClient, screen]);

  const restartQuiz = () => {
    const randomizedQuestions = questions.map(q => {
      const opts = q.options.map((text, index) => ({ text, isCorrect: index === q.correctAnswer }));
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      return {
        ...q,
        options: opts.map(o => o.text),
        correctAnswer: opts.findIndex(o => o.isCorrect)
      };
    });
    setQuestions(randomizedQuestions);
    
    setCurrentQuestion(0);
    setScore(0);
    setScreen('start');
    setPlayerName('');
    setSelectedAnswer(null);
    setAnswered(false);
  };

  if (!isClient || questions.length === 0) {
    return null; 
  }

  return (
    <div className="min-h-screen bg-slate-200 dark:bg-slate-900 flex items-center justify-center p-0 sm:p-8 transition-colors">
      {/* Mobile Wrapper */}
      <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-950 sm:rounded-[2.5rem] sm:border-[8px] border-slate-300 dark:border-slate-800 shadow-2xl relative overflow-hidden flex flex-col min-h-screen sm:min-h-[800px]">
        
        {/* Header */}
        <div className="text-center pt-8 pb-5 px-6 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800/50 flex-shrink-0">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">
            AI Quiz <span className="text-blue-600 dark:text-blue-400">Somalia</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-widest">
            Tijaabada Daraasadda
          </p>
        </div>

        {screen === 'start' && (
          <div className="flex-1 flex flex-col items-center p-6 sm:p-8 text-center overflow-y-auto">
            <div className="w-20 h-20 mb-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center font-bold text-3xl shadow-inner border border-blue-200 dark:border-blue-800/50 flex-shrink-0">
               📝
            </div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 text-slate-900 dark:text-white">Ku soo dhawoow!</h2>
            <p className="mb-6 text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed max-w-xs mx-auto">
              Geli magacaaga si aad ugu biirto baratanka, natiijadaaduna ay diiwaanka uga soo muuqato.
            </p>

            {/* Leaderboard if it exists */}
            {leaderboard.length > 0 && (
              <div className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 mb-6 shadow-sm text-left flex-1 min-h-[160px] relative">
                <button 
                  onClick={() => {
                    if(confirm('Ma hubtaa inaad rabto inaad tirtirto diiwaanka oo dhan?')) {
                      localStorage.removeItem('quizLeaderboard');
                      setLeaderboard([]);
                    }
                  }}
                  className="absolute top-2.5 right-3 text-[10px] sm:text-xs font-bold text-red-500 bg-red-50 dark:bg-red-900/20 py-1 px-2.5 rounded-md hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors z-10"
                >
                  Tirtir (Reset)
                </button>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-3 text-center text-[11px] sm:text-xs uppercase tracking-widest border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center justify-center gap-2 mt-1">
                  <span>🏆</span> Hogaamiyeyaasha <span>🏆</span>
                </h3>
                <div className="overflow-y-auto max-h-[22vh] space-y-2 pr-1 custom-scrollbar">
                  {leaderboard.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                      <span className="font-bold text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2">
                        <span className={`w-5 h-5 flex items-center justify-center rounded-full text-[9px] sm:text-[10px] ${idx === 0 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500 shadow-sm' : idx === 1 ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300' : idx === 2 ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                          {idx + 1}
                        </span>
                        {item.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-blue-600 dark:text-blue-400 text-xs sm:text-sm">{item.score} <span className="text-[9px] sm:text-[10px] text-slate-400 font-normal">dhib.</span></span>
                        <button 
                          onClick={() => {
                            if(confirm(`Ma hubtaa inaad tirtirayso score-ka ${item.name}?`)) {
                              const newLb = leaderboard.filter((_, i) => i !== idx);
                              setLeaderboard(newLb);
                              localStorage.setItem('quizLeaderboard', JSON.stringify(newLb));
                            }
                          }}
                          className="bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-500 w-5 h-5 flex items-center justify-center rounded-md transition-colors text-[10px]"
                          title={`Tirtir ${item.name}`}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className={`w-full mt-auto ${leaderboard.length === 0 ? 'flex-1 flex flex-col justify-end' : ''}`}>
              <input 
                type="text" 
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Magacaaga..."
                maxLength={25}
                className="w-full p-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 mb-4 text-center text-sm font-bold outline-none focus:border-blue-500 dark:focus:border-blue-400 text-slate-900 dark:text-white transition-all shadow-sm"
              />
              <Button 
                onClick={() => { if(playerName.trim()) setScreen('quiz'); }}
                disabled={!playerName.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-xl font-bold text-base shadow-lg shadow-blue-500/30 transition-all h-auto disabled:opacity-50 disabled:shadow-none"
              >
                Bilow Imtixaanka
              </Button>
            </div>
          </div>
        )}

        {screen === 'results' && (
          <div className="flex-1 flex flex-col items-center p-8 text-center bg-white dark:bg-slate-950 overflow-y-auto">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Natiijadaada</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 text-sm font-medium">Waad dhammaystirtay tijaabada!</p>
            
            <div className="relative w-36 h-36 rounded-full border-[6px] border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center mb-6">
              <span className="text-4xl font-black text-blue-600 dark:text-blue-400">{score}</span>
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 border-t border-slate-200 dark:border-slate-700 mt-2 pt-2 w-16 text-center">
                / {questions.length}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8 w-full px-2">
               <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-2xl border border-green-100 dark:border-green-800/30">
                 <p className="text-green-600 dark:text-green-400 font-black text-2xl">{score}</p>
                 <p className="text-green-700 dark:text-green-500 text-[10px] font-bold mt-1 uppercase tracking-wider">Sax ah</p>
               </div>
               <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-2xl border border-red-100 dark:border-red-800/30">
                 <p className="text-red-600 dark:text-red-400 font-black text-2xl">{questions.length - score}</p>
                 <p className="text-red-700 dark:text-red-500 text-[10px] font-bold mt-1 uppercase tracking-wider">Qaldan</p>
               </div>
            </div>

            {/* Leaderboard Section */}
            <div className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 mb-8 shadow-inner text-left flex-1 relative">
              <button 
                onClick={() => {
                  if(confirm('Ma hubtaa inaad tirtirayso diiwaanka?')) {
                    localStorage.removeItem('quizLeaderboard');
                    setLeaderboard([]);
                  }
                }}
                className="absolute top-2.5 right-3 text-[10px] sm:text-xs font-bold text-red-500 bg-red-50 dark:bg-red-900/20 py-1 px-2.5 rounded-md hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors z-10"
              >
                Tirtir (Reset)
              </button>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-3 text-center text-sm uppercase tracking-widest border-b border-slate-200 dark:border-slate-800 pb-2 mt-1">Hogaamiyeyaasha</h3>
              <div className="overflow-y-auto max-h-40 space-y-2 pr-1 custom-scrollbar">
                {leaderboard.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                    <span className="font-bold text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2">
                      <span className={`w-6 h-6 flex items-center justify-center rounded-full text-[10px] ${idx === 0 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500 shadow-sm' : idx === 1 ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300' : idx === 2 ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                        {idx + 1}
                      </span>
                      {item.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-blue-600 dark:text-blue-400 text-sm">{item.score} <span className="text-[10px] text-slate-400 font-normal">dhib.</span></span>
                      <button 
                        onClick={() => {
                          if(confirm(`Ma hubtaa inaad tirtirayso score-ka ${item.name}?`)) {
                            const newLb = leaderboard.filter((_, i) => i !== idx);
                            setLeaderboard(newLb);
                            localStorage.setItem('quizLeaderboard', JSON.stringify(newLb));
                          }
                        }}
                        className="bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-500 w-6 h-6 flex items-center justify-center rounded-md transition-colors text-[11px]"
                        title={`Tirtir ${item.name}`}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={restartQuiz}
              className="bg-blue-600 hover:bg-blue-700 text-white w-full py-6 rounded-xl font-bold text-base shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 h-auto"
            >
              <RotateCcw size={20} strokeWidth={2.5} />
              Mar kale isku day
            </Button>
          </div>
        )}

        {screen === 'quiz' && (
          <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 overflow-hidden">
            {/* Progress Bar & Question Area */}
            <div className="bg-blue-600 p-6 md:p-8 text-white relative flex-shrink-0">
              <div className="absolute top-0 left-0 h-1.5 bg-blue-400 w-full">
                <div 
                  className="h-full bg-white transition-all duration-500 ease-out" 
                  style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
                />
              </div>
              
              <div className="flex justify-between items-center mb-5 mt-2">
                <span className="bg-blue-500/50 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide border border-blue-400/30">
                  {currentQuestion + 1} / {questions.length}
                </span>
                <span className="text-blue-100 font-semibold text-[11px] px-3 py-1.5 bg-white/10 rounded-full border border-white/20 truncate max-w-[60%]">
                  {playerName}
                </span>
              </div>
              
              <h2 className="text-xl sm:text-2xl font-bold leading-snug drop-shadow-sm min-h-[4rem]">
                {questions[currentQuestion].question}
              </h2>
            </div>

            {/* Options Area */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col bg-slate-50 dark:bg-slate-950 overflow-y-auto">
              <div className="space-y-3 mb-6 flex-1">
                {questions[currentQuestion].options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === questions[currentQuestion].correctAnswer;
                  const showCorrect = answered && isCorrect;
                  const showWrong = answered && isSelected && !isCorrect;
                  const isUnselected = answered && !isSelected && !isCorrect;

                  let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 active:scale-[0.98]";
                  
                  if (showCorrect) {
                    btnStyle = "bg-green-500 border-green-600 text-white shadow-md shadow-green-500/20 z-10 block";
                  } else if (showWrong) {
                    btnStyle = "bg-red-500 border-red-600 text-white shadow-md shadow-red-500/20 block";
                  } else if (isUnselected) {
                    btnStyle = "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800/50 text-slate-400 dark:text-slate-600 opacity-50";
                  }

                  const letters = ['A', 'B', 'C', 'D'];

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerClick(index)}
                      disabled={answered}
                      className={`relative w-full p-4 sm:p-5 text-left rounded-[1.25rem] border-2 transition-all duration-200 font-semibold text-[15px] sm:text-base flex items-center gap-3.5 ${btnStyle}`}
                    >
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
                        (showCorrect || showWrong) 
                          ? 'bg-white/20 border-white/20 text-white shadow-inner' 
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                      }`}>
                        {letters[index]}
                      </div>
                      
                      <div className="flex-1 leading-snug pr-2">
                        {option}
                      </div>

                      <div className="flex-shrink-0 w-6 flex items-center justify-center">
                        {showCorrect && <CheckCircle size={22} className="text-white drop-shadow-sm" />}
                        {showWrong && <XCircle size={22} className="text-white drop-shadow-sm" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Next Button / Optional explanation if quick read is preferred */}
              {answered && (
                <Button
                  disabled
                  className="w-full bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 py-6 rounded-2xl font-bold text-base mt-auto flex-shrink-0 cursor-wait animate-pulse"
                >
                   Soo Dajinayaa...
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
