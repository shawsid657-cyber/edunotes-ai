// Chapter notes engine.
//
// Hand-written NCERT notes live in ./notes/science10a.js and science10b.js.
// Other chapters get a generated study guide: honest study steps for that
// subject, marked as "Auto study sheet", until a teacher writes the notes.

import { SCIENCE10A } from './notes/science10a.js';
import { SCIENCE10B } from './notes/science10b.js';

const CURATED = { ...SCIENCE10A, ...SCIENCE10B };

const norm = (text) => String(text || '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const FOCUS = [
  [/math/i, 'formulas, step-by-step methods and solved sums'],
  [/physics/i, 'formulas, SI units, ray diagrams and numericals'],
  [/chemistry/i, 'equations, reactions and definitions'],
  [/biology|science/i, 'definitions, labelled diagrams and processes'],
  [/history/i, 'dates, causes, effects and key terms'],
  [/geography/i, 'maps, climate and resources'],
  [/english/i, 'reading, grammar rules and model answers'],
  [/hindi/i, 'पाठ, व्याकरण नियम और उदाहरण'],
  [/bengali/i, 'গদ্য, পদ্য, ব্যাকরণ ও রচনা'],
  [/sanskrit/i, 'पाठ, व्याकरण और अनुवाद'],
  [/computer|information technology/i, 'concepts, steps and small programs'],
  [/accountancy/i, 'formats, journal entries and adjustments'],
  [/business/i, 'definitions, features and examples'],
  [/economics/i, 'definitions, graphs and examples'],
  [/political|civics/i, 'definitions, articles and Indian examples']
];

function focusFor(subjectName) {
  const hit = FOCUS.find(([pattern]) => pattern.test(subjectName));
  return hit ? hit[1] : 'definitions, examples and practice questions';
}

// A generated study sheet for a chapter that has no written notes yet.
// It gives the student a real plan and self-check list, not invented facts.
function studyGuide(subject, chapter) {
  const focus = focusFor(subject.name);
  const title = chapter.title;
  const cls = subject.class;
  const board = subject.board;

  return {
    kind: 'study-guide',
    source: `${board} Class ${cls} ${subject.name} syllabus`,
    summary:
      `${title} is a chapter of ${subject.name} for Class ${cls} (${board}). ` +
      `In this chapter you work on ${focus}, and the questions in your exam come from the same topics. ` +
      `Start by reading the chapter once without a pen. Then write the main headings of "${title}" on one page. ` +
      `Under each heading, write the definition, one example and one diagram or formula. ` +
      `Do the in-text questions first, then the exercise questions. Mark every question you cannot do and ask your teacher about it the next day. ` +
      `Revise the page you wrote after two days, then again after a week. ` +
      `Short notes in your own words work better than reading the chapter again and again.`,
    concepts: [
      `Read the chapter "${title}" and list its main headings. Each heading is one concept to learn.`,
      'Write every new term with a one-line definition in your notebook.',
      'Mark the formulas or rules and write what each symbol means.',
      'Draw each diagram once with a pencil and label every part.',
      'Copy one solved example fully, then solve the next one without looking.',
      'Write the reason for each step in a long answer; reasons carry marks.',
      'Do the exercise questions at the end of the chapter and check your answers.',
      'Make five self-test questions from the chapter and answer them after two days.'
    ],
    table: {
      head: ['Part of the chapter', 'What to prepare'],
      rows: [
        ['Definitions', 'One line for each key term, in your own words'],
        ['Formulas or rules', 'Formula, meaning of each symbol, SI unit'],
        ['Diagrams', 'Neat labelled diagram, drawn twice'],
        ['Solved examples', 'One example copied, one solved alone'],
        ['Exercise questions', 'All questions tried, answers checked'],
        ['Exam practice', 'Two long answers and five short answers in 30 minutes']
      ]
    },
    examples: [
      {
        title: 'How to answer a long question from this chapter',
        steps: [
          `Read the question and underline the key word, such as define, explain, or give reasons.`,
          'Write a one-line definition or statement first.',
          'Add three to five points, one idea in each point.',
          'Add a diagram or formula if the chapter has one, then a short conclusion.'
        ]
      },
      {
        title: 'How to prepare a numerical or a rule-based answer',
        steps: [
          'Write the given values with their units.',
          'Write the formula or rule you will use.',
          'Put the values in the formula and solve step by step.',
          'Write the answer with the correct unit and check that it is sensible.'
        ]
      }
    ],
    mcq: [
      { q: `What is the best first step when you start "${title}"?`, options: ['Memorise the exercise answers', 'Read the chapter once and list its headings', 'Skip to the last page', 'Only read the diagrams'], answer: 1, why: 'A quick full read gives you the map of the chapter before you learn the details.' },
      { q: 'Where do exam questions from this chapter come from?', options: ['Only from the pictures', 'From the chapter topics and exercise questions', 'From other classes', 'From the index page'], answer: 1, why: 'Questions come from the topics and the exercise questions of the chapter.' },
      { q: 'What should you write with every formula?', options: ['Only the formula', 'The meaning of each symbol and the unit', 'The page number', 'Nothing else'], answer: 1, why: 'Marks are lost when units or symbols are wrong.' },
      { q: 'When is the best time to revise this chapter?', options: ['Only on the exam day', 'After two days and again after a week', 'Never', 'Before you read it'], answer: 1, why: 'Spaced revision keeps the chapter in memory for longer.' },
      { q: 'Why should you solve one example without looking at the book?', options: ['To save time', 'To check that you really understand the method', 'To copy it later', 'It is not needed'], answer: 1, why: 'Solving alone shows whether you can use the method in the exam.' }
    ],
    short: [
      { q: `Write the main headings of "${title}".`, answer: 'Look at the chapter and write each heading in order. Under each heading write the definition, one example and one diagram or formula.' },
      { q: 'How will you learn the key terms of this chapter?', answer: 'Write each term with a one-line definition in your own words, then test yourself after two days.' },
      { q: 'What will you do with the exercise questions?', answer: 'Try every question yourself, check the answers, and mark the ones you cannot do for your teacher.' },
      { q: 'How do you write a good long answer?', answer: 'Start with a one-line definition, add points in order, add a diagram or formula, and end with a short conclusion.' },
      { q: 'How will you revise this chapter before the exam?', answer: 'Read your one-page notes, solve two long and five short questions in 30 minutes, then check the answers.' }
    ]
  };
}

