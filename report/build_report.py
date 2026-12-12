"""
Builds AHCI_Project_Report_23K0880.md from:
  report/parts_1_3.md   (Parts 1-3)
  paper/main.tex        (Part 4: converted to prose + embedded verbatim)
Also lints main.tex (brace balance, environments, cite/ref keys).
Run:  python report/build_report.py
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX = open(os.path.join(ROOT, "paper", "main.tex"), encoding="utf-8").read()
PARTS = open(os.path.join(ROOT, "report", "parts_1_3.md"), encoding="utf-8").read()


# ------------------------------------------------------------------ lint
def strip_comments(t):
    return "\n".join(re.sub(r"(?<!\\)%.*", "", ln) for ln in t.split("\n"))


def lint(tex):
    body = strip_comments(tex)
    problems = []
    depth = 0
    for i, ch in enumerate(body):
        if ch in "{}" and i > 0 and body[i - 1] == "\\":
            continue
        depth += (ch == "{") - (ch == "}")
        if depth < 0:
            problems.append(f"unbalanced '}}' near char {i}")
            depth = 0
    if depth:
        problems.append(f"{depth} unclosed '{{'")
    stack = []
    for m in re.finditer(r"\\(begin|end)\{([^}]+)\}", body):
        if m.group(1) == "begin":
            stack.append(m.group(2))
        elif not stack or stack.pop() != m.group(2):
            problems.append(f"environment mismatch at \\end{{{m.group(2)}}}")
    if stack:
        problems.append(f"unclosed environments: {stack}")
    bib = set(re.findall(r"\\bibitem\{([^}]+)\}", body))
    for m in re.finditer(r"\\cite\{([^}]+)\}", body):
        for k in m.group(1).split(","):
            if k.strip() not in bib:
                problems.append(f"unknown cite key {k}")
    labels = set(re.findall(r"\\label\{([^}]+)\}", body))
    for k in re.findall(r"\\ref\{([^}]+)\}", body):
        if k not in labels:
            problems.append(f"unknown ref {k}")
    if "Muhammad Zajnan Aslam" not in body or "23K0880" not in body:
        problems.append("author name or roll number missing")
    years = re.findall(r"\((?:CHI|UIST|ASSETS) '(\d\d)\)", body)
    if any(y not in ("24", "25", "26") for y in years):
        problems.append(f"reference outside 2024-2026: {years}")
    return problems


# ------------------------------------------------------------------ convert
ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]


def group(t, i):
    """Return (content, end_index) of the {...} group starting at t[i] == '{'."""
    assert t[i] == "{", t[i:i + 30]
    d = 0
    for j in range(i, len(t)):
        if t[j] == "{" and t[j - 1] != "\\":
            d += 1
        elif t[j] == "}" and t[j - 1] != "\\":
            d -= 1
            if d == 0:
                return t[i + 1:j], j + 1
    raise ValueError("unbalanced")


def replace_cmd(t, cmd, fn):
    out, i, pat = [], 0, "\\" + cmd + "{"
    while True:
        k = t.find(pat, i)
        if k < 0:
            out.append(t[i:])
            return "".join(out)
        out.append(t[i:k])
        content, end = group(t, k + len(pat) - 1)
        out.append(fn(content))
        i = end


# numbering maps
bib_keys = re.findall(r"\\bibitem\{([^}]+)\}", TEX)
cite_no = {k: n for n, k in enumerate(bib_keys, 1)}
label_no = {}
sec = tab = fig = eq = 0
for m in re.finditer(r"\\section\{|\\begin\{table\*?\}|\\begin\{figure\}|\\begin\{equation\}|\\label\{([^}]+)\}", TEX):
    tok = m.group(0)
    if tok.startswith("\\section"):
        sec += 1
        cur = ROMAN[sec - 1]
    elif tok.startswith("\\begin{table"):
        tab += 1
        cur = ROMAN[tab - 1]
    elif tok.startswith("\\begin{figure"):
        fig += 1
        cur = str(fig)
    elif tok.startswith("\\begin{equation"):
        eq += 1
        cur = f"({eq})"
    else:
        label_no[m.group(1)] = cur


def inline(t, math_ok=True):
    # protect math
    maths = []

    def keep(m):
        maths.append(m.group(0))
        return f"\x00{len(maths) - 1}\x00"

    t = re.sub(r"\$[^$]+\$", keep, t)
    t = replace_cmd(t, "cite", lambda c: ", ".join(f"[{cite_no[k.strip()]}]" for k in c.split(",")))
    t = replace_cmd(t, "ref", lambda c: label_no[c])
    t = replace_cmd(t, "textbf", lambda c: f"**{inline(c)}**")
    t = replace_cmd(t, "textit", lambda c: f"*{inline(c)}*")
    t = replace_cmd(t, "emph", lambda c: f"*{inline(c)}*")
    t = replace_cmd(t, "texttt", lambda c: f"`{c}`")
    t = re.sub(r"\\label\{[^}]*\}", "", t)
    t = t.replace("``", "\u201c").replace("''", "\u201d").replace("`", "\u2018")
    t = t.replace("---", "\u2014").replace("--", "\u2013")
    t = t.replace("\\%", "%").replace("\\&", "&").replace("\\dots", "\u2026")
    t = t.replace("\\,", "\u2009").replace("\\ ", " ").replace("~", " ")
    t = t.replace("'", "\u2019")
    t = re.sub(r"\\IEEEPARstart\{(.)\}\{([^}]*)\}", r"\1\2", t)
    t = re.sub(r"\x00(\d+)\x00", lambda m: maths[int(m.group(1))], t)
    return t


def table_md(block):
    cap = re.search(r"\\caption\{(.*?)\}\n", block).group(1)
    body = block.split("\\toprule", 1)[1].split("\\bottomrule", 1)[0]
    head, rows = body.split("\\midrule", 1)

    def cells(r):
        return [inline(c.strip()) for c in re.split(r"(?<!\\)&", r)]

    hrows = [cells(r) for r in head.split("\\\\") if r.strip()]
    header = [" ".join(x for x in col if x).strip() for col in zip(*hrows)]
    lines = ["| " + " | ".join(header) + " |", "|" + "---|" * len(header)]
    for r in rows.split("\\\\"):
        if r.strip():
            lines.append("| " + " | ".join(cells(r)) + " |")
    return cap, "\n".join(lines)


def convert(tex):
    doc = tex.split("\\begin{document}", 1)[1].split("\\end{document}", 1)[0]
    out = []
    title = re.search(r"\\title\{(.*?)\}\n", doc).group(1)
    out.append(f"# {inline(title)}\n")
    out.append("**Muhammad Zajnan Aslam**  \nDepartment of Computer Science  \nRoll Number: 23K0880  \n"
               "Advanced Human-Computer Interaction (AHCI)\n")
    abstract = doc.split("\\begin{abstract}")[1].split("\\end{abstract}")[0].strip()
    out.append(f"***Abstract*—{inline(abstract)}**\n")
    kw = doc.split("\\begin{IEEEkeywords}")[1].split("\\end{IEEEkeywords}")[0].strip()
    out.append(f"***Index Terms*—{inline(kw)}.**\n")
    body = doc.split("\\end{IEEEkeywords}", 1)[1]
    body, bib = body.split("\\begin{thebibliography}", 1)

    sec_n = sub_n = 0
    pos = 0
    tokens = re.compile(r"\\section\{|\\subsection\{|\\begin\{(itemize|table\*?|figure|equation)\}|^%MD ?.*$", re.M)
    para = []

    def flush():
        txt = " ".join(x.strip() for x in para if x.strip())
        if txt:
            for p in re.split(r"\n\s*\n", "\n".join(para)):
                p = " ".join(x.strip() for x in p.split("\n") if x.strip())
                p = p.replace("\\maketitle", "").strip()
                if p:
                    out.append(inline(p) + "\n")
        para.clear()

    while True:
        m = tokens.search(body, pos)
        chunk = body[pos:m.start()] if m else body[pos:]
        chunk = "\n".join(ln for ln in chunk.split("\n") if not re.match(r"\s*(%|\\centering|\\footnotesize|\\label|\\setlength)", ln))
        para.append(chunk)
        if not m:
            break
        tok = m.group(0)
        if tok.startswith("\\section"):
            flush()
            content, end = group(body, m.end() - 1)
            sec_n += 1
            sub_n = 0
            out.append(f"## {ROMAN[sec_n - 1]}. {inline(content)}\n")
            pos = end
        elif tok.startswith("\\subsection"):
            flush()
            content, end = group(body, m.end() - 1)
            sub_n += 1
            out.append(f"### {chr(64 + sub_n)}. {inline(content)}\n")
            pos = end
        elif tok.startswith("%MD"):
            flush()
            out.append(re.sub(r"^%MD ?", "", tok))
            pos = m.end()
            if not body[pos:].lstrip("\n").startswith("%MD"):
                out.append("")
        else:
            env = m.group(1)
            endtok = f"\\end{{{env}}}"
            end = body.index(endtok, m.end())
            block = body[m.end():end]
            if env == "itemize":
                flush()
                items = [i.strip() for i in block.split("\\item") if i.strip()]
                out.append("\n".join("- " + inline(" ".join(i.split())) for i in items) + "\n")
            elif env.startswith("table"):
                flush()
                cap, md = table_md(block)
                lab = re.search(r"\\label\{([^}]+)\}", block).group(1)
                out.append(f"**TABLE {label_no[lab]}. {inline(cap).upper()}**\n\n{md}\n")
            elif env == "figure":
                flush()
                cap = re.search(r"\\caption\{(.*?)\}\n", block).group(1)
                lab = re.search(r"\\label\{([^}]+)\}", block).group(1)
                out.append(f"*Fig. {label_no[lab]}. {inline(cap)}*\n")
            elif env == "equation":
                lab = re.search(r"\\label\{([^}]+)\}", block)
                mth = re.sub(r"\\label\{[^}]*\}", "", block).strip()
                para.append(f"\n\n@@EQ{len(out)}@@\n\n")
                flush()
                out.append(f"$$\n{mth}\n\\tag{{{label_no[lab.group(1)].strip('()')}}}\n$$\n")
            pos = end + len(endtok)
    flush()
    out = [o for o in out if not o.startswith("@@EQ")]
    out = [re.sub(r"\s*@@EQ\d+@@\s*", "", o) for o in out]
    out.append("## References\n")
    for k, txt in re.findall(r"\\bibitem\{([^}]+)\}\s*(.*?)(?=\\bibitem|\\end\{thebibliography\}|\Z)", bib, re.S):
        out.append(f"[{cite_no[k]}] {inline(' '.join(txt.split()))}\n")
    return "\n".join(out)


problems = lint(TEX)
if problems:
    print("LINT PROBLEMS:", *problems, sep="\n  ")
    sys.exit(1)
print("lint: OK (braces, environments, cite keys, refs, author block, reference years)")

paper_md = convert(TEX)
paper_md = re.sub(r"^(#+) ", lambda m: "#" * (len(m.group(1)) + 1) + " ", paper_md, flags=re.M)

HEADER = """# Advanced Human-Computer Interaction (AHCI) Research Project Report

