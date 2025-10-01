import { ApiAdapter } from "./ApiAdapter.js";
import { EventFactory } from "./EventFactory.js";
import { SortByPrice, SortByDate, SortByTitle, applySort } from "./SortStrategy.js";
import { TicketProxy } from "./TicketProxy.js";
import { TicketFacade } from "./TicketFacade.js";
import { EventNotifier } from "./EventNotifier.js";
import { User, UserStore } from "./UserStore.js";
import { LoggerDecorator } from "./Decorator.js";

const oldApi = { getEvents: () => [
    { type: 'concert', title: 'Jazz Night', date: '2025-12-10', price: 70 },
    { type: 'theater', title: 'Romeo & Juliet', date: '2025-11-20', price: 90 },
]};
const api = new ApiAdapter(oldApi);

const proxy = new TicketProxy(api);

const notifier = new EventNotifier();

const userStore = new UserStore();
const user1 = new User("Женя");
const user2 = new User("Ваван");
userStore.addUser(user1);
userStore.addUser(user2);

notifier.subscribe(user1);
notifier.subscribe(user2);

const ticketFacade = new TicketFacade(proxy, notifier);

const loggedFacade = new LoggerDecorator(ticketFacade);

let events = proxy.getEvents();
console.log("Події:", events);

console.log("Сортування за ціною:", applySort(events, SortByPrice));
console.log("Сортування за датою:", applySort(events, SortByDate));
console.log("Сортування за назвою:", applySort(events, SortByTitle));

const ticketMessage = loggedFacade.buyTicket(events[0], user1);
console.log(ticketMessage);
