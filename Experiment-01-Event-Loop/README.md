# Experiment 1: Node.js Event-Driven Programming and Event Loop

**Course Outcome:** CO1 | **Knowledge Level:** K2

## Aim
Create a custom `EventEmitter` that triggers `"greet"` and `"exit"`, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Files
- `package.json` — Project metadata and start script.
- `event-demo.js` — Demonstrates custom events, simulated DOM click listeners, and event loop execution order.

## Steps to Run
```bash
cd Experiment-01-Event-Loop
node event-demo.js
```
Run the command multiple times to compare the ordering of `setTimeout(..., 0)` and `setImmediate(...)`.

## Output
Screenshot saved at [`../output/Experiment-01.png`](../output/Experiment-01.png).

## Result
- Custom `greet` and `exit` events and both DOM-like `click` listeners executed synchronously when emitted.
- Synchronous logs (`1. Synchronous start`, `5. Synchronous end`) always run before queued callbacks.
- `process.nextTick()` always executes before the event loop moves to timers/check callbacks.
- The relative order of `setTimeout(fn, 0)` and `setImmediate(fn)` when scheduled from the main module is non-deterministic and can vary between runs.
