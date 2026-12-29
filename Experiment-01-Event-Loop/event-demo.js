const { EventEmitter } = require("events");

// 1. Custom EventEmitter for "greet" and "exit" events
const customEmitter = new EventEmitter();

customEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

customEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

customEmitter.emit("greet", "Deepika");
customEmitter.emit("exit", 0);

// 2. DOM-like event handling simulation using EventEmitter
const button = new EventEmitter();

button.on("click", () => {
  console.log("Listener 1: button clicked");
});

button.on("click", () => {
  console.log("Listener 2: update interface");
});

button.emit("click");

// 3. Event Loop visualization: sync vs nextTick vs setTimeout vs setImmediate
console.log("1. Synchronous start");

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

console.log("5. Synchronous end");
