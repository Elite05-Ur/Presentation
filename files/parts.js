window.__parts = 1;
(() => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    w = (ms) => new Promise((r) => setTimeout(r, ms));
  const pop = (el) => {
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
  };
  const M = (e) => e.closest(".pg").querySelector(".msg");
  const T = (n, f) => {
    try {
      f();
    } catch (e) {
      console.error("parts.js [" + n + "]", e);
    }
  };
  const chips = (id, L) => {
    const e = document.getElementById(id);
    if (e)
      L.forEach(([a, b, m]) => {
        const s = document.createElement("span");
        s.dataset.m = m;
        s.innerHTML = a + (b ? "<small>" + b + "</small>" : "");
        e.append(s);
      });
  };
  const stackView = (el, items, prev) => {
    el.innerHTML = "";
    items.forEach((t, i) => {
      const d = document.createElement("div");
      d.className =
        "cell glass" +
        (i === items.length - 1 ? " top" : "") +
        (i === items.length - 1 && items.length > prev ? " drop" : "");
      d.textContent = t;
      el.append(d);
    });
  };

  T("chips", () => {
    chips("ladder", [
      [
        "C / Python",
        "top layer",
        "The code you write. Easy for humans, impossible for a CPU.",
      ],
      [
        "Assembly",
        "one line = one instruction",
        "The compiler turns your code into CPU instructions. Still readable text.",
      ],
      [
        "Machine code",
        "bytes",
        "The assembler converts every instruction into raw bytes.",
      ],
      [
        "Hardware",
        "gates and wires",
        "The CPU reads those bytes and moves electrons. That is the real execution.",
      ],
    ]);
    chips("regs", [
      [
        "%eax",
        "ID 0",
        "Accumulator. Used for arithmetic operations.",
      ],
      ["%ecx", "ID 1", "General purpose register, often used for counters."],
      ["%edx", "ID 2", "General Data register, Used for Temp. Data in some operations."],
      ["%ebx", "ID 3", "General purpose register, Used for Other values"],
      [
        "%esp",
        "ID 4",
        "Stack pointer. It always points to the top of the stack.",
      ],
      [
        "%ebp",
        "ID 5",
        "Frame pointer. It marks the base of the current stack frame.",
      ],
      ["%esi", "ID 6", "Source Index,  used for string and memory array copying."],
      ["%edi", "ID 7", "Destination Index, Point the Destination."],
      [
        "none",
        "ID F",
        "Register ID F means no register is used in this field.",
      ],
    ]);
    chips("ops", [
      ["halt", "00", "Stops the processor. 1 byte."],
      ["nop", "10", "Does nothing for one cycle. 1 byte."],
      ["rrmovl", "20", "Copy register to register. 2 bytes."],
      ["irmovl", "30", "Load a constant into a register. 6 bytes."],
      ["rmmovl", "40", "Store a register into memory. 6 bytes."],
      ["mrmovl", "50", "Load from memory into a register. 6 bytes."],
      ["OPl", "6x", "add, sub, and, xor. 2 bytes. Sets the flags."],
      ["jXX", "7x", "Jump, optionally on a condition. 5 bytes."],
      ["call", "80", "Push the return address and jump. 5 bytes."],
      ["ret", "90", "Pop the return address into PC. 1 byte."],
      ["pushl", "A0", "Push a register on the stack. 2 bytes."],
      ["popl", "B0", "Pop the stack into a register. 2 bytes."],
    ]);
    chips("mmap", [
      [
        "Stack",
        "grows downward",
        "Function frames live here. It starts at a high address and grows down.",
      ],
      ["Free space", "", "Unused memory between the stack and the heap."],
      [
        "Heap",
        "grows upward",
        "Memory you request at run time, for example with malloc.",
      ],
      ["Data", "globals", "Global and static variables."],
      ["Code", "instructions", "Your program bytes. The PC points in here."],
    ]);
    chips("anat", [
      [
        "Argument 2",
        "12(%ebp)",
        "The second argument sits above the return address.",
      ],
      ["Argument 1", "8(%ebp)", "The first argument pushed by the caller."],
      [
        "Return address",
        "4(%ebp)",
        "Pushed by call. ret jumps here when the function ends.",
      ],
      [
        "Saved %ebp",
        "0(%ebp), %ebp points here",
        "The caller frame base, saved so it can be restored.",
      ],
      [
        "Local variable",
        "-4(%ebp), %esp points here",
        "Space for this function own variables.",
      ],
    ]);
    chips("seq", [
      ["Fetch", "1", "Read the instruction bytes at PC and compute valP."],
      ["Decode", "2", "Read up to two registers: valA and valB."],
      ["Execute", "3", "The ALU computes valE and sets the flags."],
      ["Memory", "4", "Read or write data memory if the instruction needs it."],
      ["Write-back", "5", "Write up to two results back to the registers."],
      ["PC update", "6", "Set PC to valP, or to a jump target."],
    ]);
    chips("cof", [
      [
        "Brew",
        "Fetch",
        "Fetch: grind the beans, read the instruction from memory.",
      ],
      ["Pour", "Decode", "Decode: pour into the cup, read the operands."],
      ["Sip", "Execute", "Execute: the real work happens now."],
      [
        "Win",
        "Write-back",
        "Write-back: the result is saved. Coffee for the winners.",
      ],
    ]);
    const mm = $("#mmap");
    if (mm) {
      mm.children[0].classList.add("gd");
      mm.children[2].classList.add("gu");
    }
    $$("[data-m]").forEach((e) => {
      const h = () => {
        const m = M(e);
        if (m.dataset.cur === e.dataset.m) return;
        m.dataset.cur = e.dataset.m;
        e.parentElement
          .querySelectorAll("[data-m]")
          .forEach((x) => x.classList.remove("on"));
        e.classList.add("on");
        typeText(m, e.dataset.m);
      };
      e.onmouseenter = h;
      e.onclick = h;
    });
  });

  T("part1", () => {
    const tr = $("#translate");
    if (tr)
      tr.onclick = async () => {
        const bx = $$(".stage-box"),
          ar = $$(".pipe .wave");
        bx.forEach((b) => b.classList.remove("on"));
        ar.forEach((a) => a.classList.remove("hot"));
        for (let i = 0; i < bx.length; i++) {
          await w(i ? 800 : 0);
          bx[i].classList.add("on");
          if (ar[i]) ar[i].classList.add("hot");
        }
        typeText(
          M(tr),
          "The compiler makes assembly. The assembler makes bytes. The CPU runs the bytes.",
        );
      };
    const stb = $("#store");
    if (stb)
      stb.onclick = async () => {
        const c = $$("#mem .reg b");
        c.forEach((b) => (b.textContent = "--"));
        for (const [i, v] of ["78", "56", "34", "12"].entries()) {
          await w(600);
          c[i].textContent = v;
          pop(c[i].parentElement);
        }
        typeText(
          M(stb),
          "The least significant byte (78) goes to the lowest address.",
        );
      };
  });

  T("part2", () => {
    const run = $("#run");
    if (run) {
      const S = [
        [
          "Fetch",
          "PC sends the address, Memory returns the instruction",
          ["n-pc", "n-mem", "w1"],
        ],
        [
          "Decode",
          "Memory output goes to the Registers to read operands",
          ["w2", "n-reg"],
        ],
        ["Execute", "Operands flow into the ALU to compute", ["w3", "n-alu"]],
        [
          "Write-back",
          "The ALU result returns to the Registers",
          ["w4", "n-reg"],
        ],
      ];
      let busy = 0;
      run.onclick = async () => {
        if (busy) return;
        busy = 1;
        for (const [n, t, ids] of S) {
          $$(".hot").forEach((e) => e.classList.remove("hot"));
          ids.forEach((id) => document.getElementById(id).classList.add("hot"));
          $("#stg").innerHTML = '<b class="g">' + n + "</b>: " + t;
          await w(1500);
        }
        $$(".hot").forEach((e) => e.classList.remove("hot"));
        busy = 0;
      };
    }
    const fb = $("#fetchb");
    if (fb)
      fb.onclick = async () => {
        const B = $$("#fbytes span"),
          m = M(fb);
        B.forEach((b) => b.classList.remove("on"));
        const G = [
          [[0], "icode = 3, ifun = 0 : this is irmovl."],
          [[1], "rA = F (none), rB = 0 : the destination is %eax."],
          [[2, 3, 4, 5], "valC = 0x00000003 : the constant, little-endian."],
        ];
        for (const [ix, t] of G) {
          ix.forEach((j) => B[j].classList.add("on"));
          typeText(m, t);
          await w(2300);
        }
        typeText(
          m,
          "valP = PC + 6 = 0x006 : the address of the next instruction.",
        );
      };
    const db = $("#decb");
    if (db)
      db.onclick = async () => {
        const m = M(db);
        $$(".reg.on").forEach((e) => e.classList.remove("on"));
        $("#d-a b").textContent = "?";
        $("#d-b b").textContent = "?";
        typeText(m, "rA = 3 selects %ebx, rB = 0 selects %eax.");
        $("#d-ebx").classList.add("on");
        $("#d-eax").classList.add("on");
        await w(2200);
        $("#d-a b").textContent = "4";
        pop($("#d-a"));
        await w(700);
        $("#d-b b").textContent = "3";
        pop($("#d-b"));
        typeText(m, "valA = 4 and valB = 3 go to the ALU.");
      };
    const ia = $("#ia");
    if (ia) {
      const ib = $("#ib"),
        sy = { add: "+", sub: "-", and: "&", xor: "^" };
      let op = "add";
      const calc = () => {
        const a = +ia.value | 0,
          b = +ib.value | 0;
        let r,
          of = 0;
        if (op === "add") {
          r = (b + a) | 0;
          of = +((a > 0 && b > 0 && r < 0) || (a < 0 && b < 0 && r >= 0));
        } else if (op === "sub") {
          r = (b - a) | 0;
          of = +(b < 0 !== a < 0 && r < 0 !== b < 0);
        } else if (op === "and") r = b & a;
        else r = b ^ a;
        $("#opc").textContent = sy[op];
        $("#res b").textContent = r;
        pop($("#res"));
        $("#fz").textContent = +(r === 0);
        $("#fs").textContent = +(r < 0);
        $("#fo").textContent = of;
      };
      $$("[data-op]").forEach(
        (b) =>
          (b.onclick = () => {
            op = b.dataset.op;
            $$("[data-op]").forEach((x) => x.classList.toggle("on", x === b));
            calc();
          }),
      );
      ia.oninput = ib.oninput = calc;
      calc();
    }
    const tk = $("#track");
    if (tk) {
      let c = 0;
      const T2 = $$("#track .reg");
      const sh = (t) => {
        T2.forEach((e, j) => e.classList.toggle("on", j === c));
        pop(T2[c]);
        typeText(M(tk), t);
      };
      $("#nextpc").onclick = () => {
        c = Math.min(c + 1, 3);
        sh("PC = valP : the next instruction in memory.");
      };
      $("#jmp").onclick = () => {
        c = 0;
        sh("jXX is different: PC = valC, the jump target.");
      };
      sh("Start: PC = 0x000");
    }
  });

  T("part3", () => {
    const sv = $("#sv");
    if (sv) {
      let it = [],
        n = 0;
      const up = (p) => {
        stackView(sv, it, p);
        $("#esp1").textContent = "0x" + (0x100 - 4 * it.length).toString(16);
      };
      $("#push").onclick = () => {
        if (it.length >= 6) return;
        const p = it.length;
        it.push("value " + ++n * 10);
        up(p);
      };
      $("#pop").onclick = () => {
        if (!it.length) return;
        const p = it.length;
        it.pop();
        up(p);
      };
      up(0);
    }
    const sk = $("#stack");
    if (sk) {
      const fn = ["main", "sum", "add"];
      let d = 0;
      const up = () => {
        $("#esp").textContent = "0x" + (0x100 - d * 12).toString(16);
      };
      $("#call").onclick = () => {
        if (d >= 3) return;
        const f = document.createElement("div");
        f.className = "frame glass drop";
        f.innerHTML =
          "<b>" +
          fn[d] +
          '()</b><span class="slot" data-tip="Where to resume after return">return address</span><span class="slot" data-tip="Caller frame base, saved">saved %ebp</span><span class="slot" data-tip="This function local variables">locals</span>';
        sk.append(f);
        d++;
        up();
      };
      $("#ret").onclick = () => {
        const f = sk.lastElementChild;
        if (!f || f.classList.contains("lift")) return;
        f.classList.add("lift");
        d--;
        up();
        setTimeout(() => f.remove(), 500);
      };
    }
    const wk = $("#wk");
    if (wk) {
      const A = "arg 2 = 4",
        B1 = "arg 1 = 3",
        R = "return address",
        E = "saved %ebp";
      const ST = [
        [],
        [A],
        [A, B1],
        [A, B1, R],
        [A, B1, R, E],
        [A, B1, R, E],
        [A, B1, R],
        [A, B1],
      ];
      const MS = [
        "Start: the stack is empty.",
        "pushl $4 : the caller pushes argument 2.",
        "pushl $3 : then argument 1.",
        "call sum : the return address is pushed and PC jumps to sum.",
        "pushl %ebp : sum saves the caller frame base.",
        "rrmovl %esp, %ebp : %ebp now marks the new frame.",
        "popl %ebp : the old frame base is restored.",
        "ret : the return address is popped into PC. Back in main.",
      ];
      let k = 0;
      const g = () => {
        stackView($("#wsv"), ST[k], k ? ST[k - 1].length : 0);
        $$("#wk li").forEach((l, j) => l.classList.toggle("cur", j === k - 1));
        typeText(M(wk), MS[k]);
      };
      $("#wnext").onclick = () => {
        if (k < 7) {
          k++;
          g();
        }
      };
      $("#wrst").onclick = () => {
        k = 0;
        g();
      };
      g();
    }
  });

  T("part4", () => {
    const fl = $("#flow");
    if (fl)
      fl.onclick = async () => {
        const c = $$("#seq span"),
          m = M(fl);
        for (const e of c) {
          c.forEach((x) => x.classList.remove("on"));
          e.classList.add("on");
          typeText(m, e.dataset.m);
          await w(1700);
        }
      };
    const TB = {
      irmovl: [
        "read 6 bytes: icode:ifun = 3:0, rB, valC",
        "nothing to read",
        "valE = 0 + valC",
        "no memory access",
        "R[rB] = valE",
        "PC = valP",
      ],
      addl: [
        "read 2 bytes: icode:ifun = 6:0, rA, rB",
        "valA = R[rA], valB = R[rB]",
        "valE = valB + valA, set flags",
        "no memory access",
        "R[rB] = valE",
        "PC = valP",
      ],
      pushl: [
        "read 2 bytes: A0, rA, F",
        "valA = R[rA], valB = R[%esp]",
        "valE = valB + (-4)",
        "Mem[valE] = valA",
        "R[%esp] = valE",
        "PC = valP",
      ],
      call: [
        "read 5 bytes: 80, valC = Dest",
        "valB = R[%esp]",
        "valE = valB + (-4)",
        "Mem[valE] = valP",
        "R[%esp] = valE",
        "PC = valC",
      ],
    };
    const tabs = $$("[data-t]");
    if (tabs.length) {
      const sh = (k) => {
        tabs.forEach((b) => b.classList.toggle("on", b.dataset.t === k));
        $$("#tr span").forEach((s, i) =>
          setTimeout(() => typeText(s, TB[k][i], 12), i * 450),
        );
      };
      tabs.forEach((b) => (b.onclick = () => sh(b.dataset.t)));
      sh("irmovl");
    }
    const sb = $("#stepb");
    if (sb) {
      const P = [
        {
          f: (s) => {
            s.eax = 3;
          },
          pc: 6,
          e: "%eax = 3",
        },
        {
          f: (s) => {
            s.ebx = 4;
          },
          pc: 12,
          e: "%ebx = 4",
        },
        {
          f: (s) => {
            s.eax += s.ebx;
            s.ZF = 0;
            s.SF = 0;
            s.OF = 0;
          },
          pc: 14,
          e: "%eax = 7, flags updated",
        },
        { f: (s) => {}, pc: 14, halt: 1, e: "status = HLT" },
      ];
      const init = () => ({
        eax: 0,
        ecx: 0,
        edx: 0,
        ebx: 0,
        ZF: 0,
        SF: 0,
        OF: 0,
        pc: 0,
        stat: "AOK",
      });
      let s = init(),
        k = 0,
        busy = 0,
        stop = 0;
      const draw = (prev) => {
        for (const key of ["eax", "ecx", "edx", "ebx", "ZF", "SF", "OF"]) {
          $("#v-" + key).textContent = s[key];
          if (prev && prev[key] !== s[key])
            pop(
              key.length === 3 && key[0] === "e"
                ? $("#g-" + key)
                : $("#v-" + key),
            );
        }
        $("#pc").textContent = "0x" + s.pc.toString(16).padStart(3, "0");
        $("#stat").textContent = s.stat;
      };
      const step = async () => {
        if (busy || k >= P.length) return false;
        busy = 1;
        const p = P[k],
          prev = { ...s },
          sp = $$("#stg span");
        $$("#prog li").forEach((l, j) => l.classList.toggle("cur", j === k));
        for (let i = 0; i < 5; i++) {
          sp[i].classList.add("on");
          if (i === 4) {
            p.f(s);
            s.pc = p.pc;
            if (p.halt) s.stat = "HLT";
            draw(prev);
            const r = document.createElement("p");
            r.textContent = $$("#prog li")[k].textContent + "  =>  " + p.e;
            $("#log").append(r);
            $("#log").scrollTop = 999;
          }
          await w(450);
          sp[i].classList.remove("on");
        }
        k++;
        busy = 0;
        return true;
      };
      sb.onclick = step;
      $("#playb").onclick = async () => {
        stop = 0;
        while (k < P.length && !stop) {
          await step();
          await w(250);
        }
      };
      $("#resetb").onclick = () => {
        if (busy) return;
        stop = 1;
        s = init();
        k = 0;
        $("#log").innerHTML = "";
        $$("#prog li").forEach((l) => l.classList.remove("cur"));
        draw(null);
      };
    }
  });

  T("rating", () => {
    const st = $("#stars");
    if (st) {
      st.innerHTML = Array.from(
        { length: 11 },
        (_, i) =>
          '<svg class="star' +
          (i === 10 ? " bonus" : "") +
          '" data-i="' +
          (i + 1) +
          '" viewBox="0 0 24 24"><path d="M12 1.5l3 7 7.5.6-5.7 4.9 1.8 7.3L12 17.3 5.4 21.3l1.8-7.3L1.5 9.1 9 8.5z"/></svg>',
      ).join("");
      const S = $$("#stars svg");
      let sel = 0,
        done = 0;
      const paint = (n, c) =>
        S.forEach((s, j) => {
          s.classList.toggle(c, j < n);
          if (c === "on")
            s.style.transitionDelay = j < n ? j * 70 + "ms" : "0ms";
        });
      const count = (el, to) => {
        let v = 0;
        el.textContent = 0;
        const t = setInterval(() => {
          v++;
          el.textContent = v;
          if (v >= to) clearInterval(t);
        }, 70);
      };
      const rain = (n) => {
        const b = $("#boom");
        for (let i = 0; i < n; i++) {
          const d = document.createElement("i");
          d.className = "bean fall";
          d.style.cssText =
            "left:" +
            Math.random() * 100 +
            "%;animation-duration:" +
            (2 + Math.random() * 3) +
            "s;animation-delay:" +
            Math.random() * 2 +
            "s";
          b.append(d);
          setTimeout(() => d.remove(), 7500);
        }
      };
      S.forEach((s) => {
        s.onmouseenter = () => {
          if (!done) paint(+s.dataset.i, "pv");
        };
        s.onclick = () => {
          if (done) return;
          sel = +s.dataset.i;
          paint(sel, "on");
          $("#board").classList.add("on");
          count($("#sc"), sel);
          typeText(
            $("#bl"),
            sel === 11 ? "Special bonus star! 10 plus 1." : "Ready to submit?",
          );
        };
      });
      st.onmouseleave = () => paint(0, "pv");
      $("#submit").onclick = () => {
        if (!sel || done) return;
        done = 1;
        if (sel >= 10) {
          const b = $("#boom");
          $("#boomcup").innerHTML = $("#cup")
            .outerHTML.replace(/id="(\w+)"/g, (m, a) => 'id="' + a + '2"')
            .replace(/url\(#(\w+)\)/g, (m, a) => "url(#" + a + "2)");
          b.className = "boom on in";
          typeText($("#boomt"), sel === 11 ? "11 / 10" : "10 / 10", 70);
          setTimeout(
            () =>
              typeText(
                $("#boomm"),
                sel === 11
                  ? "Beyond legendary, Sir. The coffee is on you!"
                  : "A perfect score, Sir. The coffee is on you!",
                28,
              ),
            1000,
          );
          rain(70);
        } else
          typeText(
            $("#bl"),
            "Thank you, Sir. " +
              sel +
              " / 10 is recorded. We will earn the rest next time.",
          );
      };
      $("#rrst").onclick = () => {
        done = 0;
        sel = 0;
        paint(0, "on");
        paint(0, "pv");
        $("#board").classList.remove("on");
      };
      $("#boomx").onclick = () => {
        $("#boom").className = "boom";
        $$("#boom .bean").forEach((e) => e.remove());
      };
    }
  });
})();
