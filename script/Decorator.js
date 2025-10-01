export class LoggerDecorator {
    constructor(component) {
        this.component = component;
    }

    buyTicket(event) {
        console.log(`[LOG] Купівля квитка на: ${event.title}, ${event.date}, ціна: ${event.price}`);
        return this.component.buyTicket(event);
    }
}
