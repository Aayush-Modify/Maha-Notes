
import { User, Note } from './types';
import { MOCK_NOTES } from './constants';

const DB_KEYS = {
  USERS: 'mahanotes_users',
  NOTES: 'mahanotes_notes',
  PURCHASES: 'mahanotes_purchases',
  CURRENT_USER: 'mahanotes_active_session'
};

export const DB = {
  // Initialize DB with seed data if empty
  init: () => {
    if (!localStorage.getItem(DB_KEYS.NOTES)) {
      localStorage.setItem(DB_KEYS.NOTES, JSON.stringify(MOCK_NOTES));
    }
    if (!localStorage.getItem(DB_KEYS.PURCHASES)) {
      localStorage.setItem(DB_KEYS.PURCHASES, JSON.stringify([]));
    }
    if (!localStorage.getItem(DB_KEYS.USERS)) {
      localStorage.setItem(DB_KEYS.USERS, JSON.stringify({}));
    }
  },

  // User Operations
  saveUser: (user: User) => {
    const users = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '{}');
    users[user.mobile] = user;
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(DB_KEYS.CURRENT_USER, user.mobile);
  },

  getCurrentUser: (): User | null => {
    const mobile = localStorage.getItem(DB_KEYS.CURRENT_USER);
    if (!mobile) return null;
    const users = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '{}');
    return users[mobile] || null;
  },

  logout: () => {
    localStorage.removeItem(DB_KEYS.CURRENT_USER);
  },

  // Notes Operations
  getAllNotes: (): Note[] => {
    return JSON.parse(localStorage.getItem(DB_KEYS.NOTES) || '[]');
  },

  addNote: (note: Note) => {
    const notes = DB.getAllNotes();
    notes.unshift(note);
    localStorage.setItem(DB_KEYS.NOTES, JSON.stringify(notes));
  },

  // Purchase Operations
  buyNote: (mobile: string, noteId: string) => {
    const purchases = JSON.parse(localStorage.getItem(DB_KEYS.PURCHASES) || '[]');
    if (!purchases.find((p: any) => p.mobile === mobile && p.noteId === noteId)) {
      purchases.push({ mobile, noteId, date: new Date().toISOString() });
      localStorage.setItem(DB_KEYS.PURCHASES, JSON.stringify(purchases));
    }
  },

  getPurchasedNoteIds: (mobile: string): string[] => {
    const purchases = JSON.parse(localStorage.getItem(DB_KEYS.PURCHASES) || '[]');
    return purchases
      .filter((p: any) => p.mobile === mobile)
      .map((p: any) => p.noteId);
  },

  getStats: (mobile: string) => {
    const notes = DB.getAllNotes();
    const purchasedIds = DB.getPurchasedNoteIds(mobile);
    const myUploads = notes.filter(n => n.mobileOwner === mobile); // mobileOwner is a new field
    return {
      purchasedCount: purchasedIds.length,
      uploadedCount: myUploads.length
    };
  }
};
