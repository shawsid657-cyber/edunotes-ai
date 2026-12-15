// Curriculum helpers. The syllabus data lives in subjects.js.
export { BOARDS, buildCurriculum } from './subjects.js';

const STYLE = {
  Mathematics: { focus: 'formulas, step-by-step methods and solved sums', action: 'Write the formula first, then solve one step at a time.' },
  Maths: { focus: 'formulas, step-by-step methods and solved sums', action: 'Write the formula first, then solve one step at a time.' },
  Science: { focus: 'definitions, diagrams and examples from daily life', action: 'Draw the diagram with neat labels and learn the reason behind each process.' },
  English: { focus: 'reading, grammar rules and model answers', action: 'Read the passage twice, then answer in your own words.' },
  Hindi: { focus: 'पाठ, व्याकरण नियम और उदाहरण', action: 'पाठ को दो बार पढ़ें और उत्तर अपने शब्दों में लिखें।' },
  Sanskrit: { focus: 'पाठ, व्याकरण और अनुवाद', action: 'शब्दरूप और धातुरूप लिखकर याद करें।' },
  'Social Science': { focus: 'dates, maps, key terms and cause and effect', action: 'Make a short timeline and learn the key terms.' },
  Physics: { focus: 'formulas, SI units, derivations and numericals', action: 'Write the given values with units, then use the formula.' },
  Chemistry: { focus: 'reactions, equations and periodic trends', action: 'Balance each equation and note the conditions above the arrow.' },
  Biology: { focus: 'labelled diagrams, processes and definitions', action: 'Practise the diagram and write the function of each part.' },
  Accountancy: { focus: 'formats, journal entries and adjustments', action: 'Write the format first, then post each entry.' },
  'Business Studies': { focus: 'definitions, features and examples', action: 'Learn the points in order and add one example for each.' },
  Economics: { focus: 'definitions, graphs and real examples', action: 'Draw the graph with labels on both axes.' },
  'Computer Science': { focus: 'concepts, syntax and small programs', action: 'Type the program yourself and run it once.' },
  Computer: { focus: 'concepts, tools and safety rules', action: 'Try each step on the computer yourself.' },
  IT: { focus: 'tools, documents and digital safety', action: 'Practise the tool once on your computer.' },
  Bengali: { focus: 'গদ্য, পদ্য, ব্যাকরণ ও রচনা', action: 'পাঠটি দুবার পড়ে নিজের ভাষায় উত্তর লিখুন।' }
};

function styleFor(name) {
  const match = Object.keys(STYLE).find((key) => name.includes(key));
  return STYLE[match] || STYLE.Science;
}

export function studyPage(subjectName, chapterTitle, cls, board) {
  const style = styleFor(subjectName);
  const lang = subjectName.includes('Bengali') ? 'bn' : subjectName.includes('Hindi') || subjectName.includes('Sanskrit') ? 'hi' : 'en';

  if (lang === 'bn') {
    return {
      heading: chapterTitle,
      intro: `এটি ${board} বোর্ডের ক্লাস ${cls} ${subjectName} বইয়ের "${chapterTitle}" অধ্যায়ের একটি নমুনা পৃষ্ঠা। এই অধ্যায়ে ${style.focus} এর উপর জোর দেওয়া হয়েছে।`,
      sections: [
        {
          heading: 'মূল ধারণা',
          body: `${chapterTitle} বুঝতে প্রথমে মূল সংজ্ঞাটি পড়ুন। তারপর একটি উদাহরণ নিজে সমাধান করুন। প্রতিটি উত্তরে কারণ লিখুন, তাতে নম্বর বাড়ে।`
        },
        {
          heading: 'কীভাবে পড়বেন',
          body: 'প্রথমে অধ্যায়টি একবার পুরো পড়ুন। তারপর গুরুত্বপূর্ণ বিষয়গুলির একটি ছোট তালিকা তৈরি করুন। শেষে বই না দেখে প্রশ্নগুলির উত্তর দিন।'
        }
      ],
      keyPoints: [
        'সংজ্ঞাটি এক বাক্যে লিখে মনে রাখুন।',
        'একটি সমাধান করা উদাহরণ খাতায় লিখুন।',
        'শিক্ষক বারবার যে বিষয় বলেন, সেগুলি চিহ্নিত করুন।',
        'সপ্তাহে একবার অধ্যায়টি পুনরাবৃত্তি করুন।'
      ]
    };
  }

  const hi = lang === 'hi';
  return {
    heading: chapterTitle,
    intro: hi
      ? `यह पृष्ठ कक्षा ${cls} (${board}) के विषय ${subjectName} के अध्याय "${chapterTitle}" का नमूना पृष्ठ है। इस अध्याय में ${style.focus} पर ध्यान दिया गया है।`
      : `This is a free sample page from "${chapterTitle}", a Class ${cls} ${board} ${subjectName} chapter. The notes focus on ${style.focus}.`,
    sections: [
      {
        heading: hi ? 'मुख्य विचार' : 'Key idea',
        body: hi
          ? `${chapterTitle} को समझने के लिए पहले मूल परिभाषा पढ़ें। इसके बाद एक-एक उदाहरण हल करें। हर उत्तर में कारण लिखें, इससे अंक बढ़ते हैं।`
          : `Start with the basic definition of ${chapterTitle}. Then work through one solved example. Write the reason for every answer, because examiners give marks for the method, not only the final answer.`
      },
      {
        heading: hi ? 'कैसे पढ़ें' : 'How to study it',
        body: hi
          ? `पहले अध्याय पूरा पढ़ें। फिर महत्वपूर्ण बिंदुओं की सूची बनाएं। अंत में बिना देखे प्रश्न हल करें। ${style.action}`
          : `Read the chapter once without stopping. Then make a short list of important points. Finally, solve the questions without looking at the book. ${style.action}`
      }
    ],
    keyPoints: hi
      ? ['परिभाषा याद करें और एक उदाहरण लिखें।', 'चित्र या सूत्र को नाम के साथ बनाएं।', 'पिछले वर्ष के प्रश्न हल करें।', 'हर सप्ताह दोहराई करें।']
      : [
          `Learn the definition of ${chapterTitle} in one clear sentence.`,
          'Write one solved example in your notebook from memory.',
          'Mark the points your teacher repeats in class.',
          'Revise this chapter once a week to keep it fresh.'
        ]
  };
}
