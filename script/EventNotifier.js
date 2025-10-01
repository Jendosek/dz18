export class EventNotifier {
    constructor() {
        this.subscribers = [];
    }

    subscribe(user) {
        this.subscribers.push(user);
    }

    notify(event) {
        this.subscribers.forEach(user => user.update(event));
    }
}
