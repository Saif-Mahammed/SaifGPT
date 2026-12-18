import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate, createAssistant } from '../src/lib/assistant.js';
test('arithmetic respects precedence, parentheses and right-associative powers',()=>{assert.equal(calculate('2+3*4'),14);assert.equal(calculate('(2+3)*4'),20);assert.equal(calculate('2^3^2'),512);assert.equal(calculate('-2^2'),-4);assert.equal(calculate('2^-2'),.25);assert.equal(calculate('.1 + .2'),.3);});
test('invalid arithmetic cannot execute JavaScript or produce infinity',()=>{for(const text of ['1/0','alert(1)','1 +','(1+2','2 3','9^999999','1;process.exit()'])assert.throws(()=>calculate(text));});
test('facts and riddles do not crash or immediately repeat',()=>{const respond=createAssistant(()=>0);assert.notEqual(respond('fact'),respond('fun fact'));assert.match(respond('riddle'),/piano/);assert.match(respond('joke'),/atoms/);});
test('unsupported questions do not claim fabricated AI capabilities',()=>{const respond=createAssistant();assert.match(respond('what is quantum gravity'),/outside/);assert.match(respond('what are you'),/rule-based/);assert.match(respond('calculate 4/0'),/zero/);assert.match(respond('what is 3 + 4 * 2'),/= 11/);});
