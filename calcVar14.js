
//6 5 4 2 1 0
var secretIndex = 0
var i = 4294967295
for (var j = 43; j > 34; j--) {
    const secretBit = i >>> ((43 - j) & 31);
    secretIndex ^= secretBit >>> 1;
    secretIndex <<= 1;
    secretIndex ^= secretBit;
    console.log('var16', secretBit,'var14', secretIndex)

}
console.log(BigInt('0xffffffff'))