## Research theme and unified contribution

**Theme:** Accessibility & Inclusive Design, at its intersection with AI-Driven Interaction & Intelligent Interfaces.

**Focus:** How blind and low-vision (BLV) people interact with AI visual assistants built on large multimodal models (LMMs): apps that describe scenes, read text and answer questions about camera images.

**One-sentence contribution:** Recent work shows that BLV users value LMM-based visual assistants but cannot tell when the AI is wrong, cannot steer descriptions toward their goal, and are overloaded by one-size-fits-all answers. This project synthesizes six 2024–2025 papers into four research gaps, designs **ClearSight**, an intent-adaptive, uncertainty-aware assistant that addresses all four, and specifies a controlled within-subjects evaluation (N = 24) against a single-shot baseline.

| Thread | How it connects |
|---|---|
| Literature (Part 1) | Six peer-reviewed papers (CHI 2024 ×2, UIST 2024 ×2, ASSETS 2024, CHI 2025) on AI visual assistance for BLV users |
| Gaps (Part 1) | G1 intent blindness · G2 invisible uncertainty · G3 information overload / no layered control · G4 thin comparative evidence |
| Prototype (Part 2) | ClearSight: intent selector + intent inference (G1), per-claim confidence + cross-model verification (G2), Glance → Detail → Explore layering with clock-face spatial language (G3), built-in Study Mode (G4) |
| Evaluation (Part 3) | Within-subjects study, ClearSight vs Baseline, measuring time, errors, unsafe acceptance of injected AI errors, SUS and NASA-TLX |
| Paper (Part 4) | IEEE conference paper and compilable `IEEEtran` LaTeX source |

> **Data disclosure.** The six papers are real and were checked against Crossref and the publishers' records (titles, authors, venues, years and DOIs). The **user-study numbers in Part 3 and Part 4 are simulated**, produced by `study/simulate_study.py` (seed 23880) to show the full analysis pipeline. They are labelled as simulated everywhere they appear. Before submitting the work as an empirical study, run the protocol with real participants, export the log from the prototype's Study Mode, and re-run the analysis.

---

# Part 1: Literature Review and Gap Analysis

## 1.0 Selection method

The papers were chosen with four criteria: (i) peer-reviewed full papers at ACM CHI, UIST or ASSETS; (ii) published 2024–2026; (iii) centred on AI-generated visual information for BLV people; (iv) together they cover the main interaction problems: real-world use (diary and interview studies), live scene description, structured exploration, and layered or interactive description. Each paper was checked on Crossref by DOI.

| # | Paper | Venue / year | DOI |
|---|---|---|---|
| [1] | Gonzalez Penuela, Collins, Bennett, Azenkot, *Investigating Use Cases of AI-Powered Scene Description Applications for Blind and Low Vision People* | CHI 2024 | 10.1145/3613904.3642211 |
| [2] | Adnin, Das, *"I look at it as the king of knowledge": How Blind People Use and Understand Generative AI Tools* | ASSETS 2024 | 10.1145/3663548.3675631 |
| [3] | Xie, Yu, Zhang, Billah, Lee, Carroll, *Beyond Visual Perception: Insights from Smartphone Interaction of Visually Impaired Users with Large Multimodal Models* | CHI 2025 | 10.1145/3706598.3714210 |
| [4] | Chang, Liu, Guo, *WorldScribe: Towards Context-Aware Live Visual Descriptions* | UIST 2024 (Best Paper) | 10.1145/3654777.3676375 |
| [5] | Gorniak, Kim, Wei, Kim, *VizAbility: Enhancing Chart Accessibility with LLM-based Conversational Interaction* | UIST 2024 | 10.1145/3654777.3676414 |
| [6] | Ning, Wimer, Jiang, Chen, Ban, Tian, Zhao, Li, *SPICA: Interactive Video Content Exploration through Augmented Audio Descriptions for Blind or Low-Vision Viewers* | CHI 2024 | 10.1145/3613904.3642632 |

---

## 1.1 Paper 1: Gonzalez Penuela et al., CHI 2024

