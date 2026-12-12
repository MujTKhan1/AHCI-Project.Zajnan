"""
ClearSight user study -- simulated dataset and statistical analysis.

Author : Muhammad Zajnan Aslam (23K0880)
Course : Advanced Human-Computer Interaction (AHCI)

IMPORTANT: Every number this script produces is SIMULATED. It is a
pre-registration style "dry run" of the analysis pipeline, built on
effect sizes in the range reported by comparable accessibility studies.
Replace data/participants.csv with real logs exported from the
prototype's Study Mode and re-run this script to get real results.

Design: within-subjects, 1 factor (Interface: Baseline vs ClearSight),
N = 24 blind / low-vision participants, order counterbalanced (AB / BA),
5 tasks per condition on matched scene sets.

Run:  python simulate_study.py            (needs numpy, scipy)
"""
import csv
import json
import os

import numpy as np
from scipy import stats

SEED = 23880  # derived from roll number 23K0880 so the run is reproducible
rng = np.random.default_rng(SEED)
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "data")
os.makedirs(OUT, exist_ok=True)

N = 24
TASKS = ["T1 Medication label", "T2 Find keys", "T3 Crosswalk",
         "T4 Grocery expiry", "T5 Meeting room"]
# Baseline mean completion time per task (s) and ClearSight speed-up factor
BASE_T = np.array([78, 96, 64, 88, 82], dtype=float)
SPEEDUP = np.array([0.79, 0.76, 0.88, 0.77, 0.82])

