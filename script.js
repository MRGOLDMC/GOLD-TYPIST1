class GT {
    constructor() {
        this.ts = {
            basic: [
                "the quick brown fox jumps over the lazy dog",
                "pack my box with five dozen liquor jugs",
                "how razorback jumping frogs can level six piqued gymnasts",
                "cozy sphinx waves quart jug of bad milk",
                "the five boxing wizards jump quickly",
                "jinxed wizards pluck ivy from the big quilt",
                "crazy fredrick bought many very exquisite opal jewels",
                "we promptly judged antique ivory buckles for the next prize"
            ],
            punctuation: [
                "Hello, world! How are you doing today?",
                "It's a beautiful day, isn't it? Let's go outside!",
                "She said, 'I can't believe it!' with excitement.",
                "The cat's toy was under the couch; we found it later.",
                "Wait... what? That doesn't make sense at all!",
                "I love programming: it's creative, logical, and fun.",
                "Where did you go? I've been looking everywhere!",
                "The book costs $15.99, but it's worth every penny."
            ],
            numbers: [
                "the quick brown fox jumps over the lazy dog 123",
                "there are 365 days in a year and 24 hours in a day",
                "my phone number is 555-0123 and my zip code is 90210",
                "the temperature today is 72 degrees and humidity is 45 percent",
                "i was born on march 15 1990 at exactly 3 42 pm",
                "the recipe calls for 2 cups flour 3 eggs and 1 teaspoon salt",
                "flight 1847 departs at 9 30 am from gate b12",
                "the meeting is scheduled for room 204 on floor 15"
            ],
            both: [
                "Hello! Today is March 15th, 2024. The temperature is 72F.",
                "She said, 'I'll be there at 3:30 PM!' with a smile.",
                "The price is $29.99 (including 8.5% tax) for item #1847.",
                "Flight AA-123 departs at 9:45 AM from gate C-7.",
                "My email is user@example.com; my phone is (555) 123-4567.",
                "The meeting starts at 2:00 PM in room #305 on the 12th floor.",
                "Today's date: 04/15/2024. Time: 11:30 AM. Room: B-204.",
                "Order #8901 costs $156.78 and will arrive by 5:00 PM today."
            ],
            code: {
                html: [
                    "<div class='container'>content here</div>",
                    "<h1>Hello World</h1><p>Welcome to HTML</p>",
                    "<button onclick='handleClick()'>Click Me</button>",
                    "<img src='image.jpg' alt='description'>",
                    "<a href='#home' class='nav-link'>Home</a>",
                    "<form method='post' action='/submit'></form>",
                    "<ul><li>Item 1</li><li>Item 2</li></ul>",
                    "<input type='text' placeholder='Enter name'>"
                ],
                css: [
                    ".container { display: flex; justify-content: center; }",
                    "body { font-family: Arial, sans-serif; margin: 0; }",
                    "h1 { color: #333; font-size: 2rem; margin-bottom: 1rem; }",
                    ".btn { background: #007bff; color: white; border: none; }",
                    "@media (max-width: 768px) { .container { flex-direction: column; } }",
                    ".navbar { position: sticky; top: 0; background: white; }",
                    "a:hover { text-decoration: underline; color: #0056b3; }",
                    ".grid { display: grid; grid-template-columns: repeat(3, 1fr); }"
                ],
                javascript: [
                    "const arr = [1, 2, 3].map(x => x * 2);",
                    "function getName() { return 'John Doe'; }",
                    "if (user.isLoggedIn) { showDashboard(); }",
                    "const data = await fetch('/api/users').then(res => res.json());",
                    "document.getElementById('button').addEventListener('click', handleClick);",
                    "const result = numbers.filter(n => n > 10).reduce((a, b) => a + b, 0);",
                    "try { processData(); } catch (error) { console.error(error); }",
                    "const user = { name: 'Alice', age: 25, city: 'New York' };"
                ],
                python: [
                    "def calculate_area(length, width): return length * width",
                    "for i in range(10): print(f'Number: {i}')",
                    "data = [x**2 for x in range(5) if x % 2 == 0]",
                    "import pandas as pd; df = pd.read_csv('data.csv')",
                    "try: result = process_data() except Exception as e: print(e)",
                    "class User: def __init__(self, name): self.name = name",
                    "with open('file.txt', 'r') as f: content = f.read()",
                    "if __name__ == '__main__': main()"
                ],
                java: [
                    "public class Main { public static void main(String[] args) {} }",
                    "List<String> names = new ArrayList<>(); names.add('John');",
                    "for (int i = 0; i < 10; i++) { System.out.println(i); }",
                    "String result = name != null ? name.toUpperCase() : 'Unknown';",
                    "try { parseData(); } catch (Exception e) { e.printStackTrace(); }",
                    "private static final String API_URL = 'https://api.example.com';",
                    "Map<String, Integer> scores = new HashMap<>();",
                    "return users.stream().filter(u -> u.isActive()).collect(toList());"
                ],
                cpp: [
                    "#include <iostream> using namespace std;",
                    "int main() { cout << 'Hello World' << endl; return 0; }",
                    "vector<int> numbers = {1, 2, 3, 4, 5};",
                    "for (auto& item : collection) { process(item); }",
                    "class Person { private: string name; public: Person(string n) : name(n) {} };",
                    "if (ptr != nullptr) { delete ptr; ptr = nullptr; }",
                    "template<typename T> void swap(T& a, T& b) { T temp = a; a = b; b = temp; }",
                    "std::unique_ptr<int> ptr = std::make_unique<int>(42);"
                ]
            }
        };
        
        this.p = false;
        this.n = false;
        this.dur = 30;
        this.cm = false;
        this.selectedCodeLang = null;
        this.md = 'calm';
        
        this.aw = [];
        this.cwi = 0;
        this.wpl = 14;
        this.tl = 3;
        this.cli = 0;

        this.ct = '';
        this.ui = '';
        this.st = null;
        this.et = null;
        this.ita = false;
        this.itc = false;
        this.ti = null;
        this.cp = 0;
        this.cc = 0;
        this.tc = 0;
        this.er = 0;
        this.hto = null;
        this.him = false;
        this.typingTimeout = null;
        this.isTypingMode = false;
        
        this.tdE = document.getElementById('textDisplay');
        this.tyi = document.getElementById('typingInput');
        this.tiE = document.getElementById('timer');
        this.we = document.getElementById('wpm');
        this.ae = document.getElementById('accuracy');
        this.rb = document.getElementById('restartBtn');
        this.rtb = document.getElementById('resetTextBtn');
        this.rm = document.getElementById('resultsModal');
        this.ntb = document.getElementById('newTestBtn');
        this.fw = document.getElementById('finalWpm');
        this.fa = document.getElementById('finalAccuracy');
        this.ft = document.getElementById('finalTime');
        
        this.pb = document.getElementById('punctuationBtn');
        this.nb = document.getElementById('numbersBtn');
        this.lb = document.getElementById('languageBtn');
        this.tbs = document.querySelectorAll('.time-btn');
        this.cb = document.getElementById('codeBtn');
        this.cd = document.getElementById('codeDropdown');
        this.cdc = document.getElementById('codeDropdownContent');
        this.mb = document.getElementById('moodBtn');
        this.mdd = document.getElementById('moodDropdown');
        this.mdc = document.getElementById('moodDropdownContent');

        this.init();
    }

    init() {
        this.sel();
        this.snt();
    }

    sel() {
        document.addEventListener('keydown', (e) => this.hkp(e));
        
        this.rb.addEventListener('click', () => this.snt());
        this.rtb.addEventListener('click', () => this.rt());
        
        this.ntb.addEventListener('click', () => {
            this.hr();
            this.snt();
        });
        
        this.pb.addEventListener('click', () => this.tp());
        this.nb.addEventListener('click', () => this.tn());
        this.lb.addEventListener('click', () => this.se());
        
        this.tbs.forEach(btn => {
            btn.addEventListener('click', () => this.std(parseInt(btn.dataset.time)));
        });
        
        this.cb.addEventListener('click', (e) => {
            e.stopPropagation();
            this.tcd();
        });
        
        this.cdc.addEventListener('click', (e) => {
            if (e.target.classList.contains('dropdown-item')) {
                this.setCodeLanguage(e.target.dataset.lang);
            }
        });
        
        this.mb.addEventListener('click', (e) => {
            e.stopPropagation();
            this.tmd();
        });
        
        this.mdc.addEventListener('click', (e) => {
            if (e.target.classList.contains('dropdown-item')) {
                this.sm(e.target.dataset.mood);
            }
        });
        
        document.addEventListener('click', () => {
            this.cd.classList.remove('active');
            this.mdd.classList.remove('active');
        });

        document.addEventListener('click', () => {
            if (!this.itc) {
                this.tyi.focus();
            }
        });
    }

    snt() {
        this.aw = this.gw();
        this.ct = this.gct();
        
        this.ui = '';
        this.st = null;
        this.et = null;
        this.ita = false;
        this.itc = false;
        this.cp = 0;
        this.cc = 0;
        this.tc = 0;
        this.er = 0;
        this.cwi = 0;
        this.cli = 0;
        this.him = false;


        this.isTypingMode = false;
        if (this.typingTimeout) {
            clearTimeout(this.typingTimeout);
            this.typingTimeout = null;
        }
        document.body.classList.remove('typing-mode');

        this.tyi.value = '';
        this.tyi.focus();

        if (this.ti) {
            clearInterval(this.ti);
            this.ti = null;
        }
        
        if (this.hto) {
            clearTimeout(this.hto);
            this.hto = null;
        }
        
        document.body.classList.remove('typing-mode');

        this.tiE.textContent = `${this.dur}s`;
        this.we.textContent = '0';
        this.ae.textContent = '100%';

        this.dt();
    }

    rt() {
        this.snt();
    }

    gw() {
        let tset;
        
        if (this.cm && this.selectedCodeLang) {
            tset = this.ts.code[this.selectedCodeLang];
        } else if (this.p && this.n) {
            tset = this.ts.both;
        } else if (this.p) {
            tset = this.ts.punctuation;
        } else if (this.n) {
            tset = this.ts.numbers;
        } else {
            tset = this.ts.basic;
        }
        
        const words = [];
        for (let i = 0; i < this.wpl * this.tl + 20; i++) {
            const rs = tset[Math.floor(Math.random() * tset.length)];
            if (this.cm) {
                const cw = rs.split(' ');
                words.push(...cw);
                i += cw.length - 1;
            } else {
                const sw = rs.split(' ');
                const rw = sw[Math.floor(Math.random() * sw.length)];
                words.push(rw);
            }
        }
        
        return words;
    }
    
    gct() {
        const si = 0;
        const ei = this.wpl * this.tl;
        return this.aw.slice(si, ei).join(' ');
    }
    
    getDisplayLines() {
        const lns = [];
        
        for (let lineIndex = 0; lineIndex < this.tl; lineIndex++) {
            const cl = [];
            const startIndex = lineIndex * this.wpl;
            const endIndex = startIndex + this.wpl;
            
            for (let i = startIndex; i < endIndex && i < this.aw.length; i++) {
                cl.push(this.aw[i]);
            }
            
            if (cl.length > 0) {
                lns.push(cl.join(' '));
            }
        }
        
        return lns;
    }

    anl() {
        let tset;
        if (this.cm && this.selectedCodeLang) {
            tset = this.ts.code[this.selectedCodeLang];
        } else if (this.p && this.n) {
            tset = this.ts.both;
        } else if (this.p) {
            tset = this.ts.punctuation;
        } else if (this.n) {
            tset = this.ts.numbers;
        } else {
            tset = this.ts.basic;
        }
        
        for (let i = 0; i < this.wpl; i++) {
            const rs = tset[Math.floor(Math.random() * tset.length)];
            if (this.cm) {
                const cw = rs.split(' ');
                this.aw.push(...cw);
                i += cw.length - 1;
            } else {
                const sw = rs.split(' ');
                const rw = sw[Math.floor(Math.random() * sw.length)];
                this.aw.push(rw);
            }
        }
        
        const currentLines = this.getDisplayLines();
        const firstLine = currentLines[0] + ' ';
        const firstLineLength = firstLine.length;
        
        const firstLineWords = currentLines[0].split(' ').length;
        
        this.aw.splice(0, firstLineWords);
        
        this.ct = this.gct();
        
        this.ui = this.ui.substring(firstLineLength);
        this.cp = this.ui.length;
        
        this.cli = 0;
        
        this.dt();
        this.pt();
    }

    dt() {
        this.tdE.innerHTML = '';
        
        const lns = [];
        let cl = [];
        let ci = 0;
        
        for (let lineIndex = 0; lineIndex < this.tl; lineIndex++) {
            cl = [];
            const startIndex = lineIndex * this.wpl;
            const endIndex = startIndex + this.wpl;
            
            for (let i = startIndex; i < endIndex && i < this.aw.length; i++) {
                cl.push(this.aw[i]);
            }
            
            if (cl.length > 0) {
                lns.push(cl.join(' '));
            }
        }
        
        lns.forEach((lt, li) => {
            const ld = document.createElement('div');
            ld.classList.add('text-line');
            
            for (let i = 0; i < lt.length; i++) {
                const sp = document.createElement('span');
                const ch = lt[i];
                sp.textContent = ch;
                sp.classList.add('char');
                
                if (ch === ' ') {
                    sp.classList.add('space');
                }
                
                if (ci === 0) {
                    sp.classList.add('current');
                } else {
                    sp.classList.add('untyped');
                }
                
                ld.appendChild(sp);
                ci++;
            }
            
            if (li < lns.length - 1) {
                const ss = document.createElement('span');
                ss.textContent = ' ';
                ss.classList.add('char', 'space');
                if (ci === 0) {
                    ss.classList.add('current');
                } else {
                    ss.classList.add('untyped');
                }
                ld.appendChild(ss);
                ci++;
            }
            
            this.tdE.appendChild(ld);
        });
        
        this.ct = lns.join(' ');
    }

    hkp(e) {
        if (this.itc) return;
        
        if (e.ctrlKey || e.altKey || e.metaKey || e.key === 'Tab' || e.key === 'Escape') {
            return;
        }
        
        if (e.key === 'Backspace') {
            e.preventDefault();
            if (this.ui.length > 0) {
                this.startTypingMode();
                
                this.ui = this.ui.slice(0, -1);
                this.cp = Math.max(0, this.cp - 1);
                this.pt();
            }
            return;
        }
        
        if (e.key.length === 1) {
            e.preventDefault();
            
            if (!this.st) {
                this.stt();
            }
            
            this.startTypingMode();
            
            this.ui += e.key;
            this.cp++;
            
            this.pt();
            
            this.clc();
        }
    }

    stt() {
        this.st = Date.now();
        this.ita = true;
        
        this.ti = setInterval(() => {
            this.ut();
            this.uw();
        }, 100);
    }

    pt() {
        const chs = this.tdE.querySelectorAll('.char');
        let cc = 0;
        
        chs.forEach(ch => {
            ch.classList.remove('correct', 'incorrect', 'current', 'untyped');
        });

        for (let i = 0; i < chs.length; i++) {
            if (i < this.ui.length) {
                if (i < this.ct.length && this.ui[i] === this.ct[i]) {
                    chs[i].classList.add('correct');
                    cc++;
                } else {
                    chs[i].classList.add('incorrect');
                }
            } else if (i === this.ui.length) {
                chs[i].classList.add('current');
            } else {
                chs[i].classList.add('untyped');
            }
        }

        this.cc = cc;
        this.tc = this.ui.length;
        this.ua();
    }

    clc() {
        const lines = this.getDisplayLines();
        if (lines.length < 2) return; 
        
        const firstLineLength = lines[0].length + 1; 
        const secondLineLength = lines[1].length + 1;
        const endOfSecondLine = firstLineLength + secondLineLength;
        
        if (this.ui.length >= endOfSecondLine && this.cli === 0) {
            this.cli = 1; 
            this.anl();
        }
    }

    ut() {
        if (!this.st) return;
        
        const el = (Date.now() - this.st) / 1000;
        const rm = Math.max(0, this.dur - el);
        
        if (rm === 0) {
            this.ett();
            return;
        }
        
        this.tiE.textContent = `${rm.toFixed(1)}s`;
    }

    uw() {
        if (!this.st || this.tc === 0) return;
        
        const el = (Date.now() - this.st) / 1000 / 60;
        const wt = this.cc / 5;
        const wpm = Math.round(wt / el) || 0;
        
        this.we.textContent = wpm;
    }

    ua() {
        if (this.tc === 0) {
            this.ae.textContent = '100%';
            return;
        }
        
        const ac = Math.round((this.cc / this.tc) * 100);
        this.ae.textContent = `${ac}%`;
    }

    ett() {
        this.et = Date.now();
        this.ita = false;
        this.itc = true;
        
        if (this.ti) {
            clearInterval(this.ti);
            this.ti = null;
        }

        this.isTypingMode = false;
        if (this.typingTimeout) {
            clearTimeout(this.typingTimeout);
            this.typingTimeout = null;
        }
        document.body.classList.remove('typing-mode');

        this.cfs();
        
        setTimeout(() => {
            this.sr();
        }, 500);
    }

    cfs() {
        const tt = (this.et - this.st) / 1000;
        const tm = tt / 60;
        
        const wt = this.cc / 5;
        const fw = Math.round(wt / tm) || 0;
        
        const ac = Math.round((this.cc / this.tc) * 100);
        
        this.fr = {
            wpm: fw,
            accuracy: ac,
            time: tt.toFixed(1)
        };
    }

    sr() {
        this.fw.textContent = this.fr.wpm;
        this.fa.textContent = `${this.fr.accuracy}%`; 
        this.ft.textContent = `${this.fr.time}s`;   T
        
        this.rm.classList.add('show');
    }

    hr() {
        this.rm.classList.remove('show');
    }

    std(dur) {
        this.dur = dur;
        
        this.tbs.forEach(btn => {
            btn.classList.remove('active');
            if (parseInt(btn.dataset.time) === dur) {
                btn.classList.add('active');
            }
        });
        
        this.tiE.textContent = `${dur}s`;
        
        if (!this.ita) {
            this.snt();
        }
    }
    
    tcd() {
        this.cd.classList.toggle('active');
    }
    
    
    setCodeLanguage(lg) {
        this.selectedCodeLang = lg;
        this.cm = true;
        this.cb.textContent = lg;
        this.cd.classList.remove('active');
        
        this.p = false;
        this.n = false;
        this.pb.textContent = 'off';
        this.pb.setAttribute('data-active', 'false');
        this.nb.textContent = 'off';
        this.nb.setAttribute('data-active', 'false');
        
        this.snt();
    }
    
    se() {
        this.cm = false;
        this.selectedCodeLang = null;
        this.cb.textContent = 'off';
        
        this.snt();
    }

    tp() {
        this.p = !this.p;
        this.pb.textContent = this.p ? 'on' : 'off';
        this.pb.setAttribute('data-active', this.p);
        
        if (this.p) {
            this.cm = false;
            this.cb.textContent = 'off';
        }
        
        this.snt();
    }

    tn() {
        this.n = !this.n;
        this.nb.textContent = this.n ? 'on' : 'off';
        this.nb.setAttribute('data-active', this.n);
        
        if (this.n) {
            this.cm = false;
            this.cb.textContent = 'off';
        }
        
        this.snt();
    }
    
    tmd() {
        this.mdd.classList.toggle('active');
    }
    X
    sm(md) {
        this.md = md;
        this.mb.textContent = md;
        this.mdd.classList.remove('active');
        
        document.body.className = '';
        if (md !== 'calm') {
            document.body.classList.add(`mood-${md}`);
        }
        if (this.him) {
            document.body.classList.add('typing-mode');
        }
    }
    
    startTypingMode() {x``
        if (this.typingTimeout) {
            clearTimeout(this.typingTimeout);
        }
        
        if (!this.isTypingMode) {
            this.isTypingMode = true;
            document.body.classList.add('typing-mode');
        }
        
        this.typingTimeout = setTimeout(() => {
            this.isTypingMode = false;
            document.body.classList.remove('typing-mode');
            this.typingTimeout = null;
        }, 1500);
    }

    hel() {
        if (!this.him) {
            this.him = true;
            document.body.classList.add('typing-mode');
        }
        
        if (this.hto) {
            clearTimeout(this.hto);
        }
        
        this.hto = setTimeout(() => {
            this.him = false;
            document.body.classList.remove('typing-mode');
            this.hto = null;
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new GT();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const mdl = document.getElementById('resultsModal');
        if (mdl.classList.contains('show')) {
            mdl.classList.remove('show');
        }
    }
    
    if ((e.ctrlKey && e.key === 'r') || e.key === 'F5') {
        e.preventDefault();
        const rb = document.getElementById('restartBtn');
        if (rb) {
            rb.click();
        }
    }
});

window.addEventListener('resize', () => {
    const tyi = document.getElementById('typingInput');
    if (tyi && document.activeElement === tyi) {
        tyi.blur();
        setTimeout(() => tyi.focus(), 100);
    }
});
