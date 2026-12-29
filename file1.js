const EventEmitter = require('events');
const { clearScreenDown } = require('readline');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

myEmitter.on('exit', () => {
    console.log('Exit event triggered.');
});
clearScreenDown
myEmitter.emit('greet', 'Yashvi');
myEmitter.emit('exit');