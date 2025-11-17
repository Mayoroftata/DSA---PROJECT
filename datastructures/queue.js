class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(task) {
        this.items.push(task);
    }

    dequeue() {
        if (this.items.length === 0) return null;
        return this.items.shift();
    }

    getQueue() {
        return this.items;
    }
}

module.exports = new Queue();
