/**
 * API Service for Notes App
 * Handles all communication with the backend API
 */

const API_BASE_URL = '/api';

export const notesAPI = {
  /**
   * Fetch all notes and users from the database
   * @returns {Promise<Array>} Array of all notes with user information
   */
  async getAllNotes() {
    try {
      const response = await fetch(`${API_BASE_URL}/notesposted.php`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const html = await response.text();
      console.log('getAllNotes - parsing HTML response');
      
      // notesposted.php returns an HTML table, not JSON. Parse the table robustly.
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      // Select the table that contains a Note column in its header (the Notes Posted table)
      const tables = Array.from(doc.querySelectorAll('table'));
      const notesTable = tables.find((tbl) => {
        const hdr = tbl.querySelector('tr');
        if (!hdr) return false;
        const hdrText = Array.from(hdr.querySelectorAll('th,td'))
          .map((n) => (n.textContent || '').toLowerCase().trim())
          .join(' ');
        return hdrText.includes('note') && hdrText.includes('date');
      }) || tables[0];

      if (!notesTable) return [];

      const rows = Array.from(notesTable.querySelectorAll('tr'));
      if (!rows || rows.length === 0) return [];

      // Skip header rows and only keep rows with at least 3 cells (to avoid the Users table)
      const dataRows = rows.filter((tr) => {
        const thCount = tr.querySelectorAll('th').length;
        const tdCount = tr.querySelectorAll('td').length;
        return thCount === 0 && tdCount >= 3;
      });

      const notes = dataRows.map((tr) => {
        const cells = Array.from(tr.querySelectorAll('td')).map((td) => (td.textContent || '').trim());
        const firstname = cells[0] || '';
        const lastname = cells[1] || '';
        const dateText = cells[cells.length - 1] || '';
        const noteText = cells.slice(2, cells.length - 1).join(' ').trim();
        return { firstname, lastname, note: noteText, date: dateText };
      });

      console.log('getAllNotes - parsed', notes.length, 'notes');
      return notes;
    } catch (error) {
      console.error('Error fetching all notes:', error);
      throw error;
    }
  },

  /**
   * Fetch notes created by a specific user
   * @param {number} userId - The ID of the user
   * @returns {Promise<Array>} Array of notes by the specified user
   */
  async getUserNotes(userId) {
    try {
      const response = await fetch(`${API_BASE_URL}/mynotes.php?id=${userId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const text = await response.text();
      console.log('getUserNotes raw response:', text);
      
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.warn('getUserNotes: non-JSON response');
        return [];
      }

      // Helper to map tuple/objects to a normalized object our UI expects
      const mapEntry = (entry) => {
        if (Array.isArray(entry)) {
          const [note, date, firstname = '', lastname = ''] = entry;
          return { note, date, firstname, lastname };
        }
        if (entry && typeof entry === 'object') {
          return {
            firstname: entry.firstname || entry.first || entry.fname || '',
            lastname: entry.lastname || entry.last || entry.lname || '',
            note: entry.note || entry.note_text || entry.text || '',
            date: entry.date || entry.created_at || entry.time || ''
          };
        }
        return { note: String(entry ?? ''), date: '' };
      };

      // Accept several shapes: array, {notes:[...]}, {data:[...]}, {result:[...]}, or keyed objects
      if (Array.isArray(data)) return data.map(mapEntry);
      if (data && data.notes) {
        const arr = Array.isArray(data.notes) ? data.notes : Object.values(data.notes);
        return Array.isArray(arr) ? arr.map(mapEntry) : [];
      }
      if (data && data.data) {
        const arr = Array.isArray(data.data) ? data.data : Object.values(data.data);
        return Array.isArray(arr) ? arr.map(mapEntry) : [];
      }
      if (data && data.result) {
        const arr = Array.isArray(data.result) ? data.result : Object.values(data.result);
        return Array.isArray(arr) ? arr.map(mapEntry) : [];
      }
      if (data && typeof data === 'object') return [mapEntry(data)];
      return [];
    } catch (error) {
      console.error('Error fetching user notes:', error);
      throw error;
    }
  },

  /**
   * Create a new note
   * @param {number} userId - The ID of the user creating the note
   * @param {string} noteText - The content of the note
   * @returns {Promise<Object>} Response from the server
   */
  async createNote(userId, noteText) {
    try {
      const formData = new FormData();
      formData.append('id', userId);
      formData.append('note', noteText);

      const response = await fetch(`${API_BASE_URL}/newnote.php`, {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const text = await response.text();
      console.log('Create note response:', text);
      
      // If response is empty, just return success
      if (!text || text.trim() === '') {
        return { success: true };
      }
      
      try {
        const data = JSON.parse(text);
        return data;
      } catch (e) {
        return { success: true, message: text };
      }
    } catch (error) {
      console.error('Error creating note:', error);
      throw error;
    }
  },

  /**
   * Register a new user
   * @param {string} firstName - First name of the user
   * @param {string} lastName - Last name of the user
   * @returns {Promise<Object>} User details from the server
   */
  async createUser(firstName, lastName) {
    try {
      const formData = new FormData();
      formData.append('firstname', firstName);
      formData.append('lastname', lastName);

      const response = await fetch(`${API_BASE_URL}/newuser.php`, {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const text = await response.text();
      console.log('Create user response:', text);
      const data = JSON.parse(text);
      return data;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }
};