# ---------------------------------------------------------------- participants
vision = np.array(["Totally blind"] * 13 + ["Low vision"] * 11)
rng.shuffle(vision)
age = np.clip(np.round(rng.normal(34.6, 10.8, N)), 19, 61).astype(int)
gender = np.array(["F"] * 10 + ["M"] * 14)
rng.shuffle(gender)
ai_exp = rng.choice(["Daily", "Weekly", "Rarely"], N, p=[0.42, 0.38, 0.20])
order = np.array(["AB", "BA"] * (N // 2))  # A = Baseline first

skill = rng.normal(0, 1, N)                # person-level random effect
benefit = rng.normal(0, 1, N)              # person-level random slope (how much ClearSight helps)

rows = []
for i in range(N):
    pid = f"P{i + 1:02d}"
    rec = {"pid": pid, "age": int(age[i]), "gender": gender[i],
           "vision": vision[i], "ai_use": ai_exp[i], "order": order[i]}
    for cond in ("baseline", "clearsight"):
        slow = 1.0 - 0.08 * skill[i]
        if vision[i] == "Totally blind":
            slow *= 1.06
        mult = 1.0 if cond == "baseline" else 1 - (1 - SPEEDUP) * (1 + 0.75 * benefit[i])
        learn = 0.96 if ((order[i] == "AB") == (cond == "clearsight")) else 1.0
        t = BASE_T * mult * slow * learn * rng.lognormal(0, 0.17, 5)
        rec[f"time_{cond}"] = round(float(t.mean()), 1)
        for k in range(5):
            rec[f"t{k + 1}_{cond}"] = round(float(t[k]), 1)

        # 15 critical information units (3 per task) -> error rate %
        p_err = 0.205 if cond == "baseline" else 0.105 - 0.03 * benefit[i]
        p_err = float(np.clip(p_err - 0.03 * skill[i], 0.01, 0.6))
        errs = rng.binomial(15, p_err)
        rec[f"err_{cond}"] = round(100 * errs / 15, 1)

        # 2 injected AI errors per condition -> unsafe acceptance %
        p_acc = 0.62 if cond == "baseline" else 0.24
        acc = rng.binomial(2, p_acc)
        rec[f"accept_{cond}"] = 50.0 * acc

        # SUS from 10 Likert items (1-5) -> standard scoring
        base_q = 3.10 if cond == "baseline" else 3.90 + 0.25 * benefit[i]
        lat = base_q + 0.25 * skill[i] + rng.normal(0, 0.45)
        items = []
        for q in range(10):
            positive = (q % 2 == 0)
            v = lat + rng.normal(0, 0.55)
            v = v if positive else 6 - v
            items.append(int(np.clip(np.round(v), 1, 5)))
        sus = sum((items[q] - 1) if q % 2 == 0 else (5 - items[q])
                  for q in range(10)) * 2.5
        rec[f"sus_{cond}"] = sus

        # NASA-TLX raw (6 subscales 0-100, Performance: 0 = perfect)
        tlx_base = {"MD": 66, "PD": 22, "TD": 52, "PE": 41, "EF": 63, "FR": 55}
        tlx_cs = {"MD": 47, "PD": 19, "TD": 41, "PE": 28, "EF": 46, "FR": 34}
        src = tlx_base if cond == "baseline" else tlx_cs
        pc = rng.normal(0, 8) + (0 if cond == "baseline" else -6 * benefit[i])
        sub = {}
        for key, mu in src.items():
            v = mu - 4 * skill[i] + pc + rng.normal(0, 11)
            sub[key] = int(np.clip(round(v / 5) * 5, 0, 100))
            rec[f"tlx_{key}_{cond}"] = sub[key]
        rec[f"tlx_{cond}"] = round(float(np.mean(list(sub.values()))), 1)
    rows.append(rec)

with open(os.path.join(OUT, "participants.csv"), "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    w.writeheader()
    w.writerows(rows)


# ---------------------------------------------------------------- analysis
def arr(key):
    return np.array([r[key] for r in rows], dtype=float)


def paired(name, key, unit, lower_better):
    b, c = arr(f"{key}_baseline"), arr(f"{key}_clearsight")
    d = c - b
    t, p = stats.ttest_rel(c, b)
    w = stats.wilcoxon(c, b)
    sw = stats.shapiro(d)
    dz = d.mean() / d.std(ddof=1)
    ci = stats.t.interval(0.95, N - 1, loc=d.mean(), scale=stats.sem(d))
    return {"metric": name, "unit": unit, "lower_better": lower_better,
            "base_m": b.mean(), "base_sd": b.std(ddof=1),
            "cs_m": c.mean(), "cs_sd": c.std(ddof=1),
            "diff": d.mean(), "ci_lo": ci[0], "ci_hi": ci[1],
            "t": t, "df": N - 1, "p": p, "dz": dz,
            "wilcoxon_W": w.statistic, "wilcoxon_p": w.pvalue,
            "shapiro_p": sw.pvalue}


res = [
    paired("Task completion time", "time", "s", True),
    paired("Error rate", "err", "%", True),
    paired("Unsafe acceptance of AI errors", "accept", "%", True),
    paired("SUS score", "sus", "0-100", False),
    paired("NASA-TLX (raw)", "tlx", "0-100", True),
]
# Holm-Bonferroni across the five primary tests
ps = np.array([r["p"] for r in res])
order_idx = np.argsort(ps)
m = len(ps)
adj = np.empty(m)
running = 0.0
for rank, idx in enumerate(order_idx):
    running = max(running, (m - rank) * ps[idx])
    adj[idx] = min(1.0, running)
for r, a in zip(res, adj):
    r["p_holm"] = a

tlx_sub = []
for key, label in [("MD", "Mental demand"), ("PD", "Physical demand"),
                   ("TD", "Temporal demand"), ("PE", "Performance"),
                   ("EF", "Effort"), ("FR", "Frustration")]:
    tlx_sub.append(paired(label, f"tlx_{key}", "0-100", True))

per_task = []
for k, name in enumerate(TASKS):
    per_task.append(paired(name, f"t{k + 1}", "s", True))

# Order (carry-over) check: 2 (Interface, within) x 2 (Order, between) mixed
# ANOVA on completion time. With 2 within levels the interaction F equals the
# squared independent t on difference scores, and the order main effect is
# the independent t on the per-person means.
dt = arr("time_clearsight") - arr("time_baseline")
mt = (arr("time_clearsight") + arr("time_baseline")) / 2
ab = order == "AB"
t_int, p_int = stats.ttest_ind(dt[ab], dt[~ab])
t_ord, p_ord = stats.ttest_ind(mt[ab], mt[~ab])
order_check = {"interaction_F": t_int ** 2, "interaction_p": p_int,
               "order_F": t_ord ** 2, "order_p": p_ord, "df": f"1, {N - 2}"}

# Vision-group moderation on time savings (Welch t on difference scores)
blind = vision == "Totally blind"
saving = -dt / arr("time_baseline") * 100
t_v, p_v = stats.ttest_ind(saving[blind], saving[~blind], equal_var=False)
moderation = {"blind_saving_m": saving[blind].mean(),
              "lowvision_saving_m": saving[~blind].mean(),
              "t": t_v, "p": p_v}

demo = {"N": N, "age_m": age.mean(), "age_sd": age.std(ddof=1),
        "age_min": int(age.min()), "age_max": int(age.max()),
        "female": int((gender == "F").sum()), "male": int((gender == "M").sum()),
        "blind": int(blind.sum()), "low_vision": int((~blind).sum()),
        "ai_daily": int((ai_exp == "Daily").sum()),
        "ai_weekly": int((ai_exp == "Weekly").sum()),
        "ai_rarely": int((ai_exp == "Rarely").sum())}


def clean(o):
    if isinstance(o, dict):
        return {k: clean(v) for k, v in o.items()}
    if isinstance(o, list):
        return [clean(v) for v in o]
    if isinstance(o, (np.floating, float)):
        return float(o)
    if isinstance(o, (np.integer,)):
        return int(o)
    if isinstance(o, np.bool_):
        return bool(o)
    return o


summary = {"simulated": True, "seed": SEED, "demographics": demo,
           "primary": res, "tlx_subscales": tlx_sub, "per_task": per_task,
           "order_check": order_check, "vision_moderation": moderation}
with open(os.path.join(OUT, "results.json"), "w") as f:
    json.dump(clean(summary), f, indent=2)


def fp(p):
    return "< .001" if p < 0.001 else f"{p:.3f}".lstrip("0")


print("SIMULATED DATA -- for pipeline demonstration only\n")
print("Demographics:", clean(demo))
hdr = f"{'Metric':34s} {'Baseline M (SD)':>17s} {'ClearSight M (SD)':>18s} " \
      f"{'t(23)':>7s} {'p':>7s} {'p_holm':>7s} {'d_z':>6s} {'Wilc p':>7s} {'SW p':>6s}"
for title, block in [("PRIMARY", res), ("NASA-TLX SUBSCALES", tlx_sub),
                     ("PER-TASK TIME", per_task)]:
    print(f"\n{title}\n{hdr}")
    for r in block:
        ph = fp(r["p_holm"]) if "p_holm" in r else ""
        print(f"{r['metric']:34s} {r['base_m']:7.1f} ({r['base_sd']:5.1f})   "
              f"{r['cs_m']:7.1f} ({r['cs_sd']:5.1f})    {r['t']:7.2f} "
              f"{fp(r['p']):>7s} {ph:>7s} {r['dz']:6.2f} "
              f"{fp(r['wilcoxon_p']):>7s} {r['shapiro_p']:6.2f}")
        print(f"{'':34s} diff {r['diff']:.1f}, 95% CI [{r['ci_lo']:.1f}, {r['ci_hi']:.1f}]")
print("\nOrder check:", clean(order_check))
print("Vision moderation:", clean(moderation))
