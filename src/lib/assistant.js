const choices = {
  joke: ["Why don't scientists trust atoms? Because they make up everything!", "What's a computer's favorite snack? Microchips!", "Why do Java developers wear glasses? Because they don't C#!"],
  fact: ["Octopuses have three hearts.", "Venus takes longer to rotate once than to orbit the Sun.", "Antarctica is the world's largest desert."],
  riddle: ["What has keys but can't open locks? A piano.", "What gets wetter as it dries? A towel.", "What has hands but can't clap? A clock."],
};

// Recursive descent, never eval: parentheses, signed decimals, precedence and powers.
export function calculate(expression) {
  if (typeof expression !== 'string' || expression.length > 160) throw new Error('Keep calculations under 160 characters.');
  const tokens = expression.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+\-*/^]|\S/g) || [];
  if (!tokens.length || tokens.length > 100) throw new Error('Enter a short arithmetic expression.');
  let position=0;
  const finite=value=>{if(!Number.isFinite(value))throw new Error('That calculation has no finite result.');return value;};
  function primary(){const token=tokens[position++];if(token==='('){const result=add();if(tokens[position++]!==')')throw new Error('Check the parentheses.');return result;}if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token||''))throw new Error('Use numbers and +, −, *, /, ^, or parentheses.');return finite(Number(token));}
  function power(){const base=primary();if(tokens[position]==='^'){position++;const exponent=unary();if(Math.abs(exponent)>1000)throw new Error('Use a smaller exponent.');return finite(base**exponent);}return base;}
  function unary(){if(tokens[position]==='+'){position++;return unary();}if(tokens[position]==='-'){position++;return -unary();}return power();}
  function multiply(){let result=unary();while(['*','/'].includes(tokens[position])){const operator=tokens[position++],right=unary();if(operator==='/'&&right===0)throw new Error('Division by zero is undefined.');result=finite(operator==='*'?result*right:result/right);}return result;}
  function add(){let result=multiply();while(['+','-'].includes(tokens[position])){const operator=tokens[position++],right=multiply();result=finite(operator==='+'?result+right:result-right);}return result;}
  const result=add();if(position!==tokens.length)throw new Error('Check the expression for missing operators.');return Number(result.toPrecision(12));
}

export function createAssistant(random=Math.random){
  const last={};
  return function respond(raw){
    const input=String(raw||'').trim();if(!input)return 'Try a calculation, a joke, or a riddle.';
    if(input.length>2000)return 'Please keep your message under 2,000 characters.';
    const normalized=input.toLowerCase();
    const expression=normalized.replace(/^(?:calculate|solve|what is|what's)\s*/,'').replace(/[?=]\s*$/,'').trim();
    if(/^[\d\s.+*/^()-]+$/.test(expression)&&/\d/.test(expression)){
      try{return `${expression} = ${calculate(expression)}`;}catch(error){return error.message;}
    }
    if(/^\s*(calculate|solve)\b/.test(normalized))return 'I can calculate arithmetic with numbers, parentheses, +, −, *, /, and ^. Try (12 + 8) / 4.';
    const type=/\briddles?\b/.test(normalized)?'riddle':/\bjokes?\b/.test(normalized)?'joke':/\bfacts?\b/.test(normalized)?'fact':null;
    if(type){const pool=choices[type];let index=Math.min(pool.length-1,Math.max(0,Math.floor(random()*pool.length)));if(last[type]===index)index=(index+1)%pool.length;last[type]=index;return pool[index];}
    if(/\b(saif|creator|built you|made you)\b/.test(normalized))return 'Saif Mahammed built me as an experiment in conversational interfaces and local response logic. Find his work at saifm.pro.';
    if(/^(hello|hi|hey|good morning|good evening)[!.\s]*$/.test(normalized))return 'Hello! I can work through arithmetic, tell a joke, share a fact, or give you a riddle. What shall we try?';
    if(/\b(help|can you do|what are you|how.*work|capabilities)\b/.test(normalized))return 'I’m a small, rule-based local assistant—not a general-purpose language model. Try “calculate 2^3 + 4”, “tell me a joke”, “share a fact”, or “give me a riddle”. No message is sent to a server.';
    if(/\b(thanks|thank you)\b/.test(normalized))return 'You’re welcome. Ready for another question?';
    return 'That’s outside what I can answer locally. I can help with arithmetic, jokes, facts, and riddles. Try one of the suggestions below.';
  };
}
