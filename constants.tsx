
import { Note } from './types';

export const CLASSES = ['5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];

export const SUBJECTS_BY_STREAM = {
  Science: ['Physics', 'Chemistry', 'Maths', 'Biology', 'English', 'IT'],
  Commerce: ['Book Keeping', 'Economics', 'OCM', 'SP', 'English', 'IT'],
  Arts: ['History', 'Geography', 'Political Science', 'Economics', 'English', 'Psychology'],
  Generic: ['Maths', 'Science', 'English', 'Hindi', 'Marathi', 'History', 'Geography', 'Economics']
};

const fakeNames = ['Aarav S.', 'Ishani G.', 'Kabir V.', 'Ananya I.', 'Rohan M.', 'Sia K.', 'Arjun D.', 'Meera N.', 'Rahul P.', 'Priya S.', 'Vikram R.', 'Sneha T.', 'Amit K.', 'Jaya B.', 'Karan L.', 'Divya H.', 'Omkar W.', 'Tanvi Z.', 'Sameer F.', 'Ritu Q.'];
const noteTypes = ['Full Chapter Notes', 'Mind Map', 'Previous Year Questions (PYQs)', 'Quick Revision Table', 'Formula Sheet'];

const generateMockNotes = (): Note[] => {
  const notes: Note[] = [];
  CLASSES.forEach((cls) => {
    const subjects = (cls === '11th' || cls === '12th') 
      ? [...new Set([...SUBJECTS_BY_STREAM.Science, ...SUBJECTS_BY_STREAM.Commerce, ...SUBJECTS_BY_STREAM.Arts])]
      : SUBJECTS_BY_STREAM.Generic;

    subjects.forEach((sub) => {
      // Generate at least 2-3 detailed samples for each subject/class combination 
      // to simulate the "20 notes per subject" across the app experience
      for (let i = 1; i <= 3; i++) {
        const type = noteTypes[Math.floor(Math.random() * noteTypes.length)];
        notes.push({
          id: `${cls}-${sub}-${i}`,
          title: `${sub}: Ch ${i} ${type}`,
          description: `Comprehensive ${type} specifically designed for Maharashtra State Board exams. High quality handwritten content.`,
          subject: sub,
          chapterName: `Chapter ${i}: ${sub} Basics`,
          price: [18, 19, 25, 28, 29][Math.floor(Math.random() * 5)],
          author: fakeNames[Math.floor(Math.random() * fakeNames.length)],
          class: cls,
          pdfUrl: '#',
          isImportant: Math.random() > 0.7
        });
      }
    });
  });
  return notes;
};

export const MOCK_NOTES: Note[] = generateMockNotes();

export const FAQ_DATA = [
  {
    q: "How to buy notes?",
    a: "Go to the Marketplace, select the notes you like, and click the 'Buy' button. Once payment is successful, the PDF will be available in your account."
  },
  {
    q: "How to earn money?",
    a: "Upload your handwritten notes. When a student buys them, the amount (minus commission) will be added to your wallet."
  },
  {
    q: "What are the refund rules?",
    a: "Refunds are not available once a PDF has been downloaded. Please read the description carefully before buying."
  }
];
