/* BabyNeeds — Tracker Utilities */
const TrackerUtils = {
    getEntriesForDate(key, dateStr) {
        return BabyStorage.getAll(key).filter(item => item.date === dateStr);
    },
    getEntriesForDays(key, days) {
        const dates = [];
        for (let i = 0; i < days; i++) {
            const d = new Date(); d.setDate(d.getDate() - i);
            dates.push(d.toISOString().split('T')[0]);
        }
        const entries = BabyStorage.getAll(key);
        return dates.map(date => ({
            date, dayName: new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short' }),
            entries: entries.filter(e => e.date === date)
        }));
    },
    timeSinceLastEntry(key) {
        const entries = BabyStorage.getAll(key);
        if (!entries.length) return 'No data';
        const latest = entries[0];
        const entryTime = new Date(latest.date + 'T' + (latest.time || latest.startTime || '00:00'));
        const diffMins = Math.floor((new Date() - entryTime) / 60000);
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return diffMins + ' min ago';
        const h = Math.floor(diffMins / 60);
        if (h < 24) return h + ' hr' + (h > 1 ? 's' : '') + ' ago';
        return Math.floor(h / 24) + ' day(s) ago';
    },
    todayTotal(key, field) {
        const today = BabyStorage.today();
        return BabyStorage.getAll(key).filter(e => e.date === today).reduce((s, e) => s + (parseFloat(e[field]) || 0), 0);
    },
    todayCount(key) {
        const today = BabyStorage.today();
        return BabyStorage.getAll(key).filter(e => e.date === today).length;
    },
    generateBarChart(data, maxValue, valueFormatter) {
        if (!maxValue) maxValue = Math.max(...data.map(d => d.value), 1);
        return data.map(d => {
            const hp = (d.value / maxValue) * 100;
            const dv = valueFormatter ? valueFormatter(d.value) : d.value;
            return `<div class="bar-item"><span class="bar-value">${dv}</span><div class="bar" style="height:${Math.max(hp, 5)}%"></div><span class="bar-label">${d.label}</span></div>`;
        }).join('');
    },
    formatDuration(minutes) {
        const h = Math.floor(minutes / 60), m = minutes % 60;
        if (h === 0) return m + 'm';
        if (m === 0) return h + 'h';
        return h + 'h ' + m + 'm';
    }
};