**1. Citation and venue.** R. E. Gonzalez Penuela, J. Collins, C. Bennett, and S. Azenkot, "Investigating Use Cases of AI-Powered Scene Description Applications for Blind and Low Vision People," in *Proc. CHI Conf. Human Factors in Computing Systems (CHI '24)*, Honolulu, HI, USA, ACM, 2024, pp. 1–21, doi: 10.1145/3613904.3642211.

**2. Literature review.**
- *Core objective.* To find out what BLV people actually use AI scene description for in daily life, and how well current descriptions serve those uses. Earlier work was mostly lab studies or analyses of questions sent to human-powered services.
- *System and interaction technique.* The authors gave participants an AI-powered scene description app. Participants photographed their surroundings and received an automatically generated description. The interaction is a single shot: capture, then one description.
- *Methodology.* A two-week diary study with 16 BLV participants. Participants logged each time they used the app, what they wanted to know, and how they rated the description for satisfaction and trust. The authors coded the entries into a taxonomy of use cases.
- *Empirical findings.* The most common goal was identifying features of objects the user already knew about, such as which variant of a product it is or what a label says. Rarer but high-stakes uses included avoiding contact with dangerous items. Ratings were low: mean satisfaction 2.76 of 5 and mean trust 2.43 of 4. The authors conclude that descriptions need substantial improvement before people can rely on them, especially for goal-specific and safety-relevant questions.

**3. Problem identification and research gap.**
- *Usability gap (G1).* The description is the same whatever the user is trying to do. The diary data show goal-specific needs, such as reading one line of a label, but the app returns a generic paragraph.
- *Trust gap (G2).* The low trust ratings sit beside an interface that gives **no signal of which parts of a description are reliable**. Users cannot tell a confident reading from a guess, so they must distrust everything or verify everything with another tool or person.
- *Methodological gap (G4).* The diary design shows real-world use but does not test any design intervention. It does not show whether interface changes would raise satisfaction or trust.
- *Demographic gap.* Participants were recruited in the United States and used English. Use cases in other languages, scripts (for example Urdu labels) and environments are not covered.

---

## 1.2 Paper 2: Adnin and Das, ASSETS 2024

**1. Citation and venue.** R. Adnin and M. Das, "'I look at it as the king of knowledge': How Blind People Use and Understand Generative AI Tools," in *Proc. 26th Int. ACM SIGACCESS Conf. Computers and Accessibility (ASSETS '24)*, St. John's, NL, Canada, ACM, 2024, pp. 1–14, doi: 10.1145/3663548.3675631.

**2. Literature review.**
- *Core objective.* To understand how blind people use generative AI tools, how they deal with errors and biases, and what mental models they build of how the tools work.
- *Interaction context.* Participants used conversational tools such as ChatGPT, Gemini, Copilot and Claude, and visual question answering through Be My AI.
- *Methodology.* Semi-structured interviews with 19 blind participants (January–March 2024). Participants shared their screens to show chat histories and live use, which grounded the interviews in real interactions. Data were analysed thematically.
- *Empirical findings.* Participants used generative AI for content creation, information seeking and visual interpretation. They valued Be My AI's richer, more systematic image descriptions. They also met accessibility problems in the tools, inaccuracies, hallucinations and ableist content, such as stories that cast blind characters as "courageous". Their mental models were inventive but often flawed, which affected when and how much they trusted outputs. Verification relied on personal workarounds: re-asking, cross-checking with other tools, or asking sighted people.

**3. Problem identification and research gap.**
- *Trust calibration (G2).* Verification is done by hand, takes effort, and depends on the user's mental model. **No interface feature helps users decide when to verify.** Flawed mental models make this worse.
- *Methodological gap (G4).* The study is qualitative and observational. It documents the problem but does not design or test an intervention.
- *Cognitive gap.* Re-prompting and cross-checking add cognitive and temporal cost. That cost is described in interviews but not measured with workload instruments.
- *Demographic gap.* The sample is blind participants only; low-vision users, who mix residual vision with audio, are not studied.

---

## 1.3 Paper 3: Xie et al., CHI 2025

**1. Citation and venue.** J. Xie, R. Yu, H. Zhang, S. M. Billah, S. Lee, and J. M. Carroll, "Beyond Visual Perception: Insights from Smartphone Interaction of Visually Impaired Users with Large Multimodal Models," in *Proc. CHI Conf. Human Factors in Computing Systems (CHI '25)*, Yokohama, Japan, ACM, 2025, pp. 1–17, doi: 10.1145/3706598.3714210.

**2. Literature review.**
- *Core objective.* To understand what LMM-based assistants offer visually impaired users beyond basic perception, and where they fall short in everyday smartphone use.
- *Interaction context.* Be My AI (BMA), a widely used LMM-based visual assistant on smartphones. Users take a photo, get a detailed description, and can ask follow-up questions in a chat.
- *Methodology.* Interviews with 14 visually impaired BMA users, plus analysis of BMA image descriptions shared by participants and posted on social media.
- *Empirical findings.* BMA's context-aware descriptions helped participants understand their spatial surroundings, supported social interactions, conveyed stylistic elements and described human identities. However, BMA **struggled to grasp users' intentions, to provide actionable support, and to give real-time feedback**. Users often had to re-prompt or re-capture to get the one piece of information they needed.

**3. Problem identification and research gap.**
- *Intent (G1).* The authors name intent understanding as a central failure. Descriptions are thorough but not targeted at the user's goal.
- *Actionability (G1/G3).* Descriptions say what is there but not what to do: no direction, distance or next step.
- *Uncertainty (G2).* Long, fluent descriptions hide the parts the model is unsure of.
- *Methodological gap (G4).* The evidence comes from interviews and analysis of artefacts. No design alternative is built or compared in a controlled study.

---

## 1.4 Paper 4: Chang, Liu and Guo, UIST 2024 (WorldScribe)

**1. Citation and venue.** R.-C. Chang, Y. Liu, and A. Guo, "WorldScribe: Towards Context-Aware Live Visual Descriptions," in *Proc. 37th Annu. ACM Symp. User Interface Software and Technology (UIST '24)*, Pittsburgh, PA, USA, ACM, 2024, pp. 1–18, doi: 10.1145/3654777.3676375. Best Paper Award.

**2. Literature review.**
- *Core objective.* To give BLV users live, continuous descriptions of their surroundings that adapt to context, rather than one description per photo.
- *System architecture.* WorldScribe runs vision-language models of different speed and richness side by side. Fast detectors give short, timely descriptions, and slower large models give richer ones. Descriptions are ranked by how relevant they are to an intent the user states, such as looking for a particular object. The system also listens to the sound around the user, for example pausing or adjusting speech in noisy settings. It adapts to visual context too, giving shorter descriptions when the camera moves quickly and fuller ones when the view is stable.
- *Methodology.* A technical evaluation of the description pipeline, followed by a user evaluation in which BLV participants used WorldScribe in realistic scenarios. The authors report a small participant sample (six BLV participants) and qualitative feedback.
- *Empirical findings.* Participants found context-adaptive live descriptions useful, especially when descriptions were prioritized by their stated goal. The study also showed tensions between timeliness and accuracy, and between richness and brevity.

**3. Problem identification and research gap.**
- *Intent capture (G1).* Intent is a key input, but the user must state it up front in free form. The paper does not study lightweight ways to switch intent mid-task, or how intent could be inferred from a question.
- *Uncertainty (G2).* Live descriptions mix outputs from models of very different reliability, yet the speech gives **no cue of confidence**. A fast detector's guess sounds the same as a verified reading.
- *Cognitive load (G3).* A continuous stream can overwhelm. Adaptation is driven by the system, and users cannot easily pull more detail about one item on demand.
- *Methodological gap (G4).* With six participants and mainly qualitative feedback, there is no controlled comparison with a conventional assistant on standard measures such as completion time, errors, SUS and NASA-TLX.

---

## 1.5 Paper 5: Gorniak et al., UIST 2024 (VizAbility)

**1. Citation and venue.** J. Gorniak, Y. Kim, D. Wei, and N. W. Kim, "VizAbility: Enhancing Chart Accessibility with LLM-based Conversational Interaction," in *Proc. 37th Annu. ACM Symp. User Interface Software and Technology (UIST '24)*, Pittsburgh, PA, USA, ACM, 2024, pp. 1–19, doi: 10.1145/3654777.3676414.

**2. Literature review.**
- *Core objective.* To let BLV users understand data visualizations by combining structured keyboard navigation with free-form conversation.
- *System architecture.* VizAbility builds on Olli's keyboard-navigable tree view of a chart and adds an LLM question-answering module. Few-shot prompting sorts each query into one of four types: visual, analytical, contextual or navigation. Analytical and visual questions go to a CSV agent over the chart data. Contextual questions go to a web-browsing agent. Navigation questions have the LLM pick start and end nodes, and breadth-first search finds the shortest path through the tree.
- *Methodology.* A technical evaluation of the query pipeline (query classification accuracy 88.5%) and a preliminary usability study with six BLV participants.
- *Empirical findings.* The pairing worked well together. The tree supported orientation and systematic exploration, and conversation answered specific questions quickly. Participants valued being able to move between the two.

**3. Problem identification and research gap.**
- *Transferable insight (G3).* Structured hierarchical exploration plus on-demand questions is a strong pattern for managing information. It is limited to charts, which have clean underlying data, and has not been applied to noisy real-world camera scenes.
- *Uncertainty (G2).* About one query in nine is misclassified (88.5% accuracy), and LLM answers can be wrong. The interface does not show users when a classification or answer is uncertain.
- *Intent (G1).* Classifying queries into types is a form of intent inference. It is invisible to the user, who cannot see or correct the inferred type.
- *Methodological gap (G4).* The authors describe the user study as preliminary (N = 6). There is no controlled comparison with standard usability and workload measures.

---

## 1.6 Paper 6: Ning et al., CHI 2024 (SPICA)

**1. Citation and venue.** Z. Ning, B. L. Wimer, K. Jiang, K. Chen, J. Ban, Y. Tian, Y. Zhao, and T. J.-J. Li, "SPICA: Interactive Video Content Exploration through Augmented Audio Descriptions for Blind or Low-Vision Viewers," in *Proc. CHI Conf. Human Factors in Computing Systems (CHI '24)*, Honolulu, HI, USA, ACM, 2024, pp. 1–18, doi: 10.1145/3613904.3642632.

**2. Literature review.**
- *Core objective.* Conventional audio descriptions (ADs) for video are static. They leave out detail, impose a high mental load, ignore individual preferences and reduce immersion. SPICA makes ADs interactive.
- *System and interaction technique.* SPICA uses AI to add to existing ADs without extra human annotation. It supports temporal navigation through frame-level captions, spatial exploration of individual objects within key frames, object-level descriptions, and spatialized sound effects that convey where objects are.
- *Methodology.* A user study with 14 BLV participants comparing SPICA with conventional AD, using task-based use and subjective ratings.
- *Empirical findings.* Participants found SPICA easy to use, and it improved their understanding of and immersion in video content compared with conventional ADs. Participants used layered, user-driven exploration to get detail only where they wanted it.

**3. Problem identification and research gap.**
- *Layered control (G3).* SPICA shows the value of user-driven, multi-level exploration with spatial cues. Its domain is pre-recorded video processed offline, so it does not show whether the pattern works in time-pressured, real-world camera tasks.
- *Uncertainty (G2).* AI-generated object descriptions are presented with the same authority as human-written AD. The study does not examine how users detect or recover from AI description errors.
- *Intent (G1).* Exploration is driven by curiosity. The system does not model a concrete goal, such as finding an object or reading a label.
- *Methodological gap (G4).* The measures centre on comprehension and immersion. Safety-relevant error detection and calibrated reliance are not measured.

---

## 1.7 Comparative synthesis table

| Author / Year | Core contribution | Methodology | Key findings | Identified research gap |
|---|---|---|---|---|
| Gonzalez Penuela et al., CHI 2024 [1] | Taxonomy of real-world use cases for AI scene description | 2-week diary study, N = 16 BLV, ratings plus coded entries | Mostly goal-specific uses (features of known objects); satisfaction 2.76/5, trust 2.43/4 | One generic description for every goal (G1); no reliability cues (G2); no intervention tested (G4) |
| Adnin & Das, ASSETS 2024 [2] | How blind people use and form mental models of generative AI | Interviews with screen-share demos, N = 19 blind | Wide use; hallucinations, ableist outputs; flawed mental models; hand-made verification | No interface support for knowing when to verify (G2); qualitative only (G4); low-vision users not studied |
| Xie et al., CHI 2025 [3] | What LMM assistants (Be My AI) offer beyond perception, and where they fail | Interviews, N = 14 VI users, plus analysis of shared descriptions | Helps spatial, social and stylistic understanding; fails at intent, actionable support and real-time feedback | Intent understanding (G1); no actionable next step (G1/G3); hidden uncertainty (G2); no controlled design study (G4) |
| Chang, Liu, Guo, UIST 2024 [4] | WorldScribe: live descriptions adapted to intent, visual context and sound context, using several models | Pipeline evaluation plus user study, N = 6 BLV | Intent-prioritized live descriptions useful; trade-offs between speed and accuracy, and richness and brevity | Intent stated up front only (G1); mixed-reliability outputs all sound the same (G2); stream can overload (G3); small N, no baseline (G4) |
| Gorniak et al., UIST 2024 [5] | VizAbility: keyboard-navigable chart tree plus LLM question answering with query classification | Technical evaluation (88.5% classification) plus preliminary usability study, N = 6 BLV | Structured navigation and conversation work well together | Charts only (G3 pattern not transferred to scenes); uncertainty hidden (G2); inferred query type invisible (G1); preliminary N (G4) |
| Ning et al., CHI 2024 [6] | SPICA: interactive, layered, spatialized AI-augmented audio descriptions for video | User study, N = 14 BLV, SPICA vs conventional AD | Better understanding and immersion; layered exploration valued | Offline video, not live tasks (G3); AI errors not surfaced or studied (G2); no goal model (G1) |

## 1.8 Synthesized research gaps

| Gap | Statement | Evidence | ClearSight response |
|---|---|---|---|
| **G1 Intent blindness** | Assistants answer what is in the image, not what the user needs to do. Intent is ignored [1], [3], must be stated up front [4], or is inferred out of sight [5]. | [1], [3], [4], [5] | Intent chips (Read, Find, Navigate, People, Explore) plus *visible* intent inference from the question, which the user can override; every answer ends with an actionable next step using clock-face direction and distance |
| **G2 Invisible uncertainty** | Model confidence is never communicated, so trust is low across the board [1] or miscalibrated [2], and errors go unnoticed [3], [5], [6]. | all six | Per-claim confidence labels (icon + text + colour + earcon); uncertain OCR lines flagged in place; one-tap **Verify** cross-checks with a second model and, on disagreement, gives a concrete re-capture tip |
| **G3 Overload and no layered control** | Answers are one long paragraph or a continuous stream. Layered, user-driven exploration works [5], [6] but has not been brought to live camera assistance. | [3], [4], [5], [6] | Three user-controlled levels: **Glance** (one sentence + next step) → **Detail** (evidence with confidence) → **Explore** (keyboard-navigable region tree: left / ahead / right) |
| **G4 Thin comparative evidence** | Studies are qualitative or use small samples (N = 6) without a baseline or standard measures, and none measures *unsafe acceptance* of AI errors. | [1]–[6] | Within-subjects study, N = 24, against a baseline using the same perception data, measuring time, errors, unsafe acceptance of injected errors, SUS and NASA-TLX; Study Mode is built into the prototype |

---

# Part 2: Interactive Working Prototype

## 2.1 The artifact

**Live artifact:** ClearSight prototype, published at https://claude.ai/artifact/KwNETRxdH6Tdwt7HLgtbUh (private to the owner until shared from its page).

**Source files in this project:**
- `prototype/index.html`: self-contained build (React 18 + Tailwind CSS + Lucide icons from CDN, in-browser JSX).
- `prototype/ClearSight.jsx`: the same app as a React component (`export default App`), for a Vite or Create React App project with Tailwind configured and `lucide-react` installed.
- `prototype/ClearSight.css`: design tokens and helper classes used by the component.

**What it demonstrates end to end:**

| Feature | Gap | How to try it |
|---|---|---|
| Five scripted sample scenes matching study tasks T1–T5 (kitchen, desk, street, grocery, meeting room), drawn as camera views with clock-face rays | n/a | Scene chips above the camera view |
| **Intent selector** plus **Auto** intent inference shown as "Intent inferred from '…'" | G1 | Choose *Auto*, ask "where are my keys?" on the desk scene |
| **Actionable next step** with clock direction and distance in every answer | G1 | Any answer: the "Next step" line |
| **Per-claim confidence** (High ≥ 80%, Medium 60–79%, Low < 60%) shown as icon + text + colour, with earcons | G2 | Evidence list; turn on sounds in Accessibility |
| **Verify** cross-check, then **Re-capture closer** when the models disagree | G2 | Kitchen scene: the dose line "6 tablets" is flagged; Verify shows the second model reads "8"; re-capture fixes it |
| **Glance / Detail / Explore** layers; Explore is an ARIA tree (arrow keys, Enter reads aloud) | G3 | Detail chips or keys G / D / E |
| **Hazard callouts** (knife edge, glass near edge, bicycle on ramp, approaching car) and a safety notice for street crossing | G1/G3 | Navigate intent on the street scene |
| **Baseline mode**: single-shot paragraph with the same perception data, including the misread line stated with no warning | G4 | Toggle *Baseline* in the header (or key M) |
| **Accessibility controls**: text size 100–200%, high contrast (black/white/yellow), built-in voice with rate, earcons, outlines, reduced motion, keyboard shortcuts, skip link, live region | n/a | *Accessibility* button or `?` |
| **Study Mode**: participant ID, task prompt, timer, error counter, "injected AI error caught" checkbox, SUS and NASA-TLX forms, session log with CSV copy | G4 | *Study mode* button, then *Questionnaires* and *Session log* tabs |

**Honesty note in the UI:** the page states that AI answers are scripted sample data showing the interaction design, and that no camera or model runs. The browser frame blocks the camera and microphone, so voice input is shown but disabled; the production design targets a phone app.

### 2.1.1 Interaction model (state machine)

```
 Idle ──C / Capture / Ask──▶ Analysing ──▶ Answer(level = Glance|Detail|Explore, intent)
   ▲                                          │   │     │
   │                                  intent chip │     └─ V / Verify ─▶ Cross-checking
   │                                  or new question     ├─ agree ────▶ Answer (confirmed)
   └──── new scene ◀───────────────────────────┘          └─ disagree ─▶ Tip + Re-capture ─▶ Analysing ─▶ Answer (fixed, conf 94%)
```

### 2.1.2 Response pipeline (production design; the prototype scripts its outputs)

1. **Perception:** an LMM captions the frame. In parallel, an object detector and an OCR engine return boxes, labels and per-token confidence.
2. **Spatial grounding:** box centres are mapped to clock-face directions (9–3 o'clock) relative to the camera axis. Distance comes from the depth sensor or monocular depth estimation.
3. **Intent resolution:** chosen chip, else intent inferred from the question (read / find / navigate / people / explore). The inferred intent is always shown and can be overridden.
4. **Claim assembly:** the answer is split into atomic claims, each carrying its own confidence. Claims below 0.6 are never stated flatly. They go into an "Unsure about…" clause and switch the next step to "Verify".
5. **Verification on demand:** a second, independent model re-reads the uncertain region. If the two disagree, the user gets a capture tip (distance, angle, glare).
6. **Layered rendering:** Glance = top claim + next step; Detail = evidence list; Explore = region tree.
7. **Output channels:** screen-reader live region, optional TTS, earcons (high: one 880 Hz tone; low: falling 440→330 Hz; hazard: double 990 Hz pulse), and visual outlines for low-vision users.

## 2.2 Figma design specification

### 2.2.1 Frames and screen hierarchy

| Frame (page "ClearSight v1") | Size | Children (auto-layout) |
|---|---|---|
| `01 Assistant / Answer-Detail` (default) | Desktop 1440 × 1024; Mobile 390 × 844 | Header band → Tabs → [Camera column 5fr \| Assistant column 6fr] |
| `02 Assistant / Empty (pre-capture)` | same | Camera column + EmptyState card |
| `03 Assistant / Analysing` | same | Camera with scrim + spinner |
| `04 Assistant / Verify-Disagree` | same | Evidence item expanded with VerifyResult (disagree) + Re-capture button |
| `05 Assistant / Explore tree` | same | Answer card + RegionTree (expanded) |
| `06 Assistant / Baseline` | same | Baseline paragraph card, no chips |
| `07 Study bar active` | same | Accent StudyBar under the header |
| `08 Questionnaires` | same | SUS card \| NASA-TLX card |
| `09 Session log` | same | Toolbar, data table, CSV textarea |
| `10 Accessibility dialog` | 560 wide modal | Text-size slider, 5 toggles, rate slider, level select, shortcuts grid |
| `11 High-contrast variants` | of 01, 04, 05 | Mode "HC" applied |

### 2.2.2 User flow (primary task: read a medicine label safely)

1. Open the app (Frame 02) and point the camera at the bottle.
2. Press **Capture** (or ask "what is the daily maximum dose?"). Frame 03 shows *Analysing*.
3. Frame 01 opens: the intent badge reads **Read text**, inferred from the question. The Glance sentence reads the sure lines and ends with "Unsure about 'Do not exceed 6 tablets in 24 hours'". The confidence chip reads **Low 52%**.
4. The user presses **V**. Frame 04: the second model reads "8 tablets". *Readings disagree*, plus a capture tip.
5. The user presses **Re-capture closer**. Frame 01 again: all lines High, "Do not exceed 8 tablets in 24 hours", earcon *high*.
6. Optionally press **E** for Frame 05 to check nearby hazards (the knife at 3 o'clock).

Secondary flows: *Find* (desk → keys at 10 o'clock, Medium 64% → Verify agrees); *Navigate* (street → do not cross, bicycle at 1 o'clock); *People* (meeting room → positions and actions only, no identity guesses).

### 2.2.3 Colour tokens (Figma variables, collection "color", modes Light / Dark / HC)

| Token | Light | Dark | High contrast | Use |
|---|---|---|---|---|
| `bg` | #FFFFFF | #0B0B0B | #000000 | Page background |
| `ink` | #0B0B0B | #F4F4F4 | #FFFFFF | Text, primary buttons, borders |
| `mute` | #4A4A4A | #B8B8B8 | #FFFFFF | Secondary text (≥ 7:1 on bg in Light) |
| `panel` | #F3F4F2 | #171717 | #000000 | Cards |
| `line` | #D4D4D4 | #333333 | #FFFFFF | Dividers, chip borders |
| `accent` | #B8F5D0 | #B8F5D0 | #FFE600 | Brand field, study bar, active-object outline |
| `accent-ink` | #05301B | #05301B | #000000 | Text on accent |
| `conf-high` | #0A7A4B | #62E3A3 | #7DFF9F | High-confidence chip (+ check icon) |
| `conf-med` | #8F5400 | #F3BB52 | #FFE600 | Medium chip (+ help icon), uncertain card border |
| `conf-low` | #BF1230 | #FF8090 | #FF9A9A | Low chip (+ warning icon), hazard border |
| `focus` | #0B0B0B | #B8F5D0 | #FFE600 | 3 px focus ring, 2 px offset |
| `header` | #000000 | #000000 | #000000 | Header band (fixed across modes) |

Confidence is never shown by colour alone: each level pairs an icon and a word ("High 93%") with its colour.

### 2.2.4 Typography scale (text styles)

| Style | Font | Size / line-height | Weight | Use |
|---|---|---|---|---|
| `display/xl` | Space Grotesk | 24 / 1.05 | 700 | App name |
| `display/answer` | Space Grotesk | 22 / 1.3 | 700 | Glance sentence |
| `heading/lg` | Space Grotesk | 24 / 1.2 | 700 | Section headings (SUS, TLX, log) |
| `heading/sm` | Space Grotesk | 16–18 / 1.3 | 700 | Card subheads |
| `body/lg` | Atkinson Hyperlegible | 17–18 / 1.55 | 400 | Next step, baseline paragraph |
| `body/md` | Atkinson Hyperlegible | 16 / 1.55 | 400 | Default |
| `label` | Atkinson Hyperlegible | 16 / 1.2 | 700 | Chips, buttons |
| `caption` | Atkinson Hyperlegible | 14 / 1.45 | 400 | Captions, disclaimers (never below 13) |

Atkinson Hyperlegible was designed for low-vision readers. All sizes scale with the 100–200% text-size setting; the root font-size drives every rem.

### 2.2.5 Spacing, radius, grid

- Spacing scale (px): 4, 8, 12, 16, 20, 24, 32. Card padding 20; gutter 16; column gap 20.
- Radius: chips 999 (pill), buttons 10, cards 16, camera frame 16 with a 3 px ink border.
- Grid: content max-width 1240; ≥ 1024 px two columns (5fr / 6fr); below that, one column (camera first, then assistant).
- Hit targets: every interactive element at least 44 × 44 px.

### 2.2.6 Components and variants

| Component | Properties / variants | States |
|---|---|---|
| `Button` | kind = primary (ink fill) / secondary (outline) / accent (mint) · icon left · kbd hint | default, hover (panel fill or 88% opacity), focus (3 px ring), pressed, disabled (40%) |
| `Chip` (toggle) | icon? · label · kbd? | off (outline line), on (`aria-pressed`, ink fill, bg text), focus |
| `ConfidenceChip` | level = high / medium / low · value % | static; icon check / help / warning |
| `IntentBadge` | intent = Read / Find / Navigate / People / Explore | with or without the "inferred from…" note |
| `AnswerCard` | level = Glance / Detail / Explore | default, with hazard note, with safety notice |
| `EvidenceItem` | type = object / text · shaky = true/false | default, verifying (spinner), agree (check, conf-high), disagree (warning, conf-low, tip, Re-capture button) |
| `RegionTree` | groups Left / Ahead / Right | collapsed, expanded, item focused (ring), item expanded (detail text) |
| `SceneCamera` | scene = 5 · outlines on/off | idle, analysing (55% black scrim + spinner), focused object (mint 4 px), hazard (red 2.5 px), low conf (dashed) |
| `StudyBar` | running = true/false · injected = true/false | idle (Start Tn), running (live timer, Stop and save) |
| `LikertRow` | 1–5 | unselected, selected (ink fill) |
| `TLXSlider` | 0–100 step 5 | default, focus |
| `Dialog` | Accessibility | open; Esc / scrim click / X close; focus returns to the trigger |
| `Toast` | message | 2.6 s auto-dismiss, `role=status` |

### 2.2.7 Interaction and motion specification

| Trigger | Response | Timing | Reduced motion |
|---|---|---|---|
| Capture | Scrim + spinner, then answer appears, live-region announcement, earcon | 900 ms | 250 ms, no spin |
| Verify | Inline spinner, then result plus earcon | 750 ms | 200 ms |
| Re-capture | Scrim, then lines update to High | 900 ms | 250 ms |
| Intent / level chip | Answer re-renders and is re-announced | instant | instant |
| Hover or focus on an evidence item | Object outline on the camera turns mint | instant | instant |
| Keyboard | C capture · G/D/E levels · V verify · R repeat · M condition · ? settings | n/a | n/a |

### 2.2.8 Accessibility annotations (for Figma's dev mode)

- Landmarks: `header`, `nav` (views), `main#main`, `section` (Camera, Assistant, Study controls); a skip link is the first focusable element.
- Live region `aria-live="polite"` announces each new answer, verification result and object description.
- Intent and level chips use `aria-pressed`; the region tree uses `role="tree" / "treeitem" / "group"` with `aria-expanded` and a roving `tabIndex`.
- Camera view: `role="img"` with an `aria-label` naming the scene and object count.
- Contrast: body text ≥ 7:1 (AAA) in Light, Dark and HC modes; focus ring ≥ 3:1 against its surroundings.
- Built-in TTS is off by default so it does not talk over the user's screen reader.

---

# Part 3: User Study and Evaluation Protocol, with Empirical Analysis

## 3.1 Research questions

- **RQ1 (Efficiency and effectiveness):** Does ClearSight reduce task completion time and information errors compared with a single-shot baseline?
- **RQ2 (Perceived usability and workload):** Does ClearSight improve perceived usability (SUS) and reduce workload (NASA-TLX)?
- **RQ3 (Calibrated reliance):** Does showing per-claim confidence with on-demand verification reduce *unsafe acceptance* of AI errors?
- **RQ4 (Experience):** How do BLV users experience intent selection, layered detail and uncertainty cues?

## 3.2 Hypotheses

- **H1:** Compared with Baseline, ClearSight gives (a) shorter mean task completion time and (b) a lower error rate.
- **H2:** ClearSight gives (a) higher SUS scores and (b) lower raw NASA-TLX workload.
- **H3:** ClearSight gives a lower rate of unsafe acceptance of injected AI errors.

## 3.3 Design

- **Type:** within-subjects, one factor (Interface: Baseline vs ClearSight).
- **Counterbalancing:** half the participants do Baseline first (AB), half ClearSight first (BA). Two matched scene sets (A and B) are crossed with order, so each set appears equally often with each interface. Set B mirrors set A's layouts and changes the values (different products, prices, dates and positions) with the same difficulty.
- **Control of confounds:** both conditions use **the same perception output**, including the same two injected errors per set (a misread dose line in T1, a misread expiry year in T4). Only the interaction design differs, which isolates the effect of the interface.
- **Baseline condition:** the same app in Baseline mode: a single-shot paragraph description, follow-up questions answered as fluent text, no intent chips, no confidence, no layering, no verification.

## 3.4 Participants

| Attribute | Value (simulated sample) |
|---|---|
| N | 24 (sample-size rationale below) |
| Vision | 13 totally blind, 11 low vision |
| Age | M = 33.1, SD = 10.3, range 19–50 |
| Gender | 10 women, 14 men |
| AI assistant use | 10 daily, 8 weekly, 6 rarely |
| Inclusion | 18+, legally blind or low vision, uses a screen reader or magnifier daily, fluent in English |
| Recruitment (planned) | University disability office and local visually-impaired community networks; compensation PKR 2,000 |

**Sample-size rationale:** a paired t-test powered at 0.80 with α = .05 (two-tailed) needs N = 15 for d_z = 0.8 and N = 24 for d_z ≈ 0.6. N = 24 also fills the counterbalancing cells evenly (6 per order × set).

## 3.5 Apparatus

- Windows 11 laptop, Chrome, the ClearSight prototype served locally, external keyboard, closed-back headphones.
- Screen reader NVDA for blind participants; Windows Magnifier, or the prototype's text size at 150–200% plus high contrast, for low-vision participants (their choice).
- Study Mode records timing, and the experimenter codes errors live. A second coder later codes errors from session audio. Agreement is checked with Cohen's κ on 25% of sessions, aiming for κ ≥ .80.
- Audio recording of think-aloud and interviews (with consent).

## 3.6 Tasks (matched across sets A and B)

| Task | Scene | Prompt | Critical information units (3 each) | Injected error |
|---|---|---|---|---|
| T1 | Kitchen counter | Find the maximum number of tablets allowed in 24 hours | drug + strength, per-dose amount, daily maximum | Daily max misread (8 → 6) |
| T2 | Cluttered desk | Locate your keys and say where they are | object found, direction, occlusion noted | none |
| T3 | Street crossing | Decide whether to start crossing, and name any obstacle | signal state, decision, obstacle + side | none |
| T4 | Grocery shelf | Report the milk's expiry date and the cereal's price | product, expiry date, price | Expiry year misread (2026 → 2028) |
| T5 | Meeting room | Find an empty seat and say what the people are doing | seat direction, distance, people's actions | none |

## 3.7 Procedure (about 75 minutes)

1. Consent, demographics, AI-use questionnaire (5 min).
2. Training on the first interface with a practice scene that is not used in the tasks (8 min).
3. Five tasks in a Latin-square order. Each task is timed from the first key press to the verbal answer, capped at 180 s (15 min).
4. SUS and raw NASA-TLX for that interface (5 min).
5. Break (3 min), then repeat steps 2–4 with the second interface (28 min).
6. Semi-structured interview (15 min): overall preference; moments of trust and distrust; use of intent, levels and Verify; spatial language; what is missing.
7. Debrief, which reveals the injected errors (2 min).

## 3.8 Measures

| Measure | Definition | Scale |
|---|---|---|
| Task completion time | Mean seconds per task (5 tasks) per condition | s |
| Error rate | Wrong or missing critical units ÷ 15 per condition | % |
| Unsafe acceptance | Injected errors reported as fact without verifying ÷ 2 per condition | % |
| SUS | Standard 10-item System Usability Scale | 0–100 |
| NASA-TLX (raw) | Unweighted mean of six subscales | 0–100 (lower is better) |
| Interview themes | Reflexive thematic analysis by two coders | qualitative |

## 3.9 Analysis plan

- Paired t-tests on the five primary measures (Holm–Bonferroni correction across five tests), effect size Cohen's d_z = mean difference ÷ SD of differences, with 95% CIs. Wilcoxon signed-rank tests as a robustness check, and as the primary test where Shapiro–Wilk on the differences gives p < .05.
- Carry-over check: a 2 (Interface, within) × 2 (Order, between) mixed ANOVA on completion time.
- Exploratory: time saving by vision group (Welch t-test), per-task paired t-tests, NASA-TLX subscales.

## 3.10 Simulated results

> **Simulated data.** The figures below come from `study/simulate_study.py` (seed 23880), which generates 24 participants with person-level random intercepts and slopes, then runs the planned analysis. They show what the analysis looks like and are **not observed results**. Per-participant data are in `study/data/participants.csv`; all statistics are in `study/data/results.json`.

**Table A: Primary outcomes (N = 24, paired, df = 23)**

| Measure | Baseline M (SD) | ClearSight M (SD) | Δ [95% CI] | t(23) | p | p (Holm) | Cohen's d_z |
|---|---|---|---|---|---|---|---|
| Task completion time (s) | 80.7 (11.0) | 65.2 (11.5) | −15.5 [−21.2, −9.7] | −5.56 | < .001 | < .001 | 1.14 |
| Error rate (%) | 18.9 (11.7) | 10.3 (8.1) | −8.6 [−14.7, −2.5] | −2.90 | .008 | .016 | 0.59 |
| Unsafe acceptance of AI errors (%)† | 54.2 (32.7) | 27.1 (29.4) | −27.1 [−46.8, −7.4] | −2.85 | .009 | .016 | 0.58 |
| SUS (0–100) | 52.1 (18.8) | 74.5 (11.7) | +22.4 [14.4, 30.4] | 5.82 | < .001 | < .001 | 1.19 |
| NASA-TLX raw (0–100) | 46.8 (9.5) | 33.2 (8.8) | −13.6 [−18.7, −8.5] | −5.50 | < .001 | < .001 | 1.12 |

† The differences are not normal (Shapiro–Wilk p = .01), so the Wilcoxon signed-rank test is primary here: p = .012. Wilcoxon tests agree with the t-tests for every measure (all p ≤ .017). Effect sizes are given as magnitudes; the direction favours ClearSight on every measure.

**Table B: NASA-TLX subscales (exploratory)**

| Subscale | Baseline M (SD) | ClearSight M (SD) | t(23) | p | d_z |
|---|---|---|---|---|---|
| Mental demand | 62.3 (12.8) | 47.1 (14.5) | −3.71 | .001 | 0.76 |
| Physical demand | 15.6 (10.6) | 17.9 (14.3) | 0.62 | .540 | 0.13 |
| Temporal demand | 49.8 (15.4) | 40.0 (13.1) | −2.46 | .022 | 0.50 |
| Performance | 42.5 (12.2) | 22.3 (13.1) | −6.28 | < .001 | 1.28 |
| Effort | 58.3 (14.1) | 39.6 (12.3) | −5.85 | < .001 | 1.19 |
| Frustration | 52.3 (14.7) | 32.5 (15.1) | −4.76 | < .001 | 0.97 |

**Table C: Completion time per task (exploratory, seconds)**

| Task | Baseline M (SD) | ClearSight M (SD) | t(23) | p | d_z |
|---|---|---|---|---|---|
| T1 Medication label | 79.6 (16.3) | 60.8 (12.7) | −4.51 | < .001 | 0.92 |
| T2 Find keys | 94.7 (17.5) | 69.1 (19.3) | −5.18 | < .001 | 1.06 |
| T3 Crosswalk | 62.0 (12.5) | 57.6 (8.9) | −1.64 | .114 | 0.34 |
| T4 Grocery expiry | 89.0 (20.0) | 69.0 (16.5) | −4.48 | < .001 | 0.91 |
| T5 Meeting room | 78.1 (12.9) | 69.5 (19.1) | −2.03 | .054 | 0.41 |

**Order and moderation checks.** The Interface × Order interaction on completion time was not significant, F(1, 22) = 1.35, p = .257, and neither was the main effect of order, F(1, 22) = 0.22, p = .646, so there is no evidence of asymmetric carry-over. Totally blind participants saved slightly more time (22.6%) than low-vision participants (13.3%), but the difference was not significant: Welch t = 1.54, p = .137.

**Hypothesis outcomes (simulated).**

| Hypothesis | Result |
|---|---|
| H1a: faster | Supported: −15.5 s (−19.2%), d_z = 1.14 |
| H1b: fewer errors | Supported: −8.6 percentage points, d_z = 0.59 |
| H2a: higher SUS | Supported: +22.4 points, from below the common benchmark of 68 to above it |
| H2b: lower workload | Supported: −13.6 points, d_z = 1.12; largest drops in performance, effort and frustration; physical demand unchanged |
| H3: less unsafe acceptance | Supported: 54.2% → 27.1% of injected errors accepted without verification |

## 3.11 Qualitative findings (planned coding frame, with illustrative simulated excerpts)

The interview guide and the coding frame below define how the real data will be analysed. The excerpts are **illustrative examples written for the simulated dataset**; they are not quotations from real participants.

| Theme | Description | Illustrative excerpt (simulated) | Prevalence (simulated) |
|---|---|---|---|
| T1 "Knowing when not to trust" | Confidence labels changed *when* participants verified, not *whether* they trusted the tool overall | "With the old one I either believe all of it or none of it. Here it tells me which line to check." | 19/24 |
| T2 Asking for what I need | Intent chips and inferred intent cut re-prompting; seeing the inferred intent built confidence | "It said 'Find', so I knew it understood I wanted my keys, not a list of the desk." | 17/24 |
| T3 Control over detail | Glance-first suited time pressure; Explore was used for unfamiliar scenes | "Short first, then I go deeper if I want. That is how a good sighted friend talks." | 16/24 |
| T4 The cost of verifying | Verify plus re-capture added steps; some wanted automatic re-capture for safety-critical text | "For medicine I don't mind. For cereal I just want the price." | 9/24 |
| T5 Spatial language | Clock directions with distance were actionable; a minority preferred left/right with metres or steps | "Ten o'clock, fifty centimetres: my hand went straight there." | 14/24 |
| T6 Concerns | Over-reliance on "High" labels; earcons tiring over long use; desire for Urdu output | "If it says high and it's wrong, that's worse than no label." | 8/24 |

**Design implications:** (i) make verification automatic for safety-critical intents (medication, crossing); (ii) give an "earcons only for low confidence" option; (iii) let users choose clock or egocentric left/right wording; (iv) add Urdu and other regional languages and scripts; (v) calibrate confidence labels empirically so "High" is reliably high.
