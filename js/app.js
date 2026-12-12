(function () {
  'use strict';

  /* Chat-based question bank: every question has one real answer among its
     four options (from Dare & Omolola's WhatsApp chat). Options are shuffled
     each game so the correct letter moves. Selecting reveals right/wrong at once. */
  var POOL = [
    {
      cat: 'faith',
      subject: 'both',
      text: 'On your first day chatting, what faith connection did Omolola point out?',
      options: [
        'You attended the same church building',
        'You were in the same church group',
        'You shared a family pastor',
        'You sang in the same choir',
      ],
      answer: 1,
      date: '25 August',
    },
    {
      cat: 'faith',
      subject: 'dare',
      text: 'Which church did Dare name, and how did you both attend?',
      options: [
        'Harvester Church, online',
        'Harvester Church, in person together',
        'A local Osogbo church, in person',
        'No church, private prayer only',
      ],
      answer: 0,
      date: '26 August',
    },
    {
      cat: 'faith',
      subject: 'omolola',
      text: 'What did Omolola do after waking at 5am on 27 August?',
      options: [
        'Walk, then cook',
        'Morning prayer and Bible study, then NLP',
        'Work meetings immediately',
        'Clean, then sleep again',
      ],
      answer: 1,
      date: '27 August',
    },
    {
      cat: 'faith',
      subject: 'dare',
      text: "What was Dare's early-morning routine?",
      options: [
        'Wake 6am, exercise, pray',
        'Wake 3–4am, pray, code until NLP',
        'Wake 5am, cook, join NLP',
        'Pray only after work',
      ],
      answer: 1,
      date: '27 August',
    },
    {
      cat: 'faith',
      subject: 'dare',
      text: 'Since when had Dare been joining NLP daily?',
      options: ['2019', '2020', '2021', '2025'],
      answer: 2,
      date: '27 August',
    },
    {
      cat: 'faith',
      subject: 'dare',
      text: 'How did Dare describe his relationship with God?',
      options: [
        'Prayed daily, read Bible sometimes',
        'Read Bible daily, prayed sometimes',
        'Only prayed at church',
        'Super religious',
      ],
      answer: 0,
      date: '27 August',
    },
    {
      cat: 'faith',
      subject: 'omolola',
      text: 'Why did Omolola read her Bible a lot?',
      options: [
        'To teach Sunday school',
        'To have more relationship with God',
        'Because Dare asked',
        'To finish before new year',
      ],
      answer: 1,
      date: '27 August',
    },
    {
      cat: 'faith',
      subject: 'dare',
      text: 'What did Dare enjoy most about his Christian walk?',
      options: [
        'Church music',
        'Bible study groups',
        'Answered prayers',
        'Online services',
      ],
      answer: 2,
      date: '27 August',
    },
    {
      cat: 'faith',
      subject: 'omolola',
      text: "What balanced view did Omolola express about God's timing?",
      options: [
        'Wait and do nothing',
        'God acts in His time; she would do her part',
        'Only human effort matters',
        'Timing does not matter',
      ],
      answer: 1,
      date: '28 August',
    },
    {
      cat: 'faith',
      subject: 'dare',
      text: "What was Dare's view on couples praying together?",
      options: [
        'Only husband leads daily',
        'Pray together regularly, keep individual prayer lives',
        'Never together, only separately',
        'Same time every day, strictly',
      ],
      answer: 1,
      date: '28 August',
    },
    {
      cat: 'faith',
      subject: 'omolola',
      text: 'Which four things did Omolola pray September would bring Dare?',
      options: [
        'Wealth, travel, fame, rest',
        'Peace, favour, happiness, beautiful opportunities',
        'Promotion, house, car, rest',
        'Love, laughter, food, music',
      ],
      answer: 1,
      date: '1 September',
    },
    {
      cat: 'faith',
      subject: 'dare',
      text: 'How did Dare playfully answer: do you pray for me?',
      options: [
        'Only on Sundays',
        'No, I pray about you',
        'I forgot today',
        'Ask me tomorrow',
      ],
      answer: 1,
      date: '2 September',
    },
    {
      cat: 'kindness',
      subject: 'omolola',
      text: 'Which qualities did Omolola say she really appreciates?',
      options: [
        'Wealth, confidence, humour',
        'Honesty, kindness, intentionality',
        'Quietness, independence, ambition',
        'Popularity, generosity, spontaneity',
      ],
      answer: 1,
      date: '26 August',
    },
    {
      cat: 'kindness',
      subject: 'dare',
      text: "Which pair came first in Dare's list of important values?",
      options: [
        'Loyalty and respect',
        'Honesty and responsibility',
        'Kindness and empathy',
        'Peace and ambition',
      ],
      answer: 2,
      date: '28 August',
    },
    {
      cat: 'kindness',
      subject: 'dare',
      text: 'How did Dare say disagreements should be handled?',
      options: [
        'Keep malice',
        'Calm down, communicate, understand, apologise if needed',
        'Avoid the topic',
        'Let family decide',
      ],
      answer: 1,
      date: '28 August',
    },
    {
      cat: 'kindness',
      subject: 'omolola',
      text: 'Why did Omolola sometimes stay quiet when angry?',
      options: [
        'To punish',
        'Until calm, so she would not say wrong thing',
        'Nothing to say',
        'For Dare to guess',
      ],
      answer: 1,
      date: '28 August',
    },
    {
      cat: 'kindness',
      subject: 'dare',
      text: 'Which five things did Dare list together on 1 September?',
      options: [
        'Understanding, true love, kindness, empathy, communication',
        'Patience, money, respect, laughter, travel',
        'Faith, family, work, health, peace',
        'Honesty, loyalty, romance, trust, forgiveness',
      ],
      answer: 0,
      date: '1 September',
    },
    {
      cat: 'kindness',
      subject: 'dare',
      text: "How did Dare support Omolola's job search on 2 September?",
      options: [
        'Wrote resignation letter',
        'Reviewed CV, suggested internship/junior roles',
        'Told her to stop applying',
        'Applied as her',
      ],
      answer: 1,
      date: '2 September',
    },
    {
      cat: 'kindness',
      subject: 'dare',
      text: "Dare's response about helping a tired, stressed wife?",
      options: [
        "Not husband's role",
        'Normal thing; he would try his best',
        'Only if asked repeatedly',
        'Only weekends',
      ],
      answer: 1,
      date: '6 September',
    },
    {
      cat: 'kindness',
      subject: 'dare',
      text: 'What reassurance did Dare give Omolola on 8 September?',
      options: [
        'Be less friendly',
        'No need to apologise for being herself or kind',
        'Apologise more',
        'Hide kindness',
      ],
      answer: 1,
      date: '8 September',
    },
    {
      cat: 'kindness',
      subject: 'omolola',
      text: 'What two descriptions did Omolola give Dare on 17 October?',
      options: [
        'Safe place and biggest supporter',
        'Teacher and manager',
        'Best friend and brother',
        'Prayer partner and pastor',
      ],
      answer: 0,
      date: '17 October',
    },
    {
      cat: 'kindness',
      subject: 'dare',
      text: "What encouragement did Dare give Omolola's career on 30 October?",
      options: [
        'Give up design',
        'Believed in her potential; keep learning and applying',
        'Wait quietly',
        'Apply to one company',
      ],
      answer: 1,
      date: '30 October',
    },
    {
      cat: 'kindness',
      subject: 'dare',
      text: "How did Dare respond to Omolola's apology on 25 November?",
      options: [
        'Ignored it',
        "'Apology accepted my love'",
        'Asked her to repeat it',
        'Changed topic',
      ],
      answer: 1,
      date: '25 November',
    },
    {
      cat: 'kindness',
      subject: 'omolola',
      text: 'What fourfold promise did Omolola make on 9 December?',
      options: [
        'Support, encourage, believe in, stand by him',
        'Call, text, visit, cook',
        'Pray, sing, dance, laugh',
        'Listen, advise, correct, lead',
      ],
      answer: 0,
      date: '9 December',
    },
    {
      cat: 'liverpool',
      subject: 'omolola',
      text: 'When Dare revealed he was a Liverpool fan, Omolola replied…',
      options: [
        'Up the Reds!',
        "You'll never walk alone",
        'Anfield is calling us',
        'Salah is our king',
      ],
      answer: 1,
      date: '26 August',
    },
    {
      cat: 'liverpool',
      subject: 'dare',
      text: 'Since which year has Dare supported Liverpool?',
      options: ['2005', '2007', '2010', '2015'],
      answer: 1,
      date: '26 August',
    },
    {
      cat: 'liverpool',
      subject: 'omolola',
      text: 'How did Omolola describe her Liverpool support?',
      options: [
        'Only when Salah plays',
        'With my body and soul',
        'Since meeting Dare',
        'Champions League only',
      ],
      answer: 1,
      date: '26 August',
    },
    {
      cat: 'liverpool',
      subject: 'dare',
      text: 'What Liverpool gift did Dare offer Omolola days after meeting?',
      options: [
        'Anfield ticket',
        'Liverpool scarf',
        'Liverpool jersey',
        'Signed Salah photo',
      ],
      answer: 2,
      date: '28 August',
    },
    {
      cat: 'liverpool',
      subject: 'dare',
      text: "Why wasn't Dare keen on another jersey from his friend?",
      options: [
        'Preferred plain clothes',
        'Already had a few jerseys',
        'Liverpool changed colours',
        'Only wore jerseys at Anfield',
      ],
      answer: 1,
      date: '28 August',
    },
    {
      cat: 'liverpool',
      subject: 'omolola',
      text: 'Why did Omolola thank Dare the day after declining the jersey?',
      options: [
        'Because he offered it',
        'He bought two instead',
        'He wore his for her',
        'He promised Anfield trip',
      ],
      answer: 0,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'omolola',
      text: 'What had Omolola been saying since last season?',
      options: [
        'Gakpo should be captain',
        'Salah should not go',
        'Isak should take penalties',
        'New goalkeeper needed',
      ],
      answer: 1,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'dare',
      text: 'Who did Dare say Liverpool needed a special player to replace?',
      options: ['Wirtz', 'Gakpo', 'Salah', 'Ekitike'],
      answer: 2,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'omolola',
      text: 'Which player did Omolola believe would have scored that match?',
      options: ['Ekitike', 'Barcola', 'Victor Muñoz', 'Florian Wirtz'],
      answer: 0,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'both',
      text: 'Isak had 7 goals in 7 games against which team, per Dare?',
      options: ['Newcastle', 'Ipswich Town', 'Arsenal', 'Forest'],
      answer: 3,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'omolola',
      text: 'After Gakpo assisted Isak, Omolola playfully asked…',
      options: [
        'Should Gakpo be captain?',
        'Do you still think Liverpool should sell Gakpo?',
        'Can Gakpo replace Salah?',
        'Matching Gakpo jerseys?',
      ],
      answer: 1,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'both',
      text: 'Which player had Liverpool just bought, per Dare on 29 August?',
      options: ['Barcola', 'Ekitike', 'Isak', 'Wirtz'],
      answer: 0,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'both',
      text: 'Final score of the first Liverpool match you followed together?',
      options: ['1–1', '2–1', '2–2', '3–2'],
      answer: 2,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'both',
      text: 'Which away fixture was next after that draw?',
      options: [
        'Newcastle vs Liverpool',
        'Ipswich Town vs Liverpool',
        'Arsenal vs Liverpool',
        'Forest vs Liverpool',
      ],
      answer: 1,
      date: '29 August',
    },
    {
      cat: 'liverpool',
      subject: 'omolola',
      text: 'How did Omolola divide duties before the Champions League match?',
      options: [
        'Dare prays, she watches',
        'Dare watches, she prays for you both',
        'Both sleep, check later',
        'She commentates, Dare cooks',
      ],
      answer: 1,
      date: '9 September',
    },
    {
      cat: 'liverpool',
      subject: 'dare',
      text: 'What did Dare declare at 2–1 in the Champions League?',
      options: [
        'Liverpool is on FIRE',
        'We are in trouble',
        'Boring match',
        'Another draw',
      ],
      answer: 0,
      date: '9 September',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: "What was Omolola's very first message to Dare?",
      options: ['Hello 👋', 'Hi', 'Good evening', 'How are you?'],
      answer: 1,
      date: '25 August',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'When had Dare joined the church group?',
      options: [
        'That same day',
        'A week earlier',
        'A month earlier',
        'Previous year',
      ],
      answer: 0,
      date: '25 August',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'Who did Dare say he had messaged from the group?',
      options: ['Everyone', 'Only Omolola', 'Group admin', 'Nobody yet'],
      answer: 1,
      date: '25 August',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'How did Omolola introduce her work?',
      options: [
        'Frontend engineer',
        'Product designer',
        'Graphic-design student',
        'Project manager',
      ],
      answer: 1,
      date: '25 August',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'After mentioning Angular, Dare joked…',
      options: [
        'I design what you build',
        'I test what you design',
        'I build what you design',
        'I sell what you design',
      ],
      answer: 2,
      date: '25 August',
    },
    {
      cat: 'us',
      subject: 'both',
      text: 'Which hometown pairing is correct?',
      options: [
        'Dare–Ikirun, Omolola–Ila',
        'Dare–Ila, Omolola–Ikirun',
        'Both Ila',
        'Both Ikirun',
      ],
      answer: 1,
      date: '25 August',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'What name did Dare mistakenly call Omolola on day one?',
      options: ['Omotola', 'Aunty Lola', 'Detective', 'Iyawo mi'],
      answer: 0,
      date: '25 August',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: "What is Dare's usual sleep pattern?",
      options: ['10pm–6am', '11pm–7am', '8–8:30pm to 3–4am', 'Midnight–8am'],
      answer: 2,
      date: '27 August',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'What morning routine did Omolola explain?',
      options: [
        'Wakes 5am, replies after 8am',
        'Wakes 7am, replies immediately',
        'Wakes 4am, replies 6am',
        'Wakes 8am, replies noon',
      ],
      answer: 0,
      date: '27 August',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'How did Omolola describe marriage?',
      options: ['50/50', '70/30', '100/100', '90/10'],
      answer: 2,
      date: '27 August',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: "What is Dare's favourite food?",
      options: ['Eba', 'Rice and beans', 'Ogi', 'Indomie'],
      answer: 2,
      date: '28 August',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'What did Omolola say about beans?',
      options: [
        'Disliked them',
        'Her favourite',
        'Liked them, not favourite',
        'Never eaten them',
      ],
      answer: 2,
      date: '28 August',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'Which series was Omolola rewatching in late August?',
      options: ['The Good Doctor', "Grey's Anatomy", 'House', 'Scrubs'],
      answer: 0,
      date: '29 August',
    },
    {
      cat: 'us',
      subject: 'both',
      text: 'Which birthday pairing is correct?',
      options: [
        'Omolola 14 Aug, Dare 27 Feb',
        'Omolola 27 Feb, Dare 14 Aug',
        'Both August',
        'Both February',
      ],
      answer: 1,
      date: '29 August',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'Which animal did Omolola especially dislike?',
      options: ['Dogs', 'Cats', 'Birds', 'Rabbits'],
      answer: 1,
      date: '29 August',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'What did Omolola cook and invite Dare to join on 30 August?',
      options: [
        'Rice and plantain',
        'Beans and bread',
        'Amala and ila',
        'Eba and okra',
      ],
      answer: 2,
      date: '30 August',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'What playful title did Dare give Omolola?',
      options: [
        'Detective/Product designer',
        'Captain/Designer',
        'Professor/Product designer',
        'Doctor/Designer',
      ],
      answer: 0,
      date: '3 September',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'What teasing phrase did Dare use on 5 September?',
      options: [
        'See your big head',
        'See your small head',
        'Big baby mi',
        'Madam detective',
      ],
      answer: 0,
      date: '5 September',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'What did Omolola say people find surprising about her?',
      options: [
        'Loves parties',
        'Dislikes going out',
        'Sleeps early',
        'Dislikes movies',
      ],
      answer: 1,
      date: '5 September',
    },
    {
      cat: 'us',
      subject: 'both',
      text: 'Which colour pairing is correct?',
      options: [
        'Dare red, Omolola pink',
        'Dare deep blue; Omolola light blue/black/white',
        'Both green',
        'Dare white, Omolola deep blue',
      ],
      answer: 1,
      date: '14 September',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'Which fruits did Dare name as favourites?',
      options: [
        'Mango or banana',
        'Apple or grape',
        'Orange or pineapple',
        'Pear or peach',
      ],
      answer: 1,
      date: '14 September',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: "Dare's playful first answer for favourite place?",
      options: ['Anfield', 'Home', 'Your heart', 'Cambridge'],
      answer: 2,
      date: '15 September',
    },
    {
      cat: 'us',
      subject: 'omolola',
      text: 'What pet name did Omolola use for Dare in September?',
      options: ['My big baby', 'My small baby', 'Detective', 'Alakoba'],
      answer: 0,
      date: '15 September',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'What Yoruba pet name did Dare use for Omolola in October?',
      options: ['Oko mi', 'Iyawo mi', 'Ololufe mi', 'Ifemi'],
      answer: 1,
      date: '8 October',
    },
    {
      cat: 'us',
      subject: 'both',
      text: 'What anniversary did you celebrate on 25 November?',
      options: ['One month', 'Two months', 'Three months', 'Six months'],
      answer: 2,
      date: '25 November',
    },
    {
      cat: 'us',
      subject: 'dare',
      text: 'Which course link did Dare share with Omolola in December?',
      options: [
        'ARU Product Design',
        'ARU Graphic Design',
        'ARU Illustration',
        'ARU Architecture',
      ],
      answer: 1,
      date: '2 December',
    },
    {
      cat: 'final',
      subject: 'both',
      text: 'Exact date of your first chat?',
      options: [
        '24 August 2026',
        '25 August 2026',
        '26 August 2026',
        '1 September 2026',
      ],
      answer: 1,
      date: '25 August',
    },
    {
      cat: 'final',
      subject: 'dare',
      text: "Dare's first proper greeting message was…",
      options: ['Hi', 'Hello 👋', 'How are you doing?', 'Eseun'],
      answer: 1,
      date: '25 August',
    },
    {
      cat: 'final',
      subject: 'omolola',
      text: "Omolola's day-one reply to 'Eseun' was…",
      options: [
        'Ko to pe o',
        "You're welcome sir",
        "Thank you, ma'am",
        "Eku'se o",
      ],
      answer: 0,
      date: '25 August',
    },
    {
      cat: 'final',
      subject: 'omolola',
      text: 'Where did Omolola say she normally watched matches?',
      options: [
        'Home with family',
        'Outside, at football centres',
        'At church',
        "On Dare's second monitor",
      ],
      answer: 1,
      date: '4 September',
    },
    {
      cat: 'final',
      subject: 'both',
      text: 'Final score of that Champions League match on 9 September?',
      options: ['1–1', '2–1 to Liverpool', '2–2', '3–1 to Liverpool'],
      answer: 1,
      date: '9 September',
    },
    {
      cat: 'final',
      subject: 'dare',
      text: 'Dare said Omolola was his favourite person for…',
      options: [
        'Watching football',
        'Sharing his randomest thoughts',
        'Cooking together',
        'Morning walks',
      ],
      answer: 1,
      date: '3 December',
    },
  ];

  var CAT_META = {
    faith: {
      label: 'Faith',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M7 8h10"/></svg>',
    },
    liverpool: {
      label: 'Liverpool',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7l3 2.2-1.1 3.6h-3.8L9 9.2 12 7zM12 3v4M5.5 8.5L9 9.2M18.5 8.5L15 9.2M7 19l3.1-6.2M17 19l-3.1-6.2"/></svg>',
    },
    kindness: {
      label: 'Kindness & Empathy',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    },
    us: {
      label: 'Us / Our Story',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 18V5.5M20 18H6.5"/></svg>',
    },
    final: {
      label: 'Final Challenge',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z"/></svg>',
    },
  };

  var TOTAL = 15; /* 12 rapid questions + 3 final */
  var RAPID = 12;
  var state = null;
  var lastDeckTexts = [];
  var timerId = null;
  var stopConfirmOpen = false;
  var gamesPlayed = 0;

  function $(id) {
    return document.getElementById(id);
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  /* Prefer prompts not used in the previous game, so replays feel fresh. */
  function pick(list, n) {
    var fresh = shuffle(
      list.filter(function (p) {
        return lastDeckTexts.indexOf(p.text) === -1;
      }),
    );
    var stale = shuffle(
      list.filter(function (p) {
        return lastDeckTexts.indexOf(p.text) !== -1;
      }),
    );
    return fresh.concat(stale).slice(0, n);
  }
  function byCat(cat) {
    return POOL.filter(function (p) {
      return p.cat === cat;
    });
  }
  /* Shuffle a question's options so the correct letter moves every game. */
  function shuffledOptions(q) {
    var order = shuffle([0, 1, 2, 3]);
    return {
      cat: q.cat,
      subject: q.subject,
      answerer: q.answerer,
      text: q.text,
      date: q.date,
      options: order.map(function (i) {
        return q.options[i];
      }),
      answer: order.indexOf(q.answer),
    };
  }

  /* Dare's rule: a question about Dare is answered by Omolola, and a
     question about Omolola is answered by Dare. Questions about both of
     them (or general chat facts) are shared out to keep the turns even. */
  function answererForSubject(subject) {
    if (subject === 'dare') return 'Omolola';
    if (subject === 'omolola') return 'Dare';
    return null;
  }

  /* Assign an answerer to every question, aiming for targetDareAnswers
     questions answered by Dare. Returns null when exact balance is
     impossible with this selection, so the caller can draw again. */
  function assignAnswerers(questions, targetDareAnswers, exact) {
    var fixedDareAnswers = 0,
      both = [];
    questions.forEach(function (q) {
      var fixed = answererForSubject(q.subject);
      if (fixed === 'Dare') fixedDareAnswers++;
      else if (!fixed) both.push(q);
    });
    var needFromBoth = targetDareAnswers - fixedDareAnswers;
    if (exact && (needFromBoth < 0 || needFromBoth > both.length)) return null;
    needFromBoth = Math.max(0, Math.min(both.length, needFromBoth));
    var dareBoth = shuffle(both).slice(0, needFromBoth);
    return questions.map(function (q) {
      var answerer = answererForSubject(q.subject);
      if (!answerer) answerer = dareBoth.indexOf(q) !== -1 ? 'Dare' : 'Omolola';
      return Object.assign({}, q, { answerer: answerer });
    });
  }

  /* Alternate turns through the round, starting with the starter. */
  function arrangeAlternating(questions, starter) {
    var queues = { Dare: [], Omolola: [] };
    questions.forEach(function (q) {
      queues[q.answerer].push(q);
    });
    var arranged = [],
      turn = starter;
    while (queues.Dare.length || queues.Omolola.length) {
      if (!queues[turn].length) turn = partnerOf(turn);
      arranged.push(queues[turn].shift());
      turn = partnerOf(turn);
    }
    return arranged;
  }

  function buildDeck(starter) {
    /* 3 from each rapid category = 12, redrawn until the subject rule
       still leaves exactly six questions for each of them to answer. */
    var rapid = null,
      candidate = null,
      attempt;
    for (attempt = 0; attempt < 800 && !rapid; attempt++) {
      candidate = pick(byCat('faith'), 3)
        .concat(pick(byCat('liverpool'), 3))
        .concat(pick(byCat('kindness'), 3))
        .concat(pick(byCat('us'), 3));
      rapid = assignAnswerers(candidate, RAPID / 2, true);
    }
    if (!rapid) rapid = assignAnswerers(candidate, RAPID / 2, false);

    /* Final Challenge: 3 questions, so 2/1 — the starter takes the extra
       one, and the starter swaps every game. */
    var final = null;
    var targetDareAnswers = starter === 'Dare' ? 2 : 1;
    for (attempt = 0; attempt < 800 && !final; attempt++) {
      candidate = pick(byCat('final'), 3);
      final = assignAnswerers(candidate, targetDareAnswers, true);
    }
    if (!final) final = assignAnswerers(candidate, targetDareAnswers, false);

    return arrangeAlternating(rapid, starter)
      .concat(arrangeAlternating(final, starter))
      .map(shuffledOptions);
  }

  function newGame() {
    var starter = gamesPlayed++ % 2 === 0 ? 'Omolola' : 'Dare';
    var deck = buildDeck(starter);
    lastDeckTexts = deck.map(function (p) {
      return p.text;
    });
    state = {
      deck: deck,
      starter: starter,
      idx: 0,
      scores: { Dare: 0, Omolola: 0 },
      correct: { Dare: 0, Omolola: 0 },
      played: { Dare: 0, Omolola: 0 },
      history: [],
      feedback: null,
      timerOn: $('timerToggle').checked,
      locked: false,
    };
    updateScoreboard(false);
    show('quizScreen');
    renderQuestion();
  }

  function show(id) {
    [
      'startScreen',
      'quizScreen',
      'finalIntroScreen',
      'finalScreen',
      'stoppedScreen',
    ].forEach(function (s) {
      $(s).classList.toggle('hidden', s !== id);
    });
    /* Stop is only for live gameplay, including the Final Challenge intro. */
    $('stopBtn').classList.toggle(
      'hidden',
      id !== 'quizScreen' && id !== 'finalIntroScreen',
    );
    if (id === 'stoppedScreen') $('undoBtn').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function playerFor(idx) {
    return state.deck[idx].answerer;
  }
  function partnerOf(name) {
    return name === 'Dare' ? 'Omolola' : 'Dare';
  }
  function pointsFor(idx) {
    return idx >= RAPID ? 2 : 1;
  }

  function updateScoreboard(bumpPlayer) {
    $('scoreDare').textContent = state ? state.scores.Dare : 0;
    $('scoreOmolola').textContent = state ? state.scores.Omolola : 0;
    if (bumpPlayer) {
      var el = bumpPlayer === 'Dare' ? $('scoreDare') : $('scoreOmolola');
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    }
    var done = state ? Math.min(state.idx, TOTAL) : 0;
    $('progressFill').style.width = (done / TOTAL) * 100 + '%';
    $('progressBar').setAttribute('aria-valuenow', String(done));
    if (!state) {
      $('roundLabel').textContent = 'Ready?';
      $('roundSub').textContent = TOTAL + ' questions';
    } else if (state.idx >= TOTAL) {
      $('roundLabel').textContent = 'Full time';
      $('roundSub').textContent = '100/100';
    } else if (state.idx >= RAPID) {
      $('roundLabel').textContent = 'Final Challenge';
      $('roundSub').textContent =
        state.idx + 1 + ' of ' + TOTAL + ' · ×2 points';
    } else {
      $('roundLabel').textContent =
        'Question ' + (state.idx + 1) + ' of ' + TOTAL;
      $('roundSub').textContent = 'Rapid round';
    }
    $('undoBtn').classList.toggle('hidden', !(state && state.history.length));
  }

  /* ---------------- timer ---------------- */
  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }
  function startTimer() {
    stopTimer();
    var box = $('timerBox');
    if (!state.timerOn) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    $('timeUp').classList.remove('show');
    var left = 30,
      paused = false;
    var num = $('timerNum'),
      fill = $('timerFill'),
      pauseBtn = $('pauseBtn');
    num.textContent = left;
    num.classList.remove('low');
    fill.style.width = '100%';
    pauseBtn.classList.remove('hidden');
    pauseBtn.textContent = 'Pause';
    pauseBtn.onclick = function () {
      paused = !paused;
      pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    };
    timerId = setInterval(function () {
      if (paused || stopConfirmOpen) return;
      left--;
      if (left <= 0) {
        left = 0;
        stopTimer();
        $('timeUp').classList.add('show');
      }
      num.textContent = left;
      fill.style.width = (left / 30) * 100 + '%';
      num.classList.toggle('low', left <= 10);
    }, 1000);
  }

  /* ---------------- question flow ---------------- */
  function renderQuestion() {
    window.scrollTo(0, 0);
    var q = state.deck[state.idx];
    var player = playerFor(state.idx);
    state.locked = false;

    var fb = $('feedback');
    if (state.feedback) {
      fb.textContent = state.feedback.text;
      fb.className = 'feedback show' + (state.feedback.missed ? ' missed' : '');
    } else {
      fb.className = 'feedback';
      fb.textContent = '';
    }

    var meta = CAT_META[q.cat];
    var pill = $('catPill');
    pill.className = 'cat-pill ' + q.cat;
    pill.innerHTML = meta.icon + '<span>' + meta.label + '</span>';
    $('pointsLabel').textContent =
      pointsFor(state.idx) === 2 ? 'Worth 2 points ★' : 'Worth 1 point';

    var subjectLabel =
      q.subject === 'dare'
        ? 'Dare'
        : q.subject === 'omolola'
          ? 'Omolola'
          : 'you both';
    var badge = $('turnBadge');
    badge.className = 'turn' + (player === 'Dare' ? ' dare' : '');
    badge.textContent = player + '’s turn — question about ' + subjectLabel;

    $('promptText').textContent = q.text;

    $('instructionText').innerHTML =
      q.subject === 'both'
        ? '<strong>' +
          player +
          '</strong>, this one’s about you both — tap your answer. ' +
          'The real one from your chats is in there, and you’ll see right or wrong straight away.'
        : '<strong>' +
          player +
          '</strong>, how well do you know ' +
          subjectLabel +
          '? Tap your answer — ' +
          'the real one from your chats is in there, and you’ll see right or wrong straight away.';

    $('answerBox').classList.remove('show');
    $('skipBtn').classList.remove('hidden');

    /* Options A-D */
    var box = $('options');
    box.innerHTML = '';
    q.options.forEach(function (opt, i) {
      var letter = 'ABCD'[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.setAttribute('aria-label', 'Option ' + letter + ': ' + opt);
      btn.innerHTML =
        '<span class="option-letter" aria-hidden="true">' +
        letter +
        '</span><span></span>';
      btn.children[1].textContent = opt;
      btn.onclick = function () {
        chooseOption(q, player, i, btn);
      };
      box.appendChild(btn);
    });

    var actions = $('actions');
    actions.className = 'actions';
    actions.innerHTML = '';

    updateScoreboard(false);
    startTimer();
  }

  function chooseOption(q, player, chosen, btn) {
    if (state.locked) return;
    state.locked = true;
    stopTimer();
    $('timerBox').classList.add('hidden');
    $('timeUp').classList.remove('show');
    $('pauseBtn').classList.add('hidden');
    $('skipBtn').classList.add('hidden');

    var buttons = $('options').querySelectorAll('.option-btn');
    buttons.forEach(function (b) {
      b.disabled = true;
    });

    var pts = pointsFor(state.idx);
    var gotIt = chosen === q.answer;
    var correctBtn = buttons[q.answer];
    correctBtn.classList.add('correct');
    correctBtn.insertAdjacentHTML(
      'beforeend',
      '<span class="option-mark" aria-hidden="true">✓</span>',
    );
    if (!gotIt) {
      btn.classList.add('wrong');
      btn.insertAdjacentHTML(
        'beforeend',
        '<span class="option-mark" aria-hidden="true">✗</span>',
      );
    }

    $('answerText').textContent = q.options[q.answer];
    $('answerBox').querySelector('.a-label').textContent =
      'The real answer · from your chat on ' + q.date;
    $('answerBox').classList.add('show');

    $('instructionText').innerHTML = gotIt
      ? '✓ <strong>Correct, ' +
        player +
        '!</strong> +' +
        pts +
        (pts === 2 ? ' points' : ' point') +
        ' — that was ' +
        q.date +
        ', straight from your chats. ♥'
      : '✗ <strong>Not quite, ' +
        player +
        '.</strong> The green one is the real answer — ' +
        'from your chat on ' +
        q.date +
        '. A sweet one to relive together.';

    var bump = applyScore(gotIt);
    updateScoreboard(bump);

    var actions = $('actions');
    actions.className = 'actions';
    actions.innerHTML = '';
    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'btn btn-primary';
    next.textContent =
      state.idx === RAPID - 1
        ? 'To the Final Challenge ★'
        : state.idx === TOTAL - 1
          ? 'See the final score ♥'
          : 'Next question →';
    next.onclick = function () {
      advance(null);
    };
    actions.appendChild(next);
    next.focus({ preventScroll: true });
  }

  function snapshot() {
    state.history.push({
      idx: state.idx,
      scores: { Dare: state.scores.Dare, Omolola: state.scores.Omolola },
      correct: {
        Dare: state.correct.Dare,
        Omolola: state.correct.Omolola,
      },
      played: { Dare: state.played.Dare, Omolola: state.played.Omolola },
    });
  }

  function applyScore(gotIt) {
    snapshot();
    var player = playerFor(state.idx);
    var pts = pointsFor(state.idx);
    state.played[player]++;
    if (gotIt) {
      state.scores[player] += pts;
      state.correct[player]++;
      state.feedback = {
        text: '✓ Correct! ' + player + ' +' + pts + '.',
        missed: false,
      };
      return player;
    }
    state.feedback = {
      text: '✗ Wrong one — the green answer was the real one from your chats.',
      missed: true,
    };
    return null;
  }

  function advance(bump) {
    stopTimer();
    state.idx++;
    updateScoreboard(bump);
    if (state.idx === RAPID) {
      var fb = $('feedbackIntro');
      if (state.feedback) {
        fb.textContent = state.feedback.text;
        fb.className =
          'feedback show' + (state.feedback.missed ? ' missed' : '');
      } else fb.className = 'feedback';
      $('introScoreLine').textContent =
        'Dare ' + state.scores.Dare + ' — ' + state.scores.Omolola + ' Omolola';
      show('finalIntroScreen');
    } else if (state.idx >= TOTAL) {
      renderFinal();
    } else {
      renderQuestion();
    }
  }

  /* ---------------- final ---------------- */
  function renderFinal() {
    stopTimer();
    updateScoreboard(false);
    var d = state.scores.Dare,
      o = state.scores.Omolola;
    /* 12 rapid points + 3 final questions at 2 points = 18 between them. */
    var combined = d + o,
      maxCombined = 18;

    $('finalDare').textContent = d;
    $('finalOmolola').textContent = o;
    $('detailDare').textContent =
      state.correct.Dare + ' of ' + state.played.Dare + ' questions nailed';
    $('detailOmolola').textContent =
      state.correct.Omolola +
      ' of ' +
      state.played.Omolola +
      ' questions nailed';

    var title, verdict;
    if (d === o) {
      title = 'Perfectly matched ♥';
      verdict =
        'Dead level, chief — which honestly suits you two. Nobody wins alone here; ' +
        'you both just proved the <strong>100/100</strong> thing is real.';
    } else {
      var winner = d > o ? 'Dare' : 'Omolola';
      var loser = d > o ? 'Omolola' : 'Dare';
      title = winner + ' takes it ♥';
      verdict =
        '<strong>' +
        winner +
        '</strong> edges it tonight — but ' +
        loser +
        ', every miss was just a new thing learned about each other. ' +
        'Rematch rights are absolutely granted.';
    }
    $('finalTitle').textContent = title;
    $('verdictText').innerHTML = verdict;

    var teamLine;
    if (combined >= 15)
      teamLine =
        'Heart-to-heart champions. Cambridge to Nigeria, and you still read each other like that?';
    else if (combined >= 11)
      teamLine =
        'A proper team score — you know each other well, with a few sweet surprises left.';
    else if (combined >= 7)
      teamLine =
        'Plenty discovered tonight. Those misses are just future favourite stories.';
    else
      teamLine =
        'Plenty of your story still to relive — replay and those chats will come flooding back.';
    $('combinedText').innerHTML =
      'Together you scored ' +
      combined +
      ' of ' +
      maxCombined +
      ' possible points.<br>' +
      teamLine;

    show('finalScreen');
    spawnHearts();
  }

  function spawnHearts() {
    var box = $('hearts');
    box.innerHTML = '';
    for (var i = 0; i < 14; i++) {
      var s = document.createElement('span');
      s.textContent = '♥';
      s.style.left = 4 + Math.random() * 92 + '%';
      s.style.fontSize = 16 + Math.random() * 22 + 'px';
      s.style.animationDelay = Math.random() * 0.9 + 's';
      box.appendChild(s);
    }
  }

  /* ---------------- stop game ---------------- */
  function openStopConfirm() {
    if (!state || state.idx >= TOTAL) return;
    stopConfirmOpen = true;
    $('stopConfirm').classList.remove('hidden');
    $('keepPlayingBtn').focus();
  }
  function closeStopConfirm() {
    stopConfirmOpen = false;
    $('stopConfirm').classList.add('hidden');
  }
  function renderStopped() {
    stopTimer();
    var playedCount = Math.min(state.history.length, TOTAL);
    var d = state.scores.Dare,
      o = state.scores.Omolola;
    $('stoppedDare').textContent = d;
    $('stoppedOmolola').textContent = o;
    $('stoppedDetailDare').textContent =
      state.correct.Dare + ' of ' + state.played.Dare + ' questions nailed';
    $('stoppedDetailOmolola').textContent =
      state.correct.Omolola +
      ' of ' +
      state.played.Omolola +
      ' questions nailed';
    $('stoppedMeta').textContent =
      playedCount +
      ' of ' +
      TOTAL +
      (playedCount === 1 ? ' question' : ' questions') +
      ' played.';
    $('stoppedLeader').textContent =
      d === o
        ? 'Dead level so far — perfectly matched, as ever. ♥'
        : (d > o ? 'Dare' : 'Omolola') +
          ' was leading when you stopped. Rematch rights granted.';
    updateScoreboard(false);
    $('roundLabel').textContent = 'Stopped';
    $('roundSub').textContent = playedCount + ' of ' + TOTAL + ' played';
    $('progressFill').style.width = (playedCount / TOTAL) * 100 + '%';
    $('progressBar').setAttribute('aria-valuenow', String(playedCount));
    show('stoppedScreen');
    $('stoppedTitle').focus({ preventScroll: true });
  }

  /* ---------------- wiring ---------------- */
  $('poolMeta').textContent =
    POOL.length +
    ' questions from your real chats in the deck — a fresh mix is shuffled every game, so replays stay surprising.';

  $('startBtn').addEventListener('click', newGame);
  $('playAgainBtn').addEventListener('click', newGame);
  $('stoppedPlayAgainBtn').addEventListener('click', newGame);
  $('beginFinalBtn').addEventListener('click', function () {
    show('quizScreen');
    renderQuestion();
  });
  function backToStart() {
    stopTimer();
    closeStopConfirm();
    state = null;
    updateScoreboard(false);
    show('startScreen');
  }
  $('backBtn').addEventListener('click', backToStart);
  $('stoppedBackBtn').addEventListener('click', backToStart);
  $('stopBtn').addEventListener('click', openStopConfirm);
  $('keepPlayingBtn').addEventListener('click', function () {
    closeStopConfirm();
    $('stopBtn').focus();
  });
  $('confirmStopBtn').addEventListener('click', function () {
    if (!state) return;
    closeStopConfirm();
    renderStopped();
  });
  $('stopConfirm').addEventListener('click', function (event) {
    if (event.target === this) {
      closeStopConfirm();
      $('stopBtn').focus();
    }
  });
  document.addEventListener('keydown', function (event) {
    if (stopConfirmOpen && event.key === 'Escape') {
      closeStopConfirm();
      $('stopBtn').focus();
    }
  });
  $('skipBtn').addEventListener('click', function () {
    if (!state) return;
    snapshot();
    state.played[playerFor(state.idx)]++;
    state.feedback = {
      text: 'Skipped — no points, on to the next one.',
      missed: true,
    };
    advance(null);
  });
  $('undoBtn').addEventListener('click', function () {
    if (!state || !state.history.length) return;
    var prev = state.history.pop();
    state.idx = prev.idx;
    state.scores = prev.scores;
    state.correct = prev.correct;
    state.played = prev.played;
    state.feedback = null;
    show('quizScreen');
    renderQuestion();
  });

  updateScoreboard(false);
})();
