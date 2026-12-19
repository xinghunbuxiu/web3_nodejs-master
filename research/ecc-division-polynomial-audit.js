'use strict';

// Small-index division-polynomial identities for short Weierstrass curves.
// This validates algebraic formulas; it is not a discrete-log solver.

function mod(value, modulus) {
  const r = value % modulus;
  return r < 0n ? r + modulus : r;
}

function inverse(value, modulus) {
  let [oldR, r] = [mod(value, modulus), modulus];
  let [oldS, s] = [1n, 0n];
  while (r !== 0n) {
    const q = oldR / r;
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  if (oldR !== 1n) throw new Error('value is not invertible');
  return mod(oldS, modulus);
}

function trim(poly) {
  while (poly.length > 1 && poly[poly.length - 1] === 0n) poly.pop();
  return poly;
}

function polyAdd(left, right, p) {
  const out = Array(Math.max(left.length, right.length)).fill(0n);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = mod((left[i] || 0n) + (right[i] || 0n), p);
  }
  return trim(out);
}

function polyNeg(poly, p) {
  return trim(poly.map(value => mod(-value, p)));
}

function polySub(left, right, p) {
  return polyAdd(left, polyNeg(right, p), p);
}

function polyMul(left, right, p) {
  const out = Array(left.length + right.length - 1).fill(0n);
  for (let i = 0; i < left.length; i += 1) {
    for (let j = 0; j < right.length; j += 1) {
      out[i + j] = mod(out[i + j] + left[i] * right[j], p);
    }
  }
  return trim(out);
}

function polyScale(poly, scalar, p) {
  return trim(poly.map(value => mod(value * scalar, p)));
}

function polyDivExact(dividend, divisor, p) {
  let remainder = trim(dividend.slice());
  const quotient = Array(Math.max(1, remainder.length - divisor.length + 1)).fill(0n);
  const inverseLead = inverse(divisor[divisor.length - 1], p);
  while (!(remainder.length === 1 && remainder[0] === 0n) &&
         remainder.length >= divisor.length) {
    const offset = remainder.length - divisor.length;
    const factor = mod(remainder[remainder.length - 1] * inverseLead, p);
    quotient[offset] = factor;
    for (let i = 0; i < divisor.length; i += 1) {
      remainder[offset + i] = mod(remainder[offset + i] - factor * divisor[i], p);
    }
    trim(remainder);
  }
  if (!(remainder.length === 1 && remainder[0] === 0n)) {
    throw new Error('division-polynomial recurrence was not exactly divisible');
  }
  return trim(quotient);
}

// A pair (a,b) represents a(x) + y*b(x), reduced using y^2=f(x).
function pairZero() { return { a: [0n], b: [0n] }; }
function pairOne() { return { a: [1n], b: [0n] }; }

function pairAdd(left, right, p) {
  return {
    a: polyAdd(left.a, right.a, p),
    b: polyAdd(left.b, right.b, p),
  };
}

function pairNeg(value, p) {
  return { a: polyNeg(value.a, p), b: polyNeg(value.b, p) };
}

function pairSub(left, right, p) {
  return pairAdd(left, pairNeg(right, p), p);
}

function pairMul(left, right, curvePolynomial, p) {
  return {
    a: polyAdd(
      polyMul(left.a, right.a, p),
      polyMul(polyMul(left.b, right.b, p), curvePolynomial, p),
      p
    ),
    b: polyAdd(polyMul(left.a, right.b, p), polyMul(left.b, right.a, p), p),
  };
}

function pairPow(value, exponent, curvePolynomial, p) {
  let result = pairOne();
  let base = value;
  let power = exponent;
  while (power > 0) {
    if (power % 2 === 1) result = pairMul(result, base, curvePolynomial, p);
    base = pairMul(base, base, curvePolynomial, p);
    power = Math.floor(power / 2);
  }
  return result;
}

function pairDivideBy2Y(value, curvePolynomial, p) {
  const half = inverse(2n, p);
  return {
    a: polyScale(value.b, half, p),
    b: polyScale(polyDivExact(value.a, curvePolynomial, p), half, p),
  };
}