| | |
|---|---|
| **Student** | Muhammad Zajnan Aslam |
| **Roll Number** | 23K0880 |
| **Department** | Department of Computer Science |
| **Course** | Advanced Human-Computer Interaction (AHCI) |
| **Deadline** | 25 December 2026 |
| **Project title** | ClearSight: An Intent-Adaptive, Uncertainty-Aware Visual Assistant for Blind and Low-Vision Users |
| **Research theme** | Accessibility & Inclusive Design, with AI-Driven Interaction & Intelligent Interfaces |

**Contents:** Research theme · Part 1 Literature Review & Gap Analysis · Part 2 Interactive Prototype & Figma Specification · Part 3 User Study & Evaluation · Part 4 IEEE Paper (full text + LaTeX) · Part 5 Project files and reproduction

"""

PART4 = f"""
---

# Part 4: IEEE-Formatted Research Report

## 4.1 Full paper text

The text below is generated from `paper/main.tex` by `report/build_report.py`, so it matches the LaTeX source word for word. Section, table, figure, equation and reference numbers follow IEEE style.

---

{paper_md}

---

## 4.2 Compilable Overleaf LaTeX source

Compile in Overleaf: New Project → Blank Project, replace `main.tex` with the code below, and keep the compiler on pdfLaTeX. `IEEEtran.cls` and every package used (`cite`, `amsmath`, `booktabs`, `array`, `tikz`, `hyperref`) ship with Overleaf's TeX Live. The architecture figure is drawn in TikZ, so no image files are needed. The same file is saved as `paper/main.tex`.

