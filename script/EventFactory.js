class Concert {
    constructor(title, date, price) {
        this.type = 'concert';
        this.title = title;
        this.date = date;
        this.price = price;
    }
}

class Theater {
    constructor(title, date, price) {
        this.type = 'theater';
        this.title = title;
        this.date = date;
        this.price = price;
    }
}

export class EventFactory {
    static createEvent(type, title, date, price) {
        switch (type) {
            case 'concert':
                return new Concert(title, date, price);
            case 'theater':
                return new Theater(title, date, price);
            default:
                throw new Error('Invalid event type');
        }
    }
}