// Build the notes for one chapter. Always returns the same shape.
export function notesFor(subject, chapter) {
  const hit = CURATED[norm(chapter.title)];
  return hit ? { kind: 'ncert', ...hit } : studyGuide(subject, chapter);
}

// Section list for the chapter page. Free sections carry full content.
// Paid sections carry a small teaser when the chapter is locked.
export function notesPayload(subject, chapter, unlocked) {
  const notes = notesFor(subject, chapter);
  const payload = {
    kind: notes.kind,
    source: notes.source,
    summary: notes.summary,
    concepts: notes.concepts
  };

  if (unlocked) {
    payload.table = notes.table;
    payload.examples = notes.examples;
    payload.questions = { mcq: notes.mcq, short: notes.short };
    return payload;
  }

  payload.table = { locked: true, sample: notes.table.rows[0] };
  payload.examples = { locked: true, count: notes.examples.length, sampleTitle: notes.examples[0].title };
  payload.questions = {
    locked: true,
    counts: { mcq: notes.mcq.length, short: notes.short.length },
    sample: notes.mcq[0].q
  };
  return payload;
}

// "Generate AI Notes": build a short revision plan from this chapter's notes.
export function studyPlan(subject, chapter) {
  const notes = notesFor(subject, chapter);
  const concepts = notes.concepts.slice(0, 5);
  return {
    kind: notes.kind,
    minutes: 45,
    plan: [
      `Read the summary of "${chapter.title}" once (5 minutes).`,
      `Learn the key ideas: ${concepts.slice(0, 3).join('; ')} (15 minutes).`,
      'Write the formulas and definitions in your notebook from memory, then check (10 minutes).',
      'Solve the two worked examples without looking at the steps (10 minutes).',
      'Answer three short questions and one MCQ set, then check your answers (5 minutes).'
    ],
    flashcards: notes.concepts.slice(0, 5).map((concept, index) => ({
      q: `Key idea ${index + 1}: can you explain this in one line?`,
      a: concept
    }))
  };
}
