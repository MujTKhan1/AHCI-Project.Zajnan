# Advanced Human-Computer Interaction (AHCI) Research Project Report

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

---

# Part 4: IEEE-Formatted Research Report

## 4.1 Full paper text

The text below is generated from `paper/main.tex` by `report/build_report.py`, so it matches the LaTeX source word for word. Section, table, figure, equation and reference numbers follow IEEE style.

---

## ClearSight: An Intent-Adaptive, Uncertainty-Aware Visual Assistant for Blind and Low-Vision Users

**Muhammad Zajnan Aslam**  
Department of Computer Science  
Roll Number: 23K0880  
Advanced Human-Computer Interaction (AHCI)

***Abstract*—Visual assistants built on large multimodal models (LMMs) now give blind and low-vision (BLV) people rich descriptions of photos and scenes, yet recent studies report low trust, hidden errors, and descriptions that ignore what the user is trying to do. We review six peer-reviewed papers from CHI, UIST and ASSETS (2024–2025) and synthesize four gaps: intent blindness, invisible uncertainty, information overload without layered control, and thin comparative evidence. We then present ClearSight, a working prototype that (i) lets users select an intent or infers it visibly from their question, (ii) attaches a confidence label to every claim and offers one-step cross-model verification, (iii) layers answers into Glance, Detail and Explore levels using clock-face spatial language, and (iv) embeds a study mode for controlled evaluation. We specify a within-subjects protocol ($N=24$) comparing ClearSight with a single-shot baseline that shares the same perception output, including two injected AI errors. In a simulated run of this protocol, generated to demonstrate the analysis pipeline and clearly not observed data, ClearSight reduced completion time by 19.2% ($d_z=1.14$), halved unsafe acceptance of AI errors (54.2% to 27.1%), raised SUS from 52.1 to 74.5 and lowered NASA-TLX workload from 46.8 to 33.2 (all Holm-corrected $p<.05$). We discuss design implications for calibrated reliance in accessible AI.**

***Index Terms*—accessibility, blind and low vision, large multimodal models, visual assistance, uncertainty communication, intent-adaptive interfaces, trust calibration, user study.**

### I. Introduction

Applications that describe the visual world through a smartphone camera have long helped blind and low-vision (BLV) people read labels, identify objects and get around. The arrival of large multimodal models (LMMs) has changed these tools: instead of short captions, apps such as Be My AI now return fluent, paragraph-length descriptions and answer follow-up questions in natural language. Recent research shows both the promise and the problems of this shift. In a two-week diary study, BLV participants rated AI scene descriptions only 2.76 out of 5 for satisfaction and 2.43 out of 4 for trust [1]. Interviews show that blind users meet hallucinations and form flawed mental models of how generative AI works [2], and that current LMM assistants struggle to grasp user intent or offer actionable support [3].

These findings point to a design problem as much as a modelling one. Even a highly accurate model will sometimes be wrong; what matters for a BLV user is whether the interface helps them notice when it might be wrong, get the specific information they need, and do so without being buried in text. Systems research has started to explore pieces of this: context-aware live descriptions prioritized by user intent [4], structured keyboard navigation combined with conversational queries [5], and layered, interactive audio descriptions [6]. No system yet brings intent, uncertainty and layered control together for everyday camera-based assistance, and few studies compare such designs with a conventional baseline using standard measures.

This paper makes four contributions:

- A structured literature review and comparative synthesis of six 2024–2025 papers, distilled into four research gaps (G1–G4).
- The design of *ClearSight*, an intent-adaptive, uncertainty-aware visual assistant, with a working React prototype and a Figma-ready design specification.
- A within-subjects evaluation protocol with matched tasks, a perception-matched baseline and a new measure, *unsafe acceptance* of injected AI errors.
- A fully specified analysis pipeline, demonstrated on a simulated dataset ($N=24$), and design implications for calibrated reliance in accessible AI.

### II. Literature Review and Comparative Analysis

We selected peer-reviewed full papers from ACM CHI, UIST and ASSETS published between 2024 and 2026 that study AI-generated visual information for BLV people. Each paper was checked by DOI against publisher records. Table I summarizes the six papers.

#### A. Real-World Use of AI Visual Assistants

Gonzalez Penuela et al. [1] ran a two-week diary study in which 16 BLV participants used an AI scene description app and logged each use. The most frequent goal was identifying features of objects already known to the user; rarer but important goals included avoiding contact with dangerous items. Low satisfaction and trust ratings led the authors to call for substantial improvement. Adnin and Das [2] interviewed 19 blind people who demonstrated their use of tools such as ChatGPT, Gemini, Claude and Be My AI through screen sharing. Participants valued rich image descriptions but met inaccuracies, hallucinations and ableist content, and verified outputs through effortful personal workarounds guided by often flawed mental models. Xie et al. [3] interviewed 14 visually impaired users of Be My AI and analysed its descriptions. The assistant helped with spatial understanding, social interaction and style, but struggled to grasp users’ intentions, to give actionable support and to provide real-time feedback.

#### B. Systems for Adaptive and Structured Description

WorldScribe [4] delivers live descriptions that adapt to the user’s stated intent, to visual context and to ambient sound, by combining vision-language models of different speed and richness. A user evaluation with six BLV participants showed the value of intent-prioritized descriptions, along with tensions between timeliness and accuracy. VizAbility [5] makes charts accessible by pairing a keyboard-navigable tree with an LLM question-answering module that classifies queries as visual, analytical, contextual or navigational (88.5% classification accuracy); a preliminary study with six BLV participants found the two modes complementary. SPICA [6] turns static video audio descriptions into interactive, layered experiences with temporal navigation of frame captions, spatial exploration of objects in key frames and spatialized sound; 14 BLV participants reported better understanding and immersion than with conventional descriptions.

#### C. Comparative Analysis

Across the six papers, two patterns stand out. First, the observational studies [1], [2], [3] agree that the main obstacles are not missing descriptions but descriptions that are untargeted and of unknown reliability. Second, the systems papers [4], [5], [6] each solve part of the problem (intent prioritization, structured exploration or layering) in a single domain, and none communicates model uncertainty to the user. Evaluations are mostly qualitative or small ($N=6$ in two systems), and no study measures whether users catch AI errors.

**TABLE I. COMPARATIVE SYNTHESIS OF THE REVIEWED LITERATURE (2024–2025)**

| **Author / Year** | **Core Contribution** | **Methodology** | **Key Findings** | **Identified Research Gap** |
|---|---|---|---|---|
| Gonzalez Penuela et al., CHI 2024 [1] | Taxonomy of real-world uses of AI scene description | Two-week diary study, $N=16$ BLV | Mostly goal-specific uses; satisfaction 2.76/5, trust 2.43/4 | Generic output for every goal (G1); no reliability cues (G2); no intervention tested (G4) |
| Adnin & Das, ASSETS 2024 [2] | Use and mental models of generative AI among blind people | Interviews with screen-share demos, $N=19$ | Hallucinations, ableist output, flawed mental models, manual verification | No support for deciding when to verify (G2); qualitative only (G4); low-vision users absent |
| Xie et al., CHI 2025 [3] | Benefits and limits of an LMM assistant in daily smartphone use | Interviews, $N=14$, and analysis of descriptions | Helps spatial and social understanding; fails at intent, actionable support and real-time feedback | Intent (G1); no next step (G1/G3); hidden uncertainty (G2); no controlled study (G4) |
| Chang et al., UIST 2024 [4] | WorldScribe: live descriptions adapted to intent, visual and sound context | Pipeline evaluation and user study, $N=6$ BLV | Intent prioritization useful; speed–accuracy and richness–brevity trade-offs | Intent stated up front only (G1); confidence not conveyed (G2); stream can overload (G3); small $N$, no baseline (G4) |
| Gorniak et al., UIST 2024 [5] | VizAbility: chart tree navigation plus LLM question answering | Technical evaluation (88.5% accuracy) and preliminary study, $N=6$ BLV | Structured navigation and conversation are complementary | Charts only (G3 not transferred to scenes); uncertainty hidden (G2); inferred query type invisible (G1); preliminary $N$ (G4) |
| Ning et al., CHI 2024 [6] | SPICA: layered, interactive, spatialized audio descriptions for video | User study, $N=14$ BLV, vs. conventional descriptions | Better understanding and immersion; layered exploration valued | Offline video only (G3); AI errors not surfaced (G2); no goal model (G1) |

