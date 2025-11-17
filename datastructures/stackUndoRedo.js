class UndoRedo {
    constructor() {
        this.undoStack = [];
        this.redoStack = [];
    }

    do(action) {
        this.undoStack.push(action);
        this.redoStack = [];
    }

    undo() {
        const action = this.undoStack.pop();
        if (this.undoStack.length === 0) return null;
        this.redoStack.push(action);
        return action;
    }

    redo() {
        if (this.redoStack.length === 0) return null;
        const action = this.redoStack.pop();
        this.undoStack.push(action);
        return action;
    }

    getState() {
        return {
            undo: this.undoStack,
            redo: this.redoStack,
        };
    }
}

module.exports = new UndoRedo();
