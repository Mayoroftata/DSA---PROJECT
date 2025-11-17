class Contacts {
    constructor() {
        this.map = new Map();
    }

    add(name, phone) {
        this.map.set(name, phone);
    }

    get(name) {
        return this.map.get(name);
    }

    update(name, phone) {
        this.map.set(name, phone);
    }

    delete(name) {
        this.map.delete(name);
    }

    all() {
        return [...this.map.entries()];
    }
}

module.exports = new Contacts();
