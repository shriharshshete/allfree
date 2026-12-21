/*
MIT License
Copyright (c) 2026 Freebright
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
function challenge(subject){
 const n=()=>Math.floor(Math.random()*16)+3,a=n(),b=n(),c=n()
 const bank={
 Mathematics:[
 ['Solve for x. '+a+'x + '+c+' = '+(a*b+c),b,'Subtract '+c+' from both sides, then divide by '+a+'.'],
 ['What is '+a*5+'% of '+b*20+'?',a*b,'Divide the percentage by 100 before multiplying.'],
 ['Find the area of a triangle with base '+a*2+' and height '+b+'.',a*b,'Multiply base by height and divide by two.'],
 ['A bag has '+a+' red and '+b+' blue marbles. How many ways can you choose one of each?',a*b,'Each red marble can be paired with any blue marble.']],
 Coding:[
 ['Python · What does this print?\nprint(sum(range('+a+')))',a*(a-1)/2,'The range starts at 0 and excludes '+a+'.'],
 ['Python · What does this print?\nx = ['+[a,b,c].join(', ')+']\nprint(x[-2])',b,'Negative indices count back from the end.'],
 ['JavaScript · What is logged?\nlet x = '+a+';\nfor (let i=0; i<3; i++) x += '+b+';\nconsole.log(x);',a+3*b,'Each of the three iterations adds '+b+'.'],
 ['Python · What does this print?\nprint('+(a*b+1)+' % '+a+')',1,'The % operator gives the remainder.']],
 Puzzles:[
 ['A clock chimes '+a+' times in '+(a-1)*2+' seconds at a steady pace. How many seconds for '+b+' chimes?',2*(b-1),'There is one fewer gap than chimes. Each gap takes two seconds.'],
 ['At a meeting of '+a+' people, everyone shakes hands once with everyone else. How many handshakes?',a*(a-1)/2,'Count each pair only once.'],
 ['A pen and notebook cost ₹'+(a*2+b)+'. The notebook costs ₹'+b+' more than the pen. What does the pen cost in rupees?',a,'Remove the difference and split the balance evenly.'],
 ['There are '+(a+b)+' bicycles and tricycles, with '+(a*2+b*3)+' wheels altogether. How many tricycles?',b,'Each wheel above two per vehicle identifies one tricycle.']],
 Riddles:[
 ['I can hold an entire city in one fold, but I have no room for a single resident. What am I?','map|paper map','A folded map can represent a city.'],
 ['I get shorter every time I make a point. What am I?','pencil','A sharpener removes part of a pencil.'],
 ['I copy your pose without learning it. Turn out the only light and I disappear. What am I?','shadow|reflection','Both need light to appear.'],
 ['My face has numbers and my hands go round, but I never clap. What am I?','clock|watch','The hands mark the time.'],
 ['I carry a message across oceans while staying in the corner of an envelope. What am I?','stamp|postage stamp','A stamp sits in the corner.'],
 ['I get bigger as you remove more earth from me. What am I?','hole|pit','Digging makes the hole larger.'],
 ['My teeth make every strand fall into line. I never bite. What am I?','comb|hairbrush|brush','A comb separates hair into strands.']]
 }
 const list=bank[subject],idx=challenge.last?.[subject]??0
 challenge.last??={};challenge.last[subject]=(idx+1)%list.length
 const [q,ans,why]=list[idx],answers=String(ans).split('|')
 modal('<h2>'+subject+'</h2><pre id="question"></pre><form id="tryIt"><input aria-label="Your answer" placeholder="Your answer" required autocomplete="off"><button>Check</button></form><p role="status" id="feedback"></p><button class="primary" id="nextQ">Next question</button><button id="reveal">Show answer</button><p><a href="practice.js" target="_blank">View MIT-licensed source</a></p>')
 $('question').textContent=q
 $('tryIt').onsubmit=event=>{event.preventDefault();const value=event.target.querySelector('input').value.trim().toLowerCase().replace(/^(a|an|the) /,'').replace(/[.!?]$/,'');$('feedback').textContent=answers.includes(value)?'Correct! '+why:'Try again or reveal the solution.'}
 $('reveal').onclick=()=>$('feedback').textContent=answers.join(' or ')+' — '+why
 $('nextQ').onclick=()=>challenge(subject)
 $('tryIt').querySelector('input').focus()
}
