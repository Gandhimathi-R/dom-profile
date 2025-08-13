// Named exports
export function add(a, b) {
  return Number(a) + Number(b);
}
export function multiply(a, b) {
  return Number(a) * Number(b);
}

// Default export
export default function greet(name = "there") {
  console.log(`Hello, ${name}!`);
}
