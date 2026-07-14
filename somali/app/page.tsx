'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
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
  // ── 1: Introduction ──
  {
    id: 1,
    chapter: 'Introduction',
    question: 'Waa maxay Generative AI?',
    options: [
      'Waa sirdoon macmal ah oo bartay qaab-dhismeedka xogta si uu u abuuro nuxur cusub.',
      'Waa barnaamij kombiyuutar oo xisaabiyo nambarada kaliya.',
      'Waa nooc ka mid ah aaladaha lagu keydiyo xogta.',
      'Waa qalab internet-ka lagu baadho sidda Google.'
    ],
    correctAnswer: 0,
    explanation: 'Generative AI waa sirdoon macmal ah oo bartay qaab-dhismeedka xogta si uu u abuuro nuxur cusub sida qoraal, sawir iyo cod.'
  },
  {
    id: 2,
    chapter: 'Introduction',
    question: 'Goormuu ChatGPT soo baxay, kana duwan yahay AI-gii hore?',
    options: [
      'Sanadkii 2022; AI-gii hore wuxuu saadaali jiray, halka ChatGPT uu abuuro nuxur cusub.',
      'Sanadkii 2019; waa isku mid labaduba.',
      'Sanadkii 2020; wuxuu internet-ka ku baadhi jiray kaliya.',
      'Sanadkii 2023; wuxuu codad bedelayaa keliya.'
    ],
    correctAnswer: 0,
    explanation: 'ChatGPT wuxuu soo baxay 2022. Waxa uu ka duwan yahay AI-gii hore: kan cusub wuxuu abuura wax cusub halka kan hore uu qof keliya saadaali jiray.'
  },

  // ── 2: Problem Statement ──
  {
    id: 3,
    chapter: 'Problem Statement',
    question: 'Waa maxay dhibaatada ugu weyn ee daraasaddu ka hadlaysay?',
    options: [
      'Sida loo dheellitiri karo faa\'iidooyinka AI iyo arrimaha anshaxa ee jaamacadaha Soomaaliya.',
      'Sida internet-ka dalka loogu baahin karo guud ahaan gobolada.',
      'Sida ardayda loogu badbaadiyo isticmaalka xun ee moobaylada.',
      'Sida loo joojin karo isticmaalka ChatGPT ee ardayda.'
    ],
    correctAnswer: 0,
    explanation: 'Dhibaatada waxay tahay: sida loo dheellitiro faa\'iidooyinka AI iyo arrimaha anshaxa iyo caqabadaha ka jira jaamacadaha Soomaaliya.'
  },
  {
    id: 4,
    chapter: 'Problem Statement',
    question: 'Waa maxay xaaladda AI ee jaamacadaha Soomaaliya maanta?',
    options: [
      'Isticmaalka AI waa mid kooban oo aan nidaamsanayn, jaamacaduhuna ma laha siyaasado cad.',
      'Dhammaan jaamacadaha waxay leeyihiin siyaasado AI oo cad.',
      'Ardaydu waxay si ballaadhan u isticmaalaan AI laakiin macalimiintu kama ogola.',
      'Dowladdu mamnuucday isticmaalka AI gabi ahaanba.'
    ],
    correctAnswer: 0,
    explanation: 'Isticmaalka AI waa mid kooban oo aan nidaamsanayn, jaamacaduhuna ma laha siyaasado cad oo AI-ga loogu hago.'
  },

  // ── 3: Objectives ──
  {
    id: 5,
    chapter: 'Objectives',
    question: 'Waa maxay ujeeddada guud ee daraasadda?',
    options: [
      'In la baaro isticmaalka Generative AI ee waxbarashada sare ee Soomaaliya iyadoo la isku dheellitirayo hal-abuurka, anshaxa iyo caqabadaha.',
      'In la dhiso jaamacad weyn oo baraneysa Generative AI kaliya.',
      'In lacag laga sameeyo isticmaalka ChatGPT.',
      'In ardayda loogu badalo in ay isticmaalaan AI bedelkii aqoonta.'
    ],
    correctAnswer: 0,
    explanation: 'Ujeeddada guud waa in la baaro isticmaalka Generative AI ee waxbarashada sare iyadoo la dheellitirayo hal-abuurka, anshaxa iyo caqabadaha.'
  },
  {
    id: 6,
    chapter: 'Objectives',
    question: 'Meeqa ujeeddood oo gaar ah (Specific Objectives) ayuu lahaa cilmi-baarista?',
    options: [
      'Saddex ujeeddood: korsasho, saamayn waxbarasho, iyo arrimaha anshaxa/caqabadaha.',
      'Hal ujeeddood oo weyn.',
      'Laba ujeeddood: korsasho iyo anshaxa.',
      'Afar ujeeddood oo is-dhexgalay.'
    ],
    correctAnswer: 0,
    explanation: 'Daraasaddu waxay lahayd saddex ujeeddood oo gaar ah: (1) korsasho, (2) saamaynta waxbarashada, (3) arrimaha anshaxa iyo caqabadaha.'
  },

  // ── 4: Research Gap ──
  {
    id: 7,
    chapter: 'Research Gap',
    question: 'Waa maxay Research Gap ee daraasaddan?',
    options: [
      'Daraasado kooban ayaa laga sameeyay Soomaaliya; mana jirin daraasad si isku mar ah u eegaysa hal-abuurka, anshaxa iyo caqabadaha AI.',
      'Maqaallo badan oo ku saabsan AI ayaa ku dhacay jaamacadaha laakiin aan la akhriyin.',
      'Dawladii hore oo sameysay cilmi-baaris dhameystiran balse luntay.',
      'In ardaydu iska diideen in lala sameeyo waraysi cilmiyeed.'
    ],
    correctAnswer: 0,
    explanation: 'Research Gap-ku waa: daraasado kooban ayaa laga sameeyay Soomaaliya, mana jirin mid si isku-mar ah u eegaysa hal-abuurka, anshaxa iyo caqabadaha AI.'
  },

  // ── 5: Methodology ──
  {
    id: 8,
    chapter: 'Methodology',
    question: 'Magaalooyinkee ayaa daraasadda laga sameeyay, immisana ayaa ku qoraattamay?',
    options: [
      'Muqdisho, Hargeysa, Garowe iyo Kismaayo — 133 qof.',
      'Muqdisho iyo Hargeysa kaliya — 200 qof.',
      'Kismaayo iyo Baydhabo — 500 qof.',
      'Soomaaliya oo idil — 50 qof.'
    ],
    correctAnswer: 0,
    explanation: 'Daraasadda waxaa laga sameeyay 4 magaalo: Muqdisho, Hargeysa, Garowe iyo Kismaayo. Sample-ku wuxuu ahaa 133 qof.'
  },
  {
    id: 9,
    chapter: 'Methodology',
    question: 'Waa maxay Research Design-ka iyo Sampling Technique-ka?',
    options: [
      'Quantitative Approach; Convenience Random Sampling.',
      'Qualitative Approach; Purposive Sampling.',
      'Mixed Methods; Cluster Sampling.',
      'Experimental Design; Stratified Sampling.'
    ],
    correctAnswer: 0,
    explanation: 'Daraasaddu waxay adeegsatay Quantitative Approach iyo Convenience Random Sampling si xogta loogu ururiyo si fudud.'
  },

  // ── 6: Data Collection ──
  {
    id: 10,
    chapter: 'Data Collection',
    question: 'Maxay yihiin Primary iyo Secondary Data-da daraasadda?',
    options: [
      'Primary: Questionnaires iyo Interviews. Secondary: Buugaag, maqaallo hore iyo internet.',
      'Primary: Buugaag. Secondary: Tijaabooyin lab-ka.',
      'Primary: Internet. Secondary: Wareysiyo.',
      'Primary: Wikipedia. Secondary: Daraasadihii hore oo qarsoon.'
    ],
    correctAnswer: 0,
    explanation: 'Primary Data waxay ahayd questionnaires iyo interviews, Secondary Data-na waxay ahayd buugaag, maqaallo hore iyo internet.'
  },

  // ── 7: Data Analysis ──
  {
    id: 11,
    chapter: 'Data Analysis',
    question: 'Maxaa loo isticmaalay SPSS Version 27 daraasaddan?',
    options: [
      'In lagu falanqeeyo xogta iyadoo la adeegsanayo frequencies, charts iyo Multiple Linear Regression.',
      'In lagu qoro buuga dhammaadkiisa oo dhan.',
      'In ardayda loogu dirto email-lada.',
      'In website cusub laga dhiso.'
    ],
    correctAnswer: 0,
    explanation: 'SPSS 27 waxaa loogu isticmaalay falanqaynta xogta: frequencies, charts, iyo Multiple Linear Regression.'
  },

  // ── 8: Validity & Reliability ──
  {
    id: 12,
    chapter: 'Validity & Reliability',
    question: 'Sidee loo hubiyay Validity iyo Reliability daraasaddan?',
    options: [
      'Validity: Expert Judgment & CVI (≥75%). Reliability: Cronbach\'s Alpha & Split-Half.',
      'Validity: Cronbach\'s Alpha. Reliability: Expert Judgment.',
      'Labadaba: Internet-ka laga soo qaatay macluumaad kaliya.',
      'Validity iyo Reliability lama hubin.'
    ],
    correctAnswer: 0,
    explanation: 'Validity waxaa lagu hubiyay Expert Judgment & CVI (75%+). Reliability waxaa lagu hubiyay Cronbach\'s Alpha iyo Split-Half Technique.'
  },

  // ── 9: Literature Review ──
  {
    id: 13,
    chapter: 'Literature Review',
    question: 'Waxa AI ku saabsan maxaa laga bartay daraasadihii hore (Literature Review)?',
    options: [
      'AI wuxuu kor u qaadaa tayada barashada laakiin su\'aala plagiarism iyo xarig la\'aanta anshaxa ayaa soo baxday.',
      'AI daraasadihii hore waxay muujiyeen inuu yahay mid khaldan oo aan waxba tarin.',
      'Daraasadihii hore waxay gacan ka geysteen joojinta AI wadanka.',
      'Waxba cilmi-baaris ah oo hore lama samayn AI ee waxbarashada.'
    ],
    correctAnswer: 0,
    explanation: 'Literature Review waxay muujisay AI inuu kor u qaado tayada, laakiin waxaa la ogaaday dhibaatooyin muhiim ah oo ku saabsan plagiarism iyo anshaxa.'
  },

  // ── 10: Findings ──
  {
    id: 14,
    chapter: 'Findings',
    question: 'Waa maxay natiijada Objective One (korsashada AI)?',
    options: [
      'Ardaydu way diyaar u yihiin isticmaalka AI, laakiin jaamacadaha waxaa haysta dhibaatooyin internet, koronto iyo diyaar-garow.',
      'Ardaydu aad bay u neceb yihiin AI.',
      'Jaamacadaha waxay bixiyaan AI si bilaash ah ardayda.',
      'Majiraan wax dhibaato internet ah oo jaamacadaha ka jira.'
    ],
    correctAnswer: 0,
    explanation: 'Ardaydu way diyaar u yihiin isticmaalka AI, laakiin jaamacadaha waxaa haysta dhibaatoyin internet, koronto, iyo diyaargarow oo yar.'
  },
  {
    id: 15,
    chapter: 'Findings',
    question: 'Waa maxay natiijada Objective Two iyo Three ee daraasadda?',
    options: [
      'Obj 2: AI wuxuu hagaajiyaa barashada laakiin walaac plagiarism baa jira. Obj 3: Dad badan waxay taageereen xeer-anshaxeed.',
      'Obj 2: AI dhibaato ma abuuro. Obj 3: Ardayda waxay doonaan in AI la mamnuuco.',
      'Obj 2: Macalimiintu waxay neceb yihiin AI. Obj 3: Kharashku waa yar yahay.',
      'Obj 2: Jaamacadaha waxay leeyihiin AI policies. Obj 3: Lagama wallaacsan.'
    ],
    correctAnswer: 0,
    explanation: 'Obj 2: AI wuxuu hagaajiyaa barashada laakiin walaac ku saabsan plagiarism iyo ku-tiirsanaanta baa jira. Obj 3: Dad badan waxay taageereen xeer-anshaxeed.'
  },

  // ── 11: Regression Analysis ──
  {
    id: 16,
    chapter: 'Regression Analysis',
    question: 'Maxay ka dhigan tahay R² = 0.183 ee Model 3-da?',
    options: [
      'Waxay muujinaysaa in 18.3% isbeddelka caqabadda kharashka uu sharxayo model-ka saddexaad.',
      'Boqolkiiba 18.3% ardayda ayaa ku baasay imtixaanka.',
      'Heerka dhicisnimada ardayda diidaya AI waa 18.3%.',
      'Waxay muujineysaa dhererinta garaafka kaliya.'
    ],
    correctAnswer: 0,
    explanation: 'R² = 0.183 waxay muujinaysaa in 18.3% isbeddelka caqabadda kharashka uu si sax ah u sharxayo model-ka saddexaad.'
  },
  {
    id: 17,
    chapter: 'Regression Analysis',
    question: 'Maxay ka dhigan tahay Model 1 ee Multiple Linear Regression?',
    options: [
      'In aaminsanaanta muhiimadda AI iyo tartanka caalamiga ahi ay saameyn ku leeyihiin aragtida kharashka.',
      'Model 1 wuxuu caddaynayaa in qalabka xafiiska uusan raad ku laheyn tayada.',
      'In macalimiintu ay aad ugu xooggan yihiin mushaarka bilaha ah.',
      'Model 1 wax saamayn ah kama bixinayo jaamacadaha aduunka.'
    ],
    correctAnswer: 0,
    explanation: 'Model 1 wuxuu muujiyay: aaminsanaanta muhiimadda AI iyo tartanka caalamiga ahi waxay saameyn ku leeyihiin aragtida kharashka.'
  },

  // ── 12: Recommendations ──
  {
    id: 18,
    chapter: 'Recommendations',
    question: 'Waa maxay talooyinka ugu muhimsan ee daraasaddu bixisay?',
    options: [
      'In jaamacadaha ay samaystaan siyaasado AI, in tababar la bixiyo, iyo in kaabayaasha teknoolajiyada la xoojiyo.',
      'In AI gabi ahaanba laga mamnuuco jaamacadaha Soomaaliya.',
      'In ardayda lacag laga qaado isticmaalka ChatGPT.',
      'In macalimiinta la bedelo AI oo keliya loo isticmaalo.'
    ],
    correctAnswer: 0,
    explanation: 'Talooyinka: jaamacadaha ay samaystaan AI policies, tababar la bixiyo macalimiinta iyo ardayda, kaabayaasha teknoolajiyada la xoojiyo.'
  },

  // ── 13: Ethical Considerations ──
  {
    id: 19,
    chapter: 'Ethical Considerations',
    question: 'Waa maxay arrimaha anshaxa ugu waaweyn ee la ogaaday isticmaalka AI ee waxbarashada?',
    options: [
      'Plagiarism, ku-tiirsanaanta xad-dhaafka, iyo la\'aanta caddaaladda ku saabsan gelitaanka (access inequality).',
      'AI wuxuu si toos ah u saamaynayaa caafimaadka ardayda.',
      'Ardaydu waxay isticmaalaan AI si ay uga gudbaan xarigga.',
      'Majira wax arrin anshax ah oo la xiriira AI waxbarasho.'
    ],
    correctAnswer: 0,
    explanation: 'Arrimaha anshaxa ugu muhimsan: plagiarism, ku-tiirsanaanta xad-dhaafka ah, iyo la\'aanta caddaaladda ku saabsan gelitaanka teknoolajiyada.'
  },

  // ── 14: Final Conclusion ──
  {
    id: 20,
    chapter: 'Final Conclusion',
    question: 'Waa maxay gunaanadka ugu muhiimsan ee daraasadda?',
    options: [
      'Generative AI wuxuu leeyahay fursado waaweyn, laakiin waxaa loo baahan yahay siyaasado cad, tababar, ilaalinta anshaxa iyo xoojiinta kaabayaasha si mas\'uuliyad leh loogu isticmaalo.',
      'Generative AI lagama faa\'ideysan karo Soomaaliya gabi ahaanba.',
      'Dhamaan jaamacaduhu waa in ay xiraan isticmaalka AI hadda.',
      'Soomaaliya horumarkiisu weligeed horey umari mayso AI la\'aantiis.'
    ],
    correctAnswer: 0,
    explanation: 'Gunaanadka: AI wuxuu leeyahay fursado waaweyn, laakiin waxaa loo baahan yahay siyaasado, tababar, anshaxa, iyo kaabayaasha si loogu isticmaalo si mas\'uuliyad leh.'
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
      timer = setTimeout(() => { handleNext(); }, 1200);
    }
    return () => clearTimeout(timer);
  }, [answered, selectedAnswer, currentQuestion, questions, isClient, screen]);

  const restartQuiz = () => {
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
    setCurrentQuestion(0);
    setScore(0);
    setScreen('start');
    setPlayerName('');
    setSelectedAnswer(null);
    setAnswered(false);
  };

  if (!isClient || questions.length === 0) return null;

  return (
    <div className="min-h-screen bg-slate-200 dark:bg-slate-900 flex items-center justify-center p-0 sm:p-8 transition-colors">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-950 sm:rounded-[2.5rem] sm:border-[8px] border-slate-300 dark:border-slate-800 shadow-2xl relative overflow-hidden flex flex-col min-h-screen sm:min-h-[800px]">
        
        {/* Header */}
        <div className="text-center pt-8 pb-5 px-6 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800/50 flex-shrink-0">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">
            AI Quiz <span className="text-blue-600 dark:text-blue-400">Somalia</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-widest">
            Tijaabada Daraasadda · 20 Su'aalood
          </p>
        </div>

        {/* ── START SCREEN ── */}
        {screen === 'start' && (
          <div className="flex-1 flex flex-col items-center p-6 sm:p-8 text-center overflow-y-auto">
            <div className="w-20 h-20 mb-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center font-bold text-3xl shadow-inner border border-blue-200 dark:border-blue-800/50 flex-shrink-0">
               📝
            </div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 text-slate-900 dark:text-white">Ku soo dhawoow!</h2>
            <p className="mb-6 text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed max-w-xs mx-auto">
              Geli magacaaga si aad ugu biirto baratanka, natiijadaaduna ay diiwaanka uga soo muuqato.
            </p>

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
                <div className="overflow-y-auto max-h-[22vh] space-y-2 pr-1">
                  {leaderboard.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                      <span className="font-bold text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2">
                        <span className={`w-5 h-5 flex items-center justify-center rounded-full text-[9px] sm:text-[10px] ${idx === 0 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500' : idx === 1 ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300' : idx === 2 ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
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
                onKeyDown={(e) => { if(e.key === 'Enter' && playerName.trim()) setScreen('quiz'); }}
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

        {/* ── RESULTS SCREEN ── */}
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
              <div className="overflow-y-auto max-h-40 space-y-2 pr-1">
                {leaderboard.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                    <span className="font-bold text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2">
                      <span className={`w-6 h-6 flex items-center justify-center rounded-full text-[10px] ${idx === 0 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500' : idx === 1 ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300' : idx === 2 ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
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

        {/* ── QUIZ SCREEN ── */}
        {screen === 'quiz' && (
          <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 overflow-hidden">
            <div className="bg-blue-600 p-6 text-white relative flex-shrink-0">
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
              
              <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest mb-2">{questions[currentQuestion].chapter}</p>
              <h2 className="text-xl sm:text-2xl font-bold leading-snug drop-shadow-sm min-h-[4rem]">
                {questions[currentQuestion].question}
              </h2>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col bg-slate-50 dark:bg-slate-950 overflow-y-auto">
              <div className="space-y-3 mb-6 flex-1">
                {questions[currentQuestion].options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === questions[currentQuestion].correctAnswer;
                  const showCorrect = answered && isCorrect;
                  const showWrong = answered && isSelected && !isCorrect;
                  const isUnselected = answered && !isSelected && !isCorrect;

                  let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 active:scale-[0.98]";
                  if (showCorrect) btnStyle = "bg-green-500 border-green-600 text-white shadow-md shadow-green-500/20 z-10";
                  else if (showWrong) btnStyle = "bg-red-500 border-red-600 text-white shadow-md shadow-red-500/20";
                  else if (isUnselected) btnStyle = "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800/50 text-slate-400 dark:text-slate-600 opacity-50";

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
                      <div className="flex-1 leading-snug pr-2">{option}</div>
                      <div className="flex-shrink-0 w-6 flex items-center justify-center">
                        {showCorrect && <CheckCircle size={22} className="text-white drop-shadow-sm" />}
                        {showWrong && <XCircle size={22} className="text-white drop-shadow-sm" />}
                      </div>
                    </button>
                  );
                })}
              </div>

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