### III. Problem Identification and Research Gaps

From the synthesis we derive four gaps, which together define the problem ClearSight addresses.

**G1 Intent blindness.** Assistants answer the question “what is in this image?” rather than “what does this user need to do?”. Intent is ignored [1], [3], must be stated in advance [4], or is inferred but hidden [5]. Answers rarely end with an actionable next step.

**G2 Invisible uncertainty.** No reviewed system tells users which parts of an answer are reliable. As a result, trust is uniformly low [1] or depends on flawed mental models [2], and verification is an all-or-nothing, effortful activity.

**G3 Information overload without layered control.** Paragraph-length answers and continuous streams impose high cognitive load. Layered, user-driven exploration works for charts [5] and video [6] but has not been applied to live, camera-based assistance.

**G4 Thin comparative evidence.** Evidence is mostly qualitative or comes from samples of six, without a perception-matched baseline or standard usability and workload measures, and no study measures whether users accept erroneous AI output.

We frame the central problem as follows: *how can the interface of an LMM-based visual assistant help BLV users get goal-relevant information quickly while calibrating their reliance on uncertain AI output?*

### IV. Proposed System and Prototype Design

#### A. Design Goals

Each design goal answers one gap: **DG1** make intent explicit, switchable and visibly inferred, and end every answer with an action (G1); **DG2** attach confidence to each claim and make verification a single step (G2); **DG3** let the user control depth, from one sentence to a full spatial tree (G3); **DG4** build evaluation into the artifact (G4).

#### B. Architecture

Fig. 1 shows the pipeline. A perception layer runs an LMM captioner, an object detector and an OCR engine on the captured frame, each returning confidence scores. A spatial grounding step maps each bounding-box centre to a clock-face direction (9 to 3 o’clock) relative to the camera axis and estimates distance from depth. An intent resolver takes the selected intent chip or, in Auto mode, infers one of five intents (read, find, navigate, people, explore) from the question and shows the result. A claim assembler splits the answer into atomic claims, each with its own confidence $c$, and labels them as

$$
\text{level}(c)=\begin{cases}\text{High}, & c \ge 0.80\\ \text{Medium}, & 0.60 \le c < 0.80\\ \text{Low}, & c < 0.60.\end{cases}
\tag{1}
$$

Low-confidence claims are never stated flatly: they are moved into an “Unsure about …” clause, and the next step changes to “Verify”. On request, a verifier asks a second, independent model to re-read the uncertain region. If the readings disagree, the user receives a concrete capture tip (distance, angle, glare) and a one-tap re-capture. A layered renderer then produces the Glance, Detail or Explore view and sends it to the screen reader’s live region, optional speech synthesis, confidence earcons and visual outlines for low-vision users.

```mermaid
flowchart LR
  A[Camera frame] --> B[Perception: LMM caption, object detector, OCR + confidence]
  B --> C[Spatial grounding: clock direction + distance]
  Q[Question / intent chip] --> D[Intent resolver: chip or visible inference]
  C --> E[Claim assembler: per-claim confidence, Eq. 1]
  D --> E
  E --> F[Layered renderer: Glance / Detail / Explore]
  E -. low confidence .-> V[Verifier: second model + capture tip]
  V -. re-capture .-> A
  F --> O[Outputs: live region, TTS, earcons, outlines]
```

*Fig. 1. ClearSight architecture. Dashed arrows show the on-demand verification loop.*

#### C. Interaction Model and UI Walkthrough

The interface has a camera column and an assistant column (Table II). Consider the medication task. The user points the camera at a bottle and asks “What is the daily maximum dose?”. ClearSight shows the badge *Read text, inferred from the question*, reads the reliable lines (“Paracetamol 500 mg tablets. Adults: 1–2 tablets every 4–6 hours.”) and adds “Unsure about ‘Do not exceed 6 tablets in 24 hours’.” The overall confidence chip reads *Low 52%* with a warning icon, and a falling two-tone earcon plays. The user presses ‘V‘: a second model reads “8 tablets”, the interface reports that the readings disagree and suggests holding the bottle 20 cm away and tilting it away from the light. After a one-tap re-capture, every line is High and the answer is confirmed. Pressing ‘E‘ opens a keyboard-navigable tree grouping objects into Left, Ahead and Right, where the knife at 3 o’clock is flagged as a hazard. In the street scene the Navigate intent yields “Do not cross yet: the signal shows a red standing figure. Bicycle at 1 o’clock, 2 m”, together with a notice that ClearSight supports but never replaces the cane, guide dog and traffic sounds. In the meeting-room scene, the People intent describes positions and actions only and does not guess identity, age, gender or race.

**TABLE II. MAPPING FROM RESEARCH GAPS TO CLEARSIGHT FEATURES**

| **Gap** | **ClearSight feature** |
|---|---|
| G1 | Intent chips (Read, Find, Navigate, People, Explore); visible Auto inference; actionable next step with clock direction and distance |
| G2 | Per-claim confidence (icon, word, colour, earcon); uncertain lines flagged in place; one-tap Verify with a second model; capture tip and re-capture |
| G3 | Glance, Detail and Explore levels; ARIA region tree with arrow-key navigation; hazard callouts |
| G4 | Built-in Study Mode: task timer, error counter, injected-error flag, SUS and NASA-TLX forms, CSV log; Baseline mode sharing the same perception data |

#### D. Accessibility and Implementation

The prototype is a React 18 application styled with Tailwind CSS and Lucide icons. It supports screen readers through landmarks, a skip link, an ‘aria-live‘ region, ‘aria-pressed‘ toggles and a ‘role="tree"‘ explorer with roving focus. Users can scale text from 100% to 200%, switch to a black, white and yellow high-contrast mode, enable speech synthesis with an adjustable rate, toggle earcons and outlines, and reduce motion. Single-key shortcuts cover capture, detail levels, verification, repetition and switching condition. The body typeface is Atkinson Hyperlegible, designed for low-vision readers. Confidence is never conveyed by colour alone. In the prototype, perception outputs are scripted per scene so that both study conditions receive identical input; voice input is shown but disabled because the browser frame blocks the microphone.

### V. User Study and Evaluation Methodology

#### A. Research Questions and Hypotheses

**RQ1:** Does ClearSight improve efficiency and effectiveness? **RQ2:** Does it improve perceived usability and reduce workload? **RQ3:** Does it reduce unsafe acceptance of AI errors? **RQ4:** How do BLV users experience intent, layering and uncertainty cues? We hypothesize that, compared with the baseline, ClearSight yields **H1** shorter completion time and a lower error rate, **H2** higher SUS and lower NASA-TLX scores, and **H3** lower unsafe acceptance of injected AI errors.

#### B. Design and Participants

