import add from '../src/calculator.js';

test("Adding two numbers", () => {
    expect(add(2, 3)).toBe(5);
});