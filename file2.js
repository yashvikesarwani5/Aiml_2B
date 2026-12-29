const EventEmitter = require('events');

const button = new EventEmitter();

button.on('click', (name) => {
    console.log(`Button clicked by ${name}`);
});

button.on('mouseover', () => {
    console.log('Mouse is over the button');
});

button.emit('click', 'Yashvi');
button.emit('mouseover');