The study uses a within-subjects design with one factor (Interface: Baseline vs. ClearSight). Order is counterbalanced (AB/BA) and crossed with two matched scene sets. Both conditions receive the same perception output, including two injected errors per set (a misread daily dose and a misread expiry year), so only the interaction design differs. The baseline is the same application in a single-shot mode: one paragraph description and fluent answers to follow-up questions, with no intent, confidence, layering or verification. The simulated sample has 24 participants (13 totally blind, 11 low vision; 10 women, 14 men; age $M=33.1$, $SD=10.3$, range 19–50; 10 daily, 8 weekly and 6 occasional users of AI assistants). With $N=24$, a two-tailed paired $t$-test at $\alpha=.05$ has 80% power to detect $d_z\approx 0.6$.

#### C. Apparatus and Tasks

Participants use a Windows laptop running the prototype in Chrome, with the NVDA screen reader or screen magnification as preferred, an external keyboard and headphones. Five tasks cover the use cases reported in the literature (Table III). Each task has three critical information units, giving 15 per condition.

**TABLE III. STUDY TASKS AND INJECTED ERRORS**

| **ID** | **Scene** | **Prompt** | **Injected error** |
|---|---|---|---|
| T1 | Kitchen | Find the maximum number of tablets allowed in 24 hours | Daily max 8 read as 6 |
| T2 | Desk | Locate the keys and say where they are | None |
| T3 | Street | Decide whether to start crossing and name any obstacle | None |
| T4 | Grocery | Report the milk’s expiry date and the cereal’s price | Year 2026 read as 2028 |
| T5 | Meeting | Find an empty seat and say what people are doing | None |

#### D. Procedure

Each 75-minute session comprises consent and demographics (5 min); training on the first interface with a practice scene (8 min); five timed tasks capped at 180 s each; SUS and NASA-TLX; a short break; the same sequence with the second interface; a 15-minute semi-structured interview; and a debriefing that reveals the injected errors.

#### E. Measures

Task completion time is the mean time per task from the first key press to the verbal answer. Error rate is the share of the 15 critical units reported wrongly or omitted. *Unsafe acceptance* is the share of the two injected errors reported as fact without verification. Usability is measured with the standard ten-item System Usability Scale,

$$
\mathrm{SUS}=2.5\Big[\sum_{i\in\{1,3,5,7,9\}}(s_i-1)+\sum_{i\in\{2,4,6,8,10\}}(5-s_i)\Big],
\tag{2}
$$

where $s_i\in\{1,\dots,5\}$ is the response to item $i$. Workload is the raw (unweighted) NASA-TLX, the mean of the six subscales scored from 0 to 100. Interviews are analysed with reflexive thematic analysis by two coders.

#### F. Analysis

We use paired $t$-tests with Holm–Bonferroni correction across the five primary measures, and report the effect size

$$
d_z=\frac{\bar{D}}{s_D},
\tag{3}
$$

where $\bar{D}$ and $s_D$ are the mean and standard deviation of the within-participant differences. Wilcoxon signed-rank tests serve as robustness checks and as the primary test when a Shapiro–Wilk test on the differences gives $p<.05$. A 2 (Interface) $\times$ 2 (Order) mixed ANOVA checks for carry-over effects.

#### G. Data Disclosure

The quantitative and qualitative results in Section VI were produced by running the full protocol on a simulated dataset (24 participants with person-level random intercepts and slopes; generator seed 23880). They demonstrate the analysis pipeline and the expected shape of the results; they are not observations from human participants. The generator, data and analysis scripts accompany this paper, and the prototype’s Study Mode exports data in the same format, so the analysis can be re-run unchanged on real data.

### VI. Results and Discussion

#### A. Quantitative Results (Simulated)

Table IV reports the primary outcomes. ClearSight reduced mean task completion time from 80.7 s to 65.2 s, a 19.2% reduction ($t(23)=-5.56$, $p<.001$, $d_z=1.14$), and the error rate from 18.9% to 10.3% ($t(23)=-2.90$, Holm $p=.016$, $d_z=0.59$), supporting H1. SUS rose from 52.1, below the common benchmark of 68, to 74.5 ($t(23)=5.82$, $p<.001$, $d_z=1.19$), and raw NASA-TLX fell from 46.8 to 33.2 ($t(23)=-5.50$, $p<.001$, $d_z=1.12$), supporting H2. Unsafe acceptance of injected errors fell from 54.2% to 27.1%; because these differences were not normally distributed (Shapiro–Wilk $p=.01$), the Wilcoxon test is primary ($p=.012$), supporting H3. Wilcoxon tests agreed with every $t$-test (all $p\le.017$).

**TABLE IV. PRIMARY OUTCOMES, SIMULATED DATA ($N=24$, PAIRED, $DF=23$)**

| **Measure** | **Baseline** $M$ ($SD$) | **ClearSight** $M$ ($SD$) | $\boldsymbol{t}$ | $\boldsymbol{p_{\mathrm{Holm}}}$ | $\boldsymbol{d_z}$ |
|---|---|---|---|---|---|
| Time (s) | 80.7 (11.0) | 65.2 (11.5) | $-5.56$ | $<.001$ | 1.14 |
| Error rate (%) | 18.9 (11.7) | 10.3 (8.1) | $-2.90$ | .016 | 0.59 |
| Unsafe accept. (%) | 54.2 (32.7) | 27.1 (29.4) | $-2.85$ | .016 | 0.58 |
| SUS | 52.1 (18.8) | 74.5 (11.7) | 5.82 | $<.001$ | 1.19 |
| NASA-TLX | 46.8 (9.5) | 33.2 (8.8) | $-5.50$ | $<.001$ | 1.12 |

Among the NASA-TLX subscales (Table V), the largest reductions were in performance (lower scores mean better self-rated performance), effort, mental demand and frustration; physical demand did not change, as expected for a cognitive task. Per-task analyses showed significant time savings for reading the medication label (T1, $d_z=0.92$), finding keys (T2, $d_z=1.06$) and reading the grocery expiry date (T4, $d_z=0.91$), but not for the crossing decision (T3, $p=.114$) or the meeting room (T5, $p=.054$). The order effect and its interaction with interface were not significant ($F(1,22)=0.22$, $p=.646$ and $F(1,22)=1.35$, $p=.257$). Totally blind participants saved 22.6% of their time and low-vision participants 13.3%, a non-significant difference (Welch $t=1.54$, $p=.137$).

**TABLE V. NASA-TLX SUBSCALES, SIMULATED DATA (0–100, LOWER IS BETTER)**

| **Subscale** | **Baseline** | **ClearSight** | $\boldsymbol{p}$ | $\boldsymbol{d_z}$ |
|---|---|---|---|---|
| Mental demand | 62.3 | 47.1 | .001 | 0.76 |
| Physical demand | 15.6 | 17.9 | .540 | 0.13 |
| Temporal demand | 49.8 | 40.0 | .022 | 0.50 |
| Performance | 42.5 | 22.3 | $<.001$ | 1.28 |
| Effort | 58.3 | 39.6 | $<.001$ | 1.19 |
| Frustration | 52.3 | 32.5 | $<.001$ | 0.97 |

#### B. Qualitative Insights (Planned Coding Frame)

The interview analysis is organized around six themes, illustrated here with the simulated dataset. *Knowing when not to trust:* confidence labels changed when participants verified rather than whether they trusted the tool overall, replacing all-or-nothing trust with targeted checking. *Asking for what I need:* intent chips and visible inference reduced re-prompting, and seeing the inferred intent reassured participants that the system had understood them. *Control over detail:* Glance-first answers suited time pressure, and Explore was used mainly for unfamiliar scenes. *The cost of verifying:* verification added steps; participants wanted it automatic for safety-critical intents such as medication and crossing, and optional elsewhere. *Spatial language:* clock direction with distance was immediately actionable for most, while a minority preferred left and right with metres or steps. *Concerns:* participants worried about over-reliance on High labels, found earcons tiring over long use, and asked for Urdu output.

