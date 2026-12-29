const EventEmitter = require("events");

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on("order", (item) => {
    console.log(`Your order for ${item} has been placed.`);
});

myEmitter.on("delivery", (item) => {
    console.log(`Your ${item} has been delivered.`);
});

myEmitter.emit("order", "Burger");
myEmitter.emit("delivery","Burger")