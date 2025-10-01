class OldApi {
    getEvents() {
        return [
            { type: 'concert', title: 'Rock Fest', date: '2025-10-15', price: 100 },
            { type: 'theater', title: 'Hamlet', date: '2025-11-01', price: 50 }
        ];
    }
}

export class ApiAdapter {
    constructor(oldApi) {
        this.oldApi = oldApi;
    }

    fetchEvents() {
        const data = this.oldApi.getEvents();
        return data.map(e => ({
            type: e.type,
            title: e.title,
            date: e.date,
            price: e.price
        }));
    }
}