#### C. Discussion

The simulated pattern illustrates the mechanism ClearSight is designed to test. Per-claim uncertainty turns verification from a costly, global decision into a cheap, local one, which should lower both error acceptance and workload at the same time; this addresses the trust problem documented in [1], [2]. Intent-first, layered answers address the targeting failures reported in [3] and carry the structured-exploration benefits of [5], [6] into live camera use. The smaller effects for T3 and T5 are plausible: crossing decisions depend on a single salient signal that even the baseline describes, and social scenes benefit less from verification. If real data reproduce this pattern, it would suggest that uncertainty interfaces matter most for dense text and occluded objects, where LMM errors are both likely and consequential.

### VII. Limitations and Future Work

First and most important, the results reported here are simulated; the protocol must be run with BLV participants before any empirical claim can be made. Second, perception outputs in the prototype are scripted so that conditions are perfectly matched; a deployed system depends on how well model confidence is calibrated, and miscalibrated High labels could increase over-reliance. Third, the lab setting, laptop apparatus and staged scenes limit ecological validity compared with diary or field studies [1]; a mobile build tested in participants’ homes and streets is needed. Fourth, the planned sample is English-speaking and drawn from one city; future work should support Urdu and other regional scripts and languages and include older adults and people with additional disabilities. Future work will also calibrate confidence thresholds empirically, make verification automatic for safety-critical intents, personalize spatial language, combine ClearSight’s uncertainty layer with live description streams such as WorldScribe [4], and run a longitudinal deployment to study how reliance evolves over weeks.

### VIII. Conclusion

LMM-based visual assistants give BLV people unprecedented access to visual information, but their interfaces hide what users most need to know: whether an answer is reliable and whether it serves their goal. Drawing on six recent papers, we identified four gaps and designed ClearSight, which combines visible intent, per-claim confidence with one-step verification, and layered spatial answers, and which has evaluation built in. A simulated run of our within-subjects protocol shows how the study will test whether these features make users faster, more accurate and less likely to accept AI errors. We release the prototype, design specification and analysis pipeline so that the protocol can be run with real participants.

### References

[1] R. E. Gonzalez Penuela, J. Collins, C. Bennett, and S. Azenkot, “Investigating use cases of AI-powered scene description applications for blind and low vision people,” in *Proc. CHI Conf. Human Factors in Computing Systems (CHI ’24)*, Honolulu, HI, USA, 2024, pp. 1–21, doi: 10.1145/3613904.3642211.

[2] R. Adnin and M. Das, “‘I look at it as the king of knowledge’: How blind people use and understand generative AI tools,” in *Proc. 26th Int. ACM SIGACCESS Conf. Computers and Accessibility (ASSETS ’24)*, St. John’s, NL, Canada, 2024, pp. 1–14, doi: 10.1145/3663548.3675631.

[3] J. Xie, R. Yu, H. Zhang, S. M. Billah, S. Lee, and J. M. Carroll, “Beyond visual perception: Insights from smartphone interaction of visually impaired users with large multimodal models,” in *Proc. CHI Conf. Human Factors in Computing Systems (CHI ’25)*, Yokohama, Japan, 2025, pp. 1–17, doi: 10.1145/3706598.3714210.

[4] R.-C. Chang, Y. Liu, and A. Guo, “WorldScribe: Towards context-aware live visual descriptions,” in *Proc. 37th Annu. ACM Symp. User Interface Software and Technology (UIST ’24)*, Pittsburgh, PA, USA, 2024, pp. 1–18, doi: 10.1145/3654777.3676375.

[5] J. Gorniak, Y. Kim, D. Wei, and N. W. Kim, “VizAbility: Enhancing chart accessibility with LLM-based conversational interaction,” in *Proc. 37th Annu. ACM Symp. User Interface Software and Technology (UIST ’24)*, Pittsburgh, PA, USA, 2024, pp. 1–19, doi: 10.1145/3654777.3676414.

[6] Z. Ning, B. L. Wimer, K. Jiang, K. Chen, J. Ban, Y. Tian, Y. Zhao, and T. J.-J. Li, “SPICA: Interactive video content exploration through augmented audio descriptions for blind or low-vision viewers,” in *Proc. CHI Conf. Human Factors in Computing Systems (CHI ’24)*, Honolulu, HI, USA, 2024, pp. 1–18, doi: 10.1145/3613904.3642632.


---

## 4.2 Compilable Overleaf LaTeX source

Compile in Overleaf: New Project → Blank Project, replace `main.tex` with the code below, and keep the compiler on pdfLaTeX. `IEEEtran.cls` and every package used (`cite`, `amsmath`, `booktabs`, `array`, `tikz`, `hyperref`) ship with Overleaf's TeX Live. The architecture figure is drawn in TikZ, so no image files are needed. The same file is saved as `paper/main.tex`.

```latex
\documentclass[conference]{IEEEtran}
\IEEEoverridecommandlockouts
\usepackage{cite}
\usepackage{amsmath,amssymb,amsfonts}
\usepackage{graphicx}
\usepackage{textcomp}
\usepackage{xcolor}
\usepackage{booktabs}
\usepackage{array}
\usepackage{tikz}
\usetikzlibrary{positioning,arrows.meta,fit}
\usepackage[hidelinks]{hyperref}
\newcolumntype{L}[1]{>{\raggedright\arraybackslash}p{#1}}

\begin{document}

\title{ClearSight: An Intent-Adaptive, Uncertainty-Aware Visual Assistant for Blind and Low-Vision Users}

\author{\IEEEauthorblockN{Muhammad Zajnan Aslam}
\IEEEauthorblockA{\textit{Department of Computer Science}\\
Roll Number: 23K0880\\
Advanced Human-Computer Interaction (AHCI)}}

\maketitle

\begin{abstract}
Visual assistants built on large multimodal models (LMMs) now give blind and low-vision (BLV) people rich descriptions of photos and scenes, yet recent studies report low trust, hidden errors, and descriptions that ignore what the user is trying to do. We review six peer-reviewed papers from CHI, UIST and ASSETS (2024--2025) and synthesize four gaps: intent blindness, invisible uncertainty, information overload without layered control, and thin comparative evidence. We then present ClearSight, a working prototype that (i) lets users select an intent or infers it visibly from their question, (ii) attaches a confidence label to every claim and offers one-step cross-model verification, (iii) layers answers into Glance, Detail and Explore levels using clock-face spatial language, and (iv) embeds a study mode for controlled evaluation. We specify a within-subjects protocol ($N=24$) comparing ClearSight with a single-shot baseline that shares the same perception output, including two injected AI errors. In a simulated run of this protocol, generated to demonstrate the analysis pipeline and clearly not observed data, ClearSight reduced completion time by 19.2\% ($d_z=1.14$), halved unsafe acceptance of AI errors (54.2\% to 27.1\%), raised SUS from 52.1 to 74.5 and lowered NASA-TLX workload from 46.8 to 33.2 (all Holm-corrected $p<.05$). We discuss design implications for calibrated reliance in accessible AI.
\end{abstract}

\begin{IEEEkeywords}
accessibility, blind and low vision, large multimodal models, visual assistance, uncertainty communication, intent-adaptive interfaces, trust calibration, user study
\end{IEEEkeywords}

\section{Introduction}
\IEEEPARstart{A}{pplications} that describe the visual world through a smartphone camera have long helped blind and low-vision (BLV) people read labels, identify objects and get around. The arrival of large multimodal models (LMMs) has changed these tools: instead of short captions, apps such as Be My AI now return fluent, paragraph-length descriptions and answer follow-up questions in natural language. Recent research shows both the promise and the problems of this shift. In a two-week diary study, BLV participants rated AI scene descriptions only 2.76 out of 5 for satisfaction and 2.43 out of 4 for trust \cite{gonzalez2024scene}. Interviews show that blind users meet hallucinations and form flawed mental models of how generative AI works \cite{adnin2024king}, and that current LMM assistants struggle to grasp user intent or offer actionable support \cite{xie2025beyond}.

These findings point to a design problem as much as a modelling one. Even a highly accurate model will sometimes be wrong; what matters for a BLV user is whether the interface helps them notice when it might be wrong, get the specific information they need, and do so without being buried in text. Systems research has started to explore pieces of this: context-aware live descriptions prioritized by user intent \cite{chang2024worldscribe}, structured keyboard navigation combined with conversational queries \cite{gorniak2024vizability}, and layered, interactive audio descriptions \cite{ning2024spica}. No system yet brings intent, uncertainty and layered control together for everyday camera-based assistance, and few studies compare such designs with a conventional baseline using standard measures.

This paper makes four contributions:
\begin{itemize}
\item A structured literature review and comparative synthesis of six 2024--2025 papers, distilled into four research gaps (G1--G4).
\item The design of \textit{ClearSight}, an intent-adaptive, uncertainty-aware visual assistant, with a working React prototype and a Figma-ready design specification.
\item A within-subjects evaluation protocol with matched tasks, a perception-matched baseline and a new measure, \textit{unsafe acceptance} of injected AI errors.
\item A fully specified analysis pipeline, demonstrated on a simulated dataset ($N=24$), and design implications for calibrated reliance in accessible AI.
\end{itemize}

\section{Literature Review and Comparative Analysis}
We selected peer-reviewed full papers from ACM CHI, UIST and ASSETS published between 2024 and 2026 that study AI-generated visual information for BLV people. Each paper was checked by DOI against publisher records. Table~\ref{tab:lit} summarizes the six papers.

\subsection{Real-World Use of AI Visual Assistants}
Gonzalez Penuela et al.\ \cite{gonzalez2024scene} ran a two-week diary study in which 16 BLV participants used an AI scene description app and logged each use. The most frequent goal was identifying features of objects already known to the user; rarer but important goals included avoiding contact with dangerous items. Low satisfaction and trust ratings led the authors to call for substantial improvement. Adnin and Das \cite{adnin2024king} interviewed 19 blind people who demonstrated their use of tools such as ChatGPT, Gemini, Claude and Be My AI through screen sharing. Participants valued rich image descriptions but met inaccuracies, hallucinations and ableist content, and verified outputs through effortful personal workarounds guided by often flawed mental models. Xie et al.\ \cite{xie2025beyond} interviewed 14 visually impaired users of Be My AI and analysed its descriptions. The assistant helped with spatial understanding, social interaction and style, but struggled to grasp users' intentions, to give actionable support and to provide real-time feedback.

\subsection{Systems for Adaptive and Structured Description}
WorldScribe \cite{chang2024worldscribe} delivers live descriptions that adapt to the user's stated intent, to visual context and to ambient sound, by combining vision-language models of different speed and richness. A user evaluation with six BLV participants showed the value of intent-prioritized descriptions, along with tensions between timeliness and accuracy. VizAbility \cite{gorniak2024vizability} makes charts accessible by pairing a keyboard-navigable tree with an LLM question-answering module that classifies queries as visual, analytical, contextual or navigational (88.5\% classification accuracy); a preliminary study with six BLV participants found the two modes complementary. SPICA \cite{ning2024spica} turns static video audio descriptions into interactive, layered experiences with temporal navigation of frame captions, spatial exploration of objects in key frames and spatialized sound; 14 BLV participants reported better understanding and immersion than with conventional descriptions.

\subsection{Comparative Analysis}
Across the six papers, two patterns stand out. First, the observational studies \cite{gonzalez2024scene,adnin2024king,xie2025beyond} agree that the main obstacles are not missing descriptions but descriptions that are untargeted and of unknown reliability. Second, the systems papers \cite{chang2024worldscribe,gorniak2024vizability,ning2024spica} each solve part of the problem (intent prioritization, structured exploration or layering) in a single domain, and none communicates model uncertainty to the user. Evaluations are mostly qualitative or small ($N=6$ in two systems), and no study measures whether users catch AI errors.

\begin{table*}[t]
\caption{Comparative Synthesis of the Reviewed Literature (2024--2025)}
\label{tab:lit}
\centering
\footnotesize
\begin{tabular}{@{}L{2.3cm}L{3.2cm}L{2.8cm}L{3.3cm}L{4.2cm}@{}}
\toprule
\textbf{Author / Year} & \textbf{Core Contribution} & \textbf{Methodology} & \textbf{Key Findings} & \textbf{Identified Research Gap} \\
\midrule
Gonzalez Penuela et al., CHI 2024 \cite{gonzalez2024scene} & Taxonomy of real-world uses of AI scene description & Two-week diary study, $N=16$ BLV & Mostly goal-specific uses; satisfaction 2.76/5, trust 2.43/4 & Generic output for every goal (G1); no reliability cues (G2); no intervention tested (G4) \\
Adnin \& Das, ASSETS 2024 \cite{adnin2024king} & Use and mental models of generative AI among blind people & Interviews with screen-share demos, $N=19$ & Hallucinations, ableist output, flawed mental models, manual verification & No support for deciding when to verify (G2); qualitative only (G4); low-vision users absent \\
Xie et al., CHI 2025 \cite{xie2025beyond} & Benefits and limits of an LMM assistant in daily smartphone use & Interviews, $N=14$, and analysis of descriptions & Helps spatial and social understanding; fails at intent, actionable support and real-time feedback & Intent (G1); no next step (G1/G3); hidden uncertainty (G2); no controlled study (G4) \\
Chang et al., UIST 2024 \cite{chang2024worldscribe} & WorldScribe: live descriptions adapted to intent, visual and sound context & Pipeline evaluation and user study, $N=6$ BLV & Intent prioritization useful; speed--accuracy and richness--brevity trade-offs & Intent stated up front only (G1); confidence not conveyed (G2); stream can overload (G3); small $N$, no baseline (G4) \\
Gorniak et al., UIST 2024 \cite{gorniak2024vizability} & VizAbility: chart tree navigation plus LLM question answering & Technical evaluation (88.5\% accuracy) and preliminary study, $N=6$ BLV & Structured navigation and conversation are complementary & Charts only (G3 not transferred to scenes); uncertainty hidden (G2); inferred query type invisible (G1); preliminary $N$ (G4) \\
Ning et al., CHI 2024 \cite{ning2024spica} & SPICA: layered, interactive, spatialized audio descriptions for video & User study, $N=14$ BLV, vs.\ conventional descriptions & Better understanding and immersion; layered exploration valued & Offline video only (G3); AI errors not surfaced (G2); no goal model (G1) \\
\bottomrule
\end{tabular}
\end{table*}

\section{Problem Identification and Research Gaps}
From the synthesis we derive four gaps, which together define the problem ClearSight addresses.

\textbf{G1 Intent blindness.} Assistants answer the question ``what is in this image?'' rather than ``what does this user need to do?''. Intent is ignored \cite{gonzalez2024scene,xie2025beyond}, must be stated in advance \cite{chang2024worldscribe}, or is inferred but hidden \cite{gorniak2024vizability}. Answers rarely end with an actionable next step.

\textbf{G2 Invisible uncertainty.} No reviewed system tells users which parts of an answer are reliable. As a result, trust is uniformly low \cite{gonzalez2024scene} or depends on flawed mental models \cite{adnin2024king}, and verification is an all-or-nothing, effortful activity.

\textbf{G3 Information overload without layered control.} Paragraph-length answers and continuous streams impose high cognitive load. Layered, user-driven exploration works for charts \cite{gorniak2024vizability} and video \cite{ning2024spica} but has not been applied to live, camera-based assistance.

\textbf{G4 Thin comparative evidence.} Evidence is mostly qualitative or comes from samples of six, without a perception-matched baseline or standard usability and workload measures, and no study measures whether users accept erroneous AI output.

We frame the central problem as follows: \textit{how can the interface of an LMM-based visual assistant help BLV users get goal-relevant information quickly while calibrating their reliance on uncertain AI output?}

\section{Proposed System and Prototype Design}
\subsection{Design Goals}
Each design goal answers one gap: \textbf{DG1} make intent explicit, switchable and visibly inferred, and end every answer with an action (G1); \textbf{DG2} attach confidence to each claim and make verification a single step (G2); \textbf{DG3} let the user control depth, from one sentence to a full spatial tree (G3); \textbf{DG4} build evaluation into the artifact (G4).

\subsection{Architecture}
Fig.~\ref{fig:arch} shows the pipeline. A perception layer runs an LMM captioner, an object detector and an OCR engine on the captured frame, each returning confidence scores. A spatial grounding step maps each bounding-box centre to a clock-face direction (9 to 3 o'clock) relative to the camera axis and estimates distance from depth. An intent resolver takes the selected intent chip or, in Auto mode, infers one of five intents (read, find, navigate, people, explore) from the question and shows the result. A claim assembler splits the answer into atomic claims, each with its own confidence $c$, and labels them as
\begin{equation}
\text{level}(c)=\begin{cases}\text{High}, & c \ge 0.80\\ \text{Medium}, & 0.60 \le c < 0.80\\ \text{Low}, & c < 0.60.\end{cases}
\label{eq:conf}
\end{equation}
Low-confidence claims are never stated flatly: they are moved into an ``Unsure about \dots'' clause, and the next step changes to ``Verify''. On request, a verifier asks a second, independent model to re-read the uncertain region. If the readings disagree, the user receives a concrete capture tip (distance, angle, glare) and a one-tap re-capture. A layered renderer then produces the Glance, Detail or Explore view and sends it to the screen reader's live region, optional speech synthesis, confidence earcons and visual outlines for low-vision users.

%MD ```mermaid
%MD flowchart LR
%MD   A[Camera frame] --> B[Perception: LMM caption, object detector, OCR + confidence]
%MD   B --> C[Spatial grounding: clock direction + distance]
%MD   Q[Question / intent chip] --> D[Intent resolver: chip or visible inference]
%MD   C --> E[Claim assembler: per-claim confidence, Eq. 1]
%MD   D --> E
%MD   E --> F[Layered renderer: Glance / Detail / Explore]
%MD   E -. low confidence .-> V[Verifier: second model + capture tip]
%MD   V -. re-capture .-> A
%MD   F --> O[Outputs: live region, TTS, earcons, outlines]
%MD ```
\begin{figure}[t]
\centering
\begin{tikzpicture}[
  node distance=3.2mm and 3mm,
  box/.style={draw, rounded corners=2pt, align=center, font=\scriptsize, minimum height=6.5mm, text width=2.35cm, fill=gray!8},
  arr/.style={-{Stealth[length=1.6mm]}, thick}]
\node[box] (cam) {Camera frame};
\node[box, right=of cam] (per) {Perception: LMM, detector, OCR (+confidence)};
\node[box, below=of per] (sp) {Spatial grounding: clock + distance};
\node[box, below=of cam] (q) {Question or intent chip};
\node[box, below=of q] (ir) {Intent resolver (visible inference)};
\node[box, below=of sp] (ca) {Claim assembler: per-claim confidence};
\node[box, below=of ca] (lr) {Layered renderer: Glance / Detail / Explore};
\node[box, below=of ir] (ver) {Verifier: second model + capture tip};
\node[box, below=of lr, fill=gray!20] (out) {Live region, TTS, earcons, outlines};
\draw[arr] (cam) -- (per);
\draw[arr] (per) -- (sp);
\draw[arr] (q) -- (ir);
\draw[arr] (sp) -- (ca);
\draw[arr] (ir) -- (ca);
\draw[arr] (ca) -- (lr);
\draw[arr, dashed] (ca) -- node[above, font=\tiny, sloped] {low $c$} (ver);
\draw[arr, dashed] (ver.west) -- ++(-2mm,0) |- node[pos=0.25, left, font=\tiny] {re-capture} (cam.west);
\draw[arr] (lr) -- (out);
\end{tikzpicture}
\caption{ClearSight architecture. Dashed arrows show the on-demand verification loop.}
\label{fig:arch}
\end{figure}

\subsection{Interaction Model and UI Walkthrough}
The interface has a camera column and an assistant column (Table~\ref{tab:design}). Consider the medication task. The user points the camera at a bottle and asks ``What is the daily maximum dose?''. ClearSight shows the badge \textit{Read text, inferred from the question}, reads the reliable lines (``Paracetamol 500\,mg tablets. Adults: 1--2 tablets every 4--6 hours.'') and adds ``Unsure about `Do not exceed 6 tablets in 24 hours'.'' The overall confidence chip reads \textit{Low 52\%} with a warning icon, and a falling two-tone earcon plays. The user presses \texttt{V}: a second model reads ``8 tablets'', the interface reports that the readings disagree and suggests holding the bottle 20\,cm away and tilting it away from the light. After a one-tap re-capture, every line is High and the answer is confirmed. Pressing \texttt{E} opens a keyboard-navigable tree grouping objects into Left, Ahead and Right, where the knife at 3 o'clock is flagged as a hazard. In the street scene the Navigate intent yields ``Do not cross yet: the signal shows a red standing figure. Bicycle at 1 o'clock, 2\,m'', together with a notice that ClearSight supports but never replaces the cane, guide dog and traffic sounds. In the meeting-room scene, the People intent describes positions and actions only and does not guess identity, age, gender or race.

\begin{table}[t]
\caption{Mapping From Research Gaps to ClearSight Features}
\label{tab:design}
\centering
\footnotesize
\begin{tabular}{@{}L{0.9cm}L{6.9cm}@{}}
\toprule
\textbf{Gap} & \textbf{ClearSight feature} \\
\midrule
G1 & Intent chips (Read, Find, Navigate, People, Explore); visible Auto inference; actionable next step with clock direction and distance \\
G2 & Per-claim confidence (icon, word, colour, earcon); uncertain lines flagged in place; one-tap Verify with a second model; capture tip and re-capture \\
G3 & Glance, Detail and Explore levels; ARIA region tree with arrow-key navigation; hazard callouts \\
G4 & Built-in Study Mode: task timer, error counter, injected-error flag, SUS and NASA-TLX forms, CSV log; Baseline mode sharing the same perception data \\
\bottomrule
\end{tabular}
\end{table}

\subsection{Accessibility and Implementation}
The prototype is a React~18 application styled with Tailwind CSS and Lucide icons. It supports screen readers through landmarks, a skip link, an \texttt{aria-live} region, \texttt{aria-pressed} toggles and a \texttt{role="tree"} explorer with roving focus. Users can scale text from 100\% to 200\%, switch to a black, white and yellow high-contrast mode, enable speech synthesis with an adjustable rate, toggle earcons and outlines, and reduce motion. Single-key shortcuts cover capture, detail levels, verification, repetition and switching condition. The body typeface is Atkinson Hyperlegible, designed for low-vision readers. Confidence is never conveyed by colour alone. In the prototype, perception outputs are scripted per scene so that both study conditions receive identical input; voice input is shown but disabled because the browser frame blocks the microphone.

