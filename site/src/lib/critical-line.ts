// Euler–Maclaurin expansion for ζ(1/2 + it), restricted to the plotted interval.
const n = 48;
const logs = Array.from({length:n + 1}, (_, k) => Math.log(k));
const corrections = [1/12, -1/720, 1/30240, -1/1209600, 1/47900160];

export function criticalLine(t: number) {
  let re = 0, im = 0;
  for (let k = 1; k < n; k++) {
    re += Math.cos(t * logs[k]) / Math.sqrt(k);
    im -= Math.sin(t * logs[k]) / Math.sqrt(k);
  }
  const x = Math.cos(t * logs[n]) / Math.sqrt(n);
  const y = -Math.sin(t * logs[n]) / Math.sqrt(n);
  // Integral and half endpoint, then odd rising factorials of s divided by n^j.
  const q = n / (.25 + t*t);
  re += (.5 - .5*q)*x + t*q*y;
  im += (.5 - .5*q)*y - t*q*x;
  let a = x, b = y;
  for (let j = 0; j < 2*corrections.length-1; j++) {
    [a,b] = [((.5+j)*a-t*b)/n, ((.5+j)*b+t*a)/n];
    if (j%2 === 0) {
      re += corrections[j/2]*a;
      im += corrections[j/2]*b;
    }
  }
  return {re, im};
}

export const zeros = [14.1347251417,21.0220396388,25.0108575801,30.4248761259,32.9350615877,37.5861781588];
export const end = 40;
