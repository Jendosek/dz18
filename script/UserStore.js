export class User {
    constructor(name) {
        this.name = name;
    }

    update(event) {
        console.log(`[NOTIFY] ${this.name}, ${event.message}`);
    }
}

export class UserStore {
    constructor() {
        this.users = [];
    }

    addUser(user) {
        this.users.push(user);
    }

    getUsers() {
        return this.users;
    }
}