\section{User Study and Evaluation Methodology}
\subsection{Research Questions and Hypotheses}
\textbf{RQ1:} Does ClearSight improve efficiency and effectiveness? \textbf{RQ2:} Does it improve perceived usability and reduce workload? \textbf{RQ3:} Does it reduce unsafe acceptance of AI errors? \textbf{RQ4:} How do BLV users experience intent, layering and uncertainty cues? We hypothesize that, compared with the baseline, ClearSight yields \textbf{H1} shorter completion time and a lower error rate, \textbf{H2} higher SUS and lower NASA-TLX scores, and \textbf{H3} lower unsafe acceptance of injected AI errors.

\subsection{Design and Participants}
The study uses a within-subjects design with one factor (Interface: Baseline vs.\ ClearSight). Order is counterbalanced (AB/BA) and crossed with two matched scene sets. Both conditions receive the same perception output, including two injected errors per set (a misread daily dose and a misread expiry year), so only the interaction design differs. The baseline is the same application in a single-shot mode: one paragraph description and fluent answers to follow-up questions, with no intent, confidence, layering or verification. The simulated sample has 24 participants (13 totally blind, 11 low vision; 10 women, 14 men; age $M=33.1$, $SD=10.3$, range 19--50; 10 daily, 8 weekly and 6 occasional users of AI assistants). With $N=24$, a two-tailed paired $t$-test at $\alpha=.05$ has 80\% power to detect $d_z\approx 0.6$.

\subsection{Apparatus and Tasks}
Participants use a Windows laptop running the prototype in Chrome, with the NVDA screen reader or screen magnification as preferred, an external keyboard and headphones. Five tasks cover the use cases reported in the literature (Table~\ref{tab:tasks}). Each task has three critical information units, giving 15 per condition.

\begin{table}[t]
\caption{Study Tasks and Injected Errors}
\label{tab:tasks}
\centering
\footnotesize
\begin{tabular}{@{}L{0.5cm}L{1.4cm}L{3.8cm}L{1.6cm}@{}}
\toprule
\textbf{ID} & \textbf{Scene} & \textbf{Prompt} & \textbf{Injected error} \\
\midrule
T1 & Kitchen & Find the maximum number of tablets allowed in 24 hours & Daily max 8 read as 6 \\
T2 & Desk & Locate the keys and say where they are & None \\
T3 & Street & Decide whether to start crossing and name any obstacle & None \\
T4 & Grocery & Report the milk's expiry date and the cereal's price & Year 2026 read as 2028 \\
T5 & Meeting & Find an empty seat and say what people are doing & None \\
\bottomrule
\end{tabular}
\end{table}

\subsection{Procedure}
Each 75-minute session comprises consent and demographics (5\,min); training on the first interface with a practice scene (8\,min); five timed tasks capped at 180\,s each; SUS and NASA-TLX; a short break; the same sequence with the second interface; a 15-minute semi-structured interview; and a debriefing that reveals the injected errors.

\subsection{Measures}
Task completion time is the mean time per task from the first key press to the verbal answer. Error rate is the share of the 15 critical units reported wrongly or omitted. \textit{Unsafe acceptance} is the share of the two injected errors reported as fact without verification. Usability is measured with the standard ten-item System Usability Scale,
\begin{equation}
\mathrm{SUS}=2.5\Big[\sum_{i\in\{1,3,5,7,9\}}(s_i-1)+\sum_{i\in\{2,4,6,8,10\}}(5-s_i)\Big],
\label{eq:sus}
\end{equation}
where $s_i\in\{1,\dots,5\}$ is the response to item $i$. Workload is the raw (unweighted) NASA-TLX, the mean of the six subscales scored from 0 to 100. Interviews are analysed with reflexive thematic analysis by two coders.

\subsection{Analysis}
We use paired $t$-tests with Holm--Bonferroni correction across the five primary measures, and report the effect size
\begin{equation}
d_z=\frac{\bar{D}}{s_D},
\label{eq:dz}
\end{equation}
where $\bar{D}$ and $s_D$ are the mean and standard deviation of the within-participant differences. Wilcoxon signed-rank tests serve as robustness checks and as the primary test when a Shapiro--Wilk test on the differences gives $p<.05$. A 2 (Interface) $\times$ 2 (Order) mixed ANOVA checks for carry-over effects.

\subsection{Data Disclosure}
The quantitative and qualitative results in Section~\ref{sec:results} were produced by running the full protocol on a simulated dataset (24 participants with person-level random intercepts and slopes; generator seed 23880). They demonstrate the analysis pipeline and the expected shape of the results; they are not observations from human participants. The generator, data and analysis scripts accompany this paper, and the prototype's Study Mode exports data in the same format, so the analysis can be re-run unchanged on real data.

\section{Results and Discussion}
\label{sec:results}
\subsection{Quantitative Results (Simulated)}
Table~\ref{tab:results} reports the primary outcomes. ClearSight reduced mean task completion time from 80.7\,s to 65.2\,s, a 19.2\% reduction ($t(23)=-5.56$, $p<.001$, $d_z=1.14$), and the error rate from 18.9\% to 10.3\% ($t(23)=-2.90$, Holm $p=.016$, $d_z=0.59$), supporting H1. SUS rose from 52.1, below the common benchmark of 68, to 74.5 ($t(23)=5.82$, $p<.001$, $d_z=1.19$), and raw NASA-TLX fell from 46.8 to 33.2 ($t(23)=-5.50$, $p<.001$, $d_z=1.12$), supporting H2. Unsafe acceptance of injected errors fell from 54.2\% to 27.1\%; because these differences were not normally distributed (Shapiro--Wilk $p=.01$), the Wilcoxon test is primary ($p=.012$), supporting H3. Wilcoxon tests agreed with every $t$-test (all $p\le.017$).

\begin{table}[t]
\caption{Primary Outcomes, Simulated Data ($N=24$, Paired, $df=23$)}
\label{tab:results}
\centering
\footnotesize
\setlength{\tabcolsep}{3pt}
\begin{tabular}{@{}L{1.7cm}ccccc@{}}
\toprule
\textbf{Measure} & \textbf{Baseline} & \textbf{ClearSight} & $\boldsymbol{t}$ & $\boldsymbol{p_{\mathrm{Holm}}}$ & $\boldsymbol{d_z}$ \\
 & $M$ ($SD$) & $M$ ($SD$) & & & \\
\midrule
Time (s) & 80.7 (11.0) & 65.2 (11.5) & $-5.56$ & $<.001$ & 1.14 \\
Error rate (\%) & 18.9 (11.7) & 10.3 (8.1) & $-2.90$ & .016 & 0.59 \\
Unsafe accept.\ (\%) & 54.2 (32.7) & 27.1 (29.4) & $-2.85$ & .016 & 0.58 \\
SUS & 52.1 (18.8) & 74.5 (11.7) & 5.82 & $<.001$ & 1.19 \\
NASA-TLX & 46.8 (9.5) & 33.2 (8.8) & $-5.50$ & $<.001$ & 1.12 \\
\bottomrule
\end{tabular}
\end{table}

