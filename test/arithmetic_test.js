/*
Install mocha using : npm i mocha

put the file containing test case in the test folder'use extension filename.test.js

To execute - Option 1
command to run the test from the file: npx mocha test/arithmetic_test.js

To execute - Option 2

Add the following script in package.json file
"scripts": {
    "test": "mocha"
  },

Then run the test using the command: npm test

*/


const assert = require('assert');
const ArithmeticOps = require('../public/ArithmeticOps');
const { describe } = require('mocha');

describe('Validating Arithmetic class', () => {
    // mention all of the test cases to run

    it("square of (3) should return 9", () => {
        assert.equal(ArithmeticOps.square(3), 9);
    })

    it("square of (12) should return 144", () => {
        assert.equal(ArithmeticOps.square(12), 144);
    })

    it("square of (4) should NOT return 8", () => {
        assert.notEqual(ArithmeticOps.square(4), 8);
    })

    it("percentage(20, 100) should return 20", () => {
        assert.equal(ArithmeticOps.percentage(20, 100), 20);
    })

    it("percentage(20, 50) should NOT return 15", () => {
        assert.notEqual(ArithmeticOps.percentage(20, 50), 15);
    })
})