function divisionPolynomials({ a, b, p }, maxIndex) {
  if (typeof p !== 'bigint' || p <= 3n ||
      typeof a !== 'bigint' || typeof b !== 'bigint' ||
      !Number.isInteger(maxIndex) || maxIndex < 1 || maxIndex > 64) {
    throw new Error('invalid curve or maxIndex (supported range 1..64)');
  }

  const curvePolynomial = [mod(b, p), mod(a, p), 0n, 1n];
  const psi = new Map([
    [0, pairZero()],
    [1, pairOne()],
    [2, { a: [0n], b: [2n] }],
    [3, {
      a: [mod(-a * a, p), mod(12n * b, p), mod(6n * a, p), 0n, 3n],
      b: [0n],
    }],
    [4, {
      a: [0n],
      b: [
        mod(4n * (-8n * b * b - a * a * a), p),
        mod(4n * (-4n * a * b), p),
        mod(4n * (-5n * a * a), p),
        mod(4n * 20n * b, p),
        mod(4n * 5n * a, p),
        0n,
        4n,
      ],
    }],
  ]);

  function get(index) {
    if (psi.has(index)) return psi.get(index);
    let value;
    if (index % 2 === 1) {
      const m = (index - 1) / 2;
      value = pairSub(
        pairMul(get(m + 2), pairPow(get(m), 3, curvePolynomial, p), curvePolynomial, p),
        pairMul(get(m - 1), pairPow(get(m + 1), 3, curvePolynomial, p), curvePolynomial, p),
        p
      );
    } else {
      const m = index / 2;
      const numerator = pairSub(
        pairMul(get(m + 2), pairPow(get(m - 1), 2, curvePolynomial, p), curvePolynomial, p),
        pairMul(get(m - 2), pairPow(get(m + 1), 2, curvePolynomial, p), curvePolynomial, p),
        p
      );
      value = pairMul(
        get(m),
        pairDivideBy2Y(numerator, curvePolynomial, p),
        curvePolynomial,
        p
      );
    }
    psi.set(index, value);
    return value;
  }

  for (let index = 0; index <= maxIndex; index += 1) get(index);
  return { get, curvePolynomial };
}

function evaluatePolynomial(poly, x, p) {
  let result = 0n;
  for (let i = poly.length - 1; i >= 0; i -= 1) {
    result = mod(result * x + poly[i], p);
  }
  return result;
}

function evaluatePair(value, point, p) {
  return mod(
    evaluatePolynomial(value.a, point.x, p) +
    point.y * evaluatePolynomial(value.b, point.x, p),
    p
  );
}

function pointAdd(left, right, curve) {
  const { a, p } = curve;
  if (left === null) return right;
  if (right === null) return left;
  if (left.x === right.x && mod(left.y + right.y, p) === 0n) return null;
  const slope = left.x === right.x
    ? mod((3n * left.x * left.x + a) * inverse(2n * left.y, p), p)
    : mod((right.y - left.y) * inverse(right.x - left.x, p), p);
  const x = mod(slope * slope - left.x - right.x, p);
  return { x, y: mod(slope * (left.x - x) - left.y, p) };
}

function pointMultiply(scalar, point, curve) {
  let result = null;
  let addend = point;
  let k = scalar;
  while (k > 0n) {
    if (k & 1n) result = pointAdd(result, addend, curve);
    addend = pointAdd(addend, addend, curve);
    k >>= 1n;
  }
  return result;
}

function xCoordinateMultiple(point, scalar, curve) {
  if (!Number.isInteger(scalar) || scalar < 1 || scalar > 64) {
    throw new Error('scalar must be in 1..64 for this audit');
  }
  const { get, curvePolynomial } = divisionPolynomials(curve, scalar + 1);
  const psi = evaluatePair(get(scalar), point, curve.p);
  if (psi === 0n) return null;
  const xPair = { a: [0n, 1n], b: [0n] };
  const phi = pairSub(
    pairMul(
      xPair,
      pairMul(get(scalar), get(scalar), curvePolynomial, curve.p),
      curvePolynomial,
      curve.p
    ),
    pairMul(get(scalar + 1), get(scalar - 1), curvePolynomial, curve.p),
    curve.p
  );
  const numerator = evaluatePair(phi, point, curve.p);
  return mod(numerator * inverse(mod(psi * psi, curve.p), curve.p), curve.p);
}

module.exports = {
  divisionPolynomials,
  evaluatePair,
  pointAdd,
  pointMultiply,
  xCoordinateMultiple,
  mod,
};