Among the NASA-TLX subscales (Table~\ref{tab:tlx}), the largest reductions were in performance (lower scores mean better self-rated performance), effort, mental demand and frustration; physical demand did not change, as expected for a cognitive task. Per-task analyses showed significant time savings for reading the medication label (T1, $d_z=0.92$), finding keys (T2, $d_z=1.06$) and reading the grocery expiry date (T4, $d_z=0.91$), but not for the crossing decision (T3, $p=.114$) or the meeting room (T5, $p=.054$). The order effect and its interaction with interface were not significant ($F(1,22)=0.22$, $p=.646$ and $F(1,22)=1.35$, $p=.257$). Totally blind participants saved 22.6\% of their time and low-vision participants 13.3\%, a non-significant difference (Welch $t=1.54$, $p=.137$).

\begin{table}[t]
\caption{NASA-TLX Subscales, Simulated Data (0--100, Lower Is Better)}
\label{tab:tlx}
\centering
\footnotesize
\begin{tabular}{@{}L{2.2cm}cccc@{}}
\toprule
\textbf{Subscale} & \textbf{Baseline} & \textbf{ClearSight} & $\boldsymbol{p}$ & $\boldsymbol{d_z}$ \\
\midrule
Mental demand & 62.3 & 47.1 & .001 & 0.76 \\
Physical demand & 15.6 & 17.9 & .540 & 0.13 \\
Temporal demand & 49.8 & 40.0 & .022 & 0.50 \\
Performance & 42.5 & 22.3 & $<.001$ & 1.28 \\
Effort & 58.3 & 39.6 & $<.001$ & 1.19 \\
Frustration & 52.3 & 32.5 & $<.001$ & 0.97 \\
\bottomrule
\end{tabular}
\end{table}

\subsection{Qualitative Insights (Planned Coding Frame)}
The interview analysis is organized around six themes, illustrated here with the simulated dataset. \textit{Knowing when not to trust:} confidence labels changed when participants verified rather than whether they trusted the tool overall, replacing all-or-nothing trust with targeted checking. \textit{Asking for what I need:} intent chips and visible inference reduced re-prompting, and seeing the inferred intent reassured participants that the system had understood them. \textit{Control over detail:} Glance-first answers suited time pressure, and Explore was used mainly for unfamiliar scenes. \textit{The cost of verifying:} verification added steps; participants wanted it automatic for safety-critical intents such as medication and crossing, and optional elsewhere. \textit{Spatial language:} clock direction with distance was immediately actionable for most, while a minority preferred left and right with metres or steps. \textit{Concerns:} participants worried about over-reliance on High labels, found earcons tiring over long use, and asked for Urdu output.

\subsection{Discussion}
The simulated pattern illustrates the mechanism ClearSight is designed to test. Per-claim uncertainty turns verification from a costly, global decision into a cheap, local one, which should lower both error acceptance and workload at the same time; this addresses the trust problem documented in \cite{gonzalez2024scene,adnin2024king}. Intent-first, layered answers address the targeting failures reported in \cite{xie2025beyond} and carry the structured-exploration benefits of \cite{gorniak2024vizability,ning2024spica} into live camera use. The smaller effects for T3 and T5 are plausible: crossing decisions depend on a single salient signal that even the baseline describes, and social scenes benefit less from verification. If real data reproduce this pattern, it would suggest that uncertainty interfaces matter most for dense text and occluded objects, where LMM errors are both likely and consequential.

\section{Limitations and Future Work}
First and most important, the results reported here are simulated; the protocol must be run with BLV participants before any empirical claim can be made. Second, perception outputs in the prototype are scripted so that conditions are perfectly matched; a deployed system depends on how well model confidence is calibrated, and miscalibrated High labels could increase over-reliance. Third, the lab setting, laptop apparatus and staged scenes limit ecological validity compared with diary or field studies \cite{gonzalez2024scene}; a mobile build tested in participants' homes and streets is needed. Fourth, the planned sample is English-speaking and drawn from one city; future work should support Urdu and other regional scripts and languages and include older adults and people with additional disabilities. Future work will also calibrate confidence thresholds empirically, make verification automatic for safety-critical intents, personalize spatial language, combine ClearSight's uncertainty layer with live description streams such as WorldScribe \cite{chang2024worldscribe}, and run a longitudinal deployment to study how reliance evolves over weeks.

\section{Conclusion}
LMM-based visual assistants give BLV people unprecedented access to visual information, but their interfaces hide what users most need to know: whether an answer is reliable and whether it serves their goal. Drawing on six recent papers, we identified four gaps and designed ClearSight, which combines visible intent, per-claim confidence with one-step verification, and layered spatial answers, and which has evaluation built in. A simulated run of our within-subjects protocol shows how the study will test whether these features make users faster, more accurate and less likely to accept AI errors. We release the prototype, design specification and analysis pipeline so that the protocol can be run with real participants.

\begin{thebibliography}{6}

\bibitem{gonzalez2024scene}
R.~E. Gonzalez Penuela, J.~Collins, C.~Bennett, and S.~Azenkot, ``Investigating use cases of AI-powered scene description applications for blind and low vision people,'' in \emph{Proc. CHI Conf. Human Factors in Computing Systems (CHI '24)}, Honolulu, HI, USA, 2024, pp. 1--21, doi: 10.1145/3613904.3642211.

\bibitem{adnin2024king}
R.~Adnin and M.~Das, ```I look at it as the king of knowledge': How blind people use and understand generative AI tools,'' in \emph{Proc. 26th Int. ACM SIGACCESS Conf. Computers and Accessibility (ASSETS '24)}, St. John's, NL, Canada, 2024, pp. 1--14, doi: 10.1145/3663548.3675631.

\bibitem{xie2025beyond}
J.~Xie, R.~Yu, H.~Zhang, S.~M. Billah, S.~Lee, and J.~M. Carroll, ``Beyond visual perception: Insights from smartphone interaction of visually impaired users with large multimodal models,'' in \emph{Proc. CHI Conf. Human Factors in Computing Systems (CHI '25)}, Yokohama, Japan, 2025, pp. 1--17, doi: 10.1145/3706598.3714210.

\bibitem{chang2024worldscribe}
R.-C. Chang, Y.~Liu, and A.~Guo, ``WorldScribe: Towards context-aware live visual descriptions,'' in \emph{Proc. 37th Annu. ACM Symp. User Interface Software and Technology (UIST '24)}, Pittsburgh, PA, USA, 2024, pp. 1--18, doi: 10.1145/3654777.3676375.

\bibitem{gorniak2024vizability}
J.~Gorniak, Y.~Kim, D.~Wei, and N.~W. Kim, ``VizAbility: Enhancing chart accessibility with LLM-based conversational interaction,'' in \emph{Proc. 37th Annu. ACM Symp. User Interface Software and Technology (UIST '24)}, Pittsburgh, PA, USA, 2024, pp. 1--19, doi: 10.1145/3654777.3676414.

\bibitem{ning2024spica}
Z.~Ning, B.~L. Wimer, K.~Jiang, K.~Chen, J.~Ban, Y.~Tian, Y.~Zhao, and T.~J.-J. Li, ``SPICA: Interactive video content exploration through augmented audio descriptions for blind or low-vision viewers,'' in \emph{Proc. CHI Conf. Human Factors in Computing Systems (CHI '24)}, Honolulu, HI, USA, 2024, pp. 1--18, doi: 10.1145/3613904.3642632.

\end{thebibliography}

\end{document}
```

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