```latex
{TEX.rstrip()}
```
"""

PART5 = """
---

# Part 5: Project files and reproduction

| Path | What it is |
|---|---|
| `README.md` | Repository guide: how to run, compile, reproduce and submit |
| `AHCI_Project_Report_23K0880.md` | This report (Parts 1–5) |
| `requirements.txt` | Python packages for the analysis |
| `paper/main.tex` | IEEEtran conference paper source (single file, bibliography inline) |
| `prototype/index.html` | Self-contained React + Tailwind + Lucide prototype (the published artifact) |
| `prototype/ClearSight.jsx`, `prototype/ClearSight.css` | The same prototype as a React component plus design tokens |
| `study/simulate_study.py` | Simulated dataset generator and the full statistical analysis (NumPy, SciPy) |
| `study/data/participants.csv` | 24 simulated participants × all measures (per task, per TLX subscale) |
| `study/data/results.json` | Every statistic quoted in Parts 3 and 4 |
| `report/parts_1_3.md`, `report/build_report.py` | Report source and the build script that lints the LaTeX and generates Part 4 |

**Reproduce the numbers:**

```powershell
pip install -r requirements.txt
python study/simulate_study.py
```

**Rebuild this report after editing the paper:**

```powershell
python report/build_report.py
```

**Moving from simulated to real data:** run the protocol in Part 3 with the prototype's Study Mode, copy the CSV from *Session log*, reshape it to the columns of `study/data/participants.csv` (one row per participant), replace the generation block of `simulate_study.py` with a CSV load, re-run, and update Tables IV–V and Section VI of the paper. Then remove the words "simulated" and the Data Disclosure subsection only for numbers that come from real participants.
"""

report = HEADER + PARTS.strip() + "\n" + PART4 + PART5
dest = os.path.join(ROOT, "AHCI_Project_Report_23K0880.md")
open(dest, "w", encoding="utf-8").write(report)
print("wrote", dest, f"({len(report.split())} words)")
