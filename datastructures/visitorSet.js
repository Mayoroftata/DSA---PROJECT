class VisitorSet {
    constructor() {
        this.set = new Set();
    }

    add(id) {
        this.set.add(id);
    }

    count() {
        return this.set.size;
    }

    list() {
        return [...this.set];
    }
}

module.exports = new VisitorSet();
