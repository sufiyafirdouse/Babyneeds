/* ============================================
   BabyNeeds — LocalStorage Manager
   ============================================ */

const BabyStorage = {
    // Default baby profile
    defaults: {
        babyProfile: {
            name: 'Aarav',
            dob: '2026-02-22',
            gender: 'Male',
            weight: '7.2',
            height: '67',
            headCircumference: '43',
            bloodGroup: 'B+',
            parentName: 'Priya',
            parentPhone: '9876543210',
            parentEmail: 'priya@email.com',
            photo: ''
        },
        feedings: [
            { id: 'f1', date: '2026-08-22', time: '08:00', type: 'Breastfeeding', quantity: '120', duration: '15', status: 'completed' },
            { id: 'f2', date: '2026-08-22', time: '12:00', type: 'Bottle', quantity: '150', duration: '20', status: 'completed' },
            { id: 'f3', date: '2026-08-22', time: '16:00', type: 'Solid Food', quantity: '80', duration: '25', status: 'pending' },
            { id: 'f4', date: '2026-08-21', time: '07:30', type: 'Breastfeeding', quantity: '110', duration: '15', status: 'completed' },
            { id: 'f5', date: '2026-08-21', time: '11:00', type: 'Bottle', quantity: '140', duration: '18', status: 'completed' },
            { id: 'f6', date: '2026-08-21', time: '15:00', type: 'Solid Food', quantity: '90', duration: '22', status: 'completed' },
            { id: 'f7', date: '2026-08-21', time: '19:00', type: 'Breastfeeding', quantity: '130', duration: '16', status: 'completed' }
        ],
        diapers: [
            { id: 'd1', date: '2026-08-22', time: '07:30', type: 'Wet', notes: '', status: 'logged' },
            { id: 'd2', date: '2026-08-22', time: '10:00', type: 'Dirty', notes: 'Normal', status: 'logged' },
            { id: 'd3', date: '2026-08-22', time: '13:00', type: 'Mixed', notes: '', status: 'logged' },
            { id: 'd4', date: '2026-08-21', time: '06:00', type: 'Wet', notes: '', status: 'logged' },
            { id: 'd5', date: '2026-08-21', time: '09:30', type: 'Dirty', notes: '', status: 'logged' },
            { id: 'd6', date: '2026-08-21', time: '14:00', type: 'Wet', notes: '', status: 'logged' },
            { id: 'd7', date: '2026-08-21', time: '18:00', type: 'Mixed', notes: '', status: 'logged' }
        ],
        sleepRecords: [
            { id: 's1', date: '2026-08-22', startTime: '21:00', endTime: '06:30', type: 'Night', duration: 570 },
            { id: 's2', date: '2026-08-22', startTime: '09:30', endTime: '11:00', type: 'Nap', duration: 90 },
            { id: 's3', date: '2026-08-21', startTime: '20:30', endTime: '06:00', type: 'Night', duration: 570 },
            { id: 's4', date: '2026-08-21', startTime: '10:00', endTime: '11:30', type: 'Nap', duration: 90 },
            { id: 's5', date: '2026-08-21', startTime: '14:00', endTime: '15:00', type: 'Nap', duration: 60 },
            { id: 's6', date: '2026-08-20', startTime: '21:00', endTime: '06:00', type: 'Night', duration: 540 },
            { id: 's7', date: '2026-08-20', startTime: '09:00', endTime: '10:30', type: 'Nap', duration: 90 },
            { id: 's8', date: '2026-08-19', startTime: '20:00', endTime: '05:30', type: 'Night', duration: 570 },
            { id: 's9', date: '2026-08-19', startTime: '12:00', endTime: '13:30', type: 'Nap', duration: 90 },
            { id: 's10', date: '2026-08-18', startTime: '21:30', endTime: '06:30', type: 'Night', duration: 540 },
            { id: 's11', date: '2026-08-18', startTime: '10:00', endTime: '11:00', type: 'Nap', duration: 60 },
            { id: 's12', date: '2026-08-17', startTime: '20:00', endTime: '06:00', type: 'Night', duration: 600 },
            { id: 's13', date: '2026-08-17', startTime: '13:00', endTime: '14:30', type: 'Nap', duration: 90 },
            { id: 's14', date: '2026-08-16', startTime: '21:00', endTime: '06:00', type: 'Night', duration: 540 },
            { id: 's15', date: '2026-08-16', startTime: '10:00', endTime: '11:30', type: 'Nap', duration: 90 }
        ],
        growthRecords: [
            { id: 'g1', date: '2026-08-22', weight: '7.2', height: '67', headCircumference: '43' },
            { id: 'g2', date: '2026-07-22', weight: '6.9', height: '65', headCircumference: '42.5' },
            { id: 'g3', date: '2026-06-22', weight: '6.5', height: '63', headCircumference: '42' },
            { id: 'g4', date: '2026-05-22', weight: '6.0', height: '61', headCircumference: '41' },
            { id: 'g5', date: '2026-04-22', weight: '5.4', height: '58', headCircumference: '40' },
            { id: 'g6', date: '2026-03-22', weight: '4.8', height: '55', headCircumference: '39' }
        ],
        vaccinations: [
            { id: 'v1', name: 'BCG', dueDate: '2026-02-22', status: 'completed', notes: 'Given at birth' },
            { id: 'v2', name: 'Hepatitis B — Birth Dose', dueDate: '2026-02-22', status: 'completed', notes: '' },
            { id: 'v3', name: 'OPV 0', dueDate: '2026-02-22', status: 'completed', notes: '' },
            { id: 'v4', name: 'DPT 1st Dose', dueDate: '2026-04-22', status: 'completed', notes: '' },
            { id: 'v5', name: 'IPV 1st Dose', dueDate: '2026-04-22', status: 'completed', notes: '' },
            { id: 'v6', name: 'Hepatitis B 2nd Dose', dueDate: '2026-04-22', status: 'completed', notes: '' },
            { id: 'v7', name: 'Rotavirus 1st Dose', dueDate: '2026-04-22', status: 'completed', notes: '' },
            { id: 'v8', name: 'PCV 1st Dose', dueDate: '2026-04-22', status: 'completed', notes: '' },
            { id: 'v9', name: 'DPT 2nd Dose', dueDate: '2026-06-22', status: 'completed', notes: '' },
            { id: 'v10', name: 'IPV 2nd Dose', dueDate: '2026-06-22', status: 'completed', notes: '' },
            { id: 'v11', name: 'Rotavirus 2nd Dose', dueDate: '2026-06-22', status: 'completed', notes: '' },
            { id: 'v12', name: 'DPT 3rd Dose', dueDate: '2026-08-22', status: 'due-soon', notes: '' },
            { id: 'v13', name: 'IPV 3rd Dose', dueDate: '2026-08-22', status: 'due-soon', notes: '' },
            { id: 'v14', name: 'Hepatitis B 3rd Dose', dueDate: '2026-08-22', status: 'due-soon', notes: '' },
            { id: 'v15', name: 'Measles 1st Dose', dueDate: '2026-11-22', status: 'upcoming', notes: '' },
            { id: 'v16', name: 'Vitamin A 1st Dose', dueDate: '2026-11-22', status: 'upcoming', notes: '' }
        ],
        milestones: [
            { id: 'm1', title: 'First Smile', description: 'Baby smiled for the first time!', icon: '😊', date: '2026-04-01', completed: true, photo: '' },
            { id: 'm2', title: 'Rolled Over', description: 'Rolled from tummy to back', icon: '🔄', date: '2026-05-15', completed: true, photo: '' },
            { id: 'm3', title: 'Sat Without Support', description: 'Sat independently for the first time', icon: '🪑', date: '2026-07-10', completed: true, photo: '' },
            { id: 'm4', title: 'First Laugh', description: 'Laughed out loud for the first time', icon: '😄', date: '2026-04-20', completed: true, photo: '' },
            { id: 'm5', title: 'Crawling', description: 'Started crawling on hands and knees', icon: '🐛', date: '', completed: false, photo: '' },
            { id: 'm6', title: 'First Steps', description: 'Took the first independent steps', icon: '👣', date: '', completed: false, photo: '' },
            { id: 'm7', title: 'First Word', description: 'Said the first recognizable word', icon: '🗣️', date: '', completed: false, photo: '' },
            { id: 'm8', title: 'Clapping Hands', description: 'Started clapping hands together', icon: '👏', date: '', completed: false, photo: '' },
            { id: 'm9', title: 'Waving Bye-Bye', description: 'Waved goodbye for the first time', icon: '👋', date: '', completed: false, photo: '' },
            { id: 'm10', title: 'Holding Objects', description: 'Grasped and held objects independently', icon: '🧸', date: '2026-05-01', completed: true, photo: '' }
        ],
        reminders: [
            { id: 'r1', title: 'Morning Feeding', type: 'feeding', time: '08:00', date: '2026-08-22', repeat: 'Daily', active: true },
            { id: 'r2', title: 'Medicine — Vitamin D', type: 'medicine', time: '09:00', date: '2026-08-22', repeat: 'Daily', active: true },
            { id: 'r3', title: 'DPT 3rd Dose', type: 'vaccination', time: '10:00', date: '2026-08-25', repeat: 'Once', active: true },
            { id: 'r4', title: 'Pediatrician Checkup', type: 'doctor', time: '11:00', date: '2026-08-28', repeat: 'Once', active: true },
            { id: 'r5', title: 'Nap Time', type: 'sleep', time: '13:00', date: '2026-08-22', repeat: 'Daily', active: true },
            { id: 'r6', title: 'Bath Time', type: 'bath', time: '18:00', date: '2026-08-22', repeat: 'Daily', active: false }
        ],
        notifications: [
            { id: 'n1', message: 'Feeding reminder in 30 minutes', icon: '🍼', time: '2026-08-22T09:30', read: false },
            { id: 'n2', message: 'Vaccination due tomorrow', icon: '💉', time: '2026-08-22T08:00', read: false },
            { id: 'n3', message: 'Doctor appointment on Friday', icon: '👨‍⚕️', time: '2026-08-22T07:00', read: false },
            { id: 'n4', message: "Baby's sleep goal completed!", icon: '🌙', time: '2026-08-21T21:00', read: true },
            { id: 'n5', message: 'New milestone recorded', icon: '⭐', time: '2026-08-21T15:00', read: true }
        ],
        schedule: [
            { id: 'sc1', time: '08:00', title: 'Feeding', icon: 'fas fa-bottle-water', completed: false },
            { id: 'sc2', time: '10:00', title: 'Diaper Change', icon: 'fas fa-toilet-paper', completed: false },
            { id: 'sc3', time: '12:00', title: 'Nap Time', icon: 'fas fa-moon', completed: false },
            { id: 'sc4', time: '14:00', title: 'Solid Food', icon: 'fas fa-utensils', completed: false },
            { id: 'sc5', time: '16:00', title: 'Feeding', icon: 'fas fa-bottle-water', completed: false },
            { id: 'sc6', time: '19:00', title: 'Bath Time', icon: 'fas fa-bath', completed: false },
            { id: 'sc7', time: '21:00', title: 'Sleep', icon: 'fas fa-bed', completed: false }
        ],
        cart: []
    },

    // Initialize storage with defaults if empty
    init() {
        Object.keys(this.defaults).forEach(key => {
            if (!localStorage.getItem(`babyneeds_${key}`)) {
                localStorage.setItem(`babyneeds_${key}`, JSON.stringify(this.defaults[key]));
            }
        });
    },

    // Get data by key
    get(key) {
        const data = localStorage.getItem(`babyneeds_${key}`);
        if (data) return JSON.parse(data);
        if (this.defaults[key] !== undefined) {
            localStorage.setItem(`babyneeds_${key}`, JSON.stringify(this.defaults[key]));
            return this.defaults[key];
        }
        return null;
    },

    // Set data by key
    set(key, value) {
        localStorage.setItem(`babyneeds_${key}`, JSON.stringify(value));
    },

    // Get all items from an array key
    getAll(key) {
        return this.get(key) || [];
    },

    // Add item to an array key
    add(key, item) {
        const items = this.getAll(key);
        if (!item.id) item.id = this.generateId();
        items.unshift(item);
        this.set(key, items);
        return item;
    },

    // Update an item in an array key by id
    update(key, id, updates) {
        const items = this.getAll(key);
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...updates };
            this.set(key, items);
            return items[index];
        }
        return null;
    },

    // Delete an item from an array key by id
    delete(key, id) {
        const items = this.getAll(key);
        const filtered = items.filter(item => item.id !== id);
        this.set(key, filtered);
        return filtered;
    },

    // Generate unique ID
    generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    // Get today's date string
    today() {
        return new Date().toISOString().split('T')[0];
    },

    // Get items for today
    getToday(key) {
        const today = this.today();
        return this.getAll(key).filter(item => item.date === today);
    },

    // Calculate baby age
    getBabyAge() {
        const profile = this.get('babyProfile');
        if (!profile || !profile.dob) return 'Unknown';
        const dob = new Date(profile.dob);
        const now = new Date();
        let months = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
        const days = now.getDate() - dob.getDate();
        if (days < 0) months--;
        if (months < 1) return `${Math.max(0, Math.floor((now - dob) / (1000 * 60 * 60 * 24)))} days`;
        if (months < 24) return `${months} month${months !== 1 ? 's' : ''}`;
        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;
        return `${years} year${years !== 1 ? 's' : ''}${remainingMonths > 0 ? ` ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}` : ''}`;
    },

    // Format time string
    formatTime(timeStr) {
        if (!timeStr) return '';
        const [hours, minutes] = timeStr.split(':');
        const h = parseInt(hours);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12;
        return `${h12}:${minutes} ${ampm}`;
    },

    // Format date string
    formatDate(dateStr) {
        if (!dateStr) return '';
        const date = new Date(dateStr + 'T00:00:00');
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    },

    // Reset all data
    reset() {
        Object.keys(this.defaults).forEach(key => {
            localStorage.removeItem(`babyneeds_${key}`);
        });
        this.init();
    }
};

// Initialize on load
BabyStorage.init();
