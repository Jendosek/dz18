export class TicketProxy {
    constructor(api) {
        this.api = api;
        this.cache = null;
    }

    getEvents() {
        if (!this.cache) {
            console.log('[Proxy] Завантаження подій з API...');
            this.cache = this.api.fetchEvents();
        } else {
            console.log('[Proxy] Використання кешу');
        }
        return this.cache;
    }
}
