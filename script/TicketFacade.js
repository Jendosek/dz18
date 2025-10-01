export class TicketFacade {
    constructor(eventStore, notifier) {
        this.eventStore = eventStore;
        this.notifier = notifier;
    }

    showEvents() {
        return this.eventStore.getEvents();
    }

    buyTicket(event, user) {
        this.notifier.notify({ message: `${user.name} купив квиток на ${event.title}` });
        return `${user.name} успішно купив квиток на "${event.title}"`;
    }
}
