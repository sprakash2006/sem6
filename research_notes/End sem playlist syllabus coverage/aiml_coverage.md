# AIML (Artificial Intelligence & Machine Learning) – VIT Pune syllabus vs. current lecture playlist: end-sem theory coverage audit

Scope: course id `aiml` in `C:\Users\praka\AX-----Projects-----XA\endsem-academy\courses.js` (modules aiml-u1 … aiml-u6). Lecture numbers below are 1-based positions inside each module's `lectures` array, in file order. Research date: 2026-11-29.

## What is the official VIT Pune syllabus for this AIML course?

### Takeaway
The exact syllabus was found. It is **"CSXXXX :: Artificial Intelligence and Machine Learning"**, a PCC (programme core) course in **T.Y. B.Tech Computer Engineering, Semester VI, AY 2026-27**. It is in "Structure & Syllabus, B.Tech (Computer Engineering), With Effect from Academic Year 2026-27" (version V4), pages 82–84. Its six unit titles match the six module titles in courses.js word for word. The same semester also has "Cryptography and Network Security", which is the next course in courses.js. That confirms this is the student's course.

### Cited Findings
- Source document: "Structure & Syllabus B.Tech. (Computer Engineering) With Effect from Academic Year 2026-27", prepared by the Board of Studies in Computer Engineering — [VIT Computer Engg TY/Final Year Syllabus 2026-27 V4](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf). I checked that the PDF I analysed is this file: both are 3,664,036 bytes. An earlier V3 is also online — [V3](https://www.vit.edu/computer/wp-content/uploads/2026/08/Syllabus-TY-Final-Year-BTech-2026-27_V3.pdf). I did not diff V3 against V4.
- Course structure, Sem VI: "S1 PCC: Artificial Intelligence and Machine Learning". Teaching scheme is Th 3, Lab 2, Tut 0. Exam scheme is ESE 40%, Lab+CVV 60%, Total 100, 4 credits. The same table lists S2 "PCC: Cryptography and Network Security" — [V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)
- Prerequisites: programming (C/C++/Java/Python), Data Structures, DAA, Mathematical Foundations of CS. Course outcomes CO1–CO6 map one-to-one to Units 1–6 (agents/problem formulation; search and game playing; supervised models and their evaluation; unsupervised/clustering; time-series modelling and forecasting; ANN design) — [V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)
- **Official unit text (verbatim, from the V4 PDF, p. 83)** — [V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf):
  - **Unit 1: Fundamentals of Artificial Intelligence (6 h)**. Introduction: AI Representation, Non-AI & AI Techniques, Representation of Knowledge, Knowledge Base Systems, State Space Search, Production Systems, Problem Characteristics, Turing Test. Environments: the nature of environments, PEAS. Intelligent Agents: types of agents – simple reflex, model based, goal based, utility agents. Formulation of problems: e.g. Tic-Tac-Toe Game, Water-Jar problem, Missionaries and Cannibals, Vacuum World, N-Queens, Sudoku, 8-Puzzle, Maze, Route-Finding, etc.
  - **Unit 2: Problem Solving & Search Techniques (9 h)**. Uninformed: DFS, BFS, Depth Limited Search, IDDFS, Bidirectional Search, Comparison of Uninformed search strategies. Informed: Hill Climbing, Best First Search, A* Algorithm. Game playing: Minimax Search, Alpha-Beta Cut-offs.
  - **Unit 3: Supervised Learning (10 h)**. Basics of ML: supervised, unsupervised, reinforcement learning. Algorithms: Linear regression, logistic regression, k-NN, decision trees, SVM (conceptual). Ensembles: bagging, boosting. Model evaluation: train-test split, cross-validation. Metrics: Accuracy, Precision, Recall, F1, ROC. Overfitting, underfitting and basic techniques to eliminate them; bias-variance trade-off.
  - **Unit 4: Unsupervised Learning (5 h)**. Clustering: K-means, hierarchical clustering. Dimensionality reduction: PCA (intro). Model evaluation.
  - **Unit 5: Time Series Analysis and Forecasting (5 h)**. Sequential vs time series analysis, ARMA, ARIMA, SARIMA, model evaluation.
  - **Unit 6: Introduction to Neural Networks (7 h)**. Perceptron and basic neural networks, basics of hyperparameters, types of activation functions, types of optimizers, feedforward and backpropagation neural networks, model evaluation.
- Lab list (relevant to the later C++ work): (1) BFS/DFS for Water-Jar and Missionaries & Cannibals in C/C++/Java. (2) Best First and A* for 8-Puzzle and Route-Finding in C/C++/Java. (3) k-NN in C/C++/Java, "No use of readymade k-NN model". (4) Decision Tree with hyperparameter tuning (Python). (5) Ensemble of at least 5 models (Python). (6) k-means in C/C++/Java, "No use of readymade k-means model". (7) Time-series models (Python). (8) Neural network models (Python) — [V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)
- Other VIT AI/ML syllabi that are **not** this course, for context only. The B.Tech AI&DS 2026-27 "AI3201 Artificial Intelligence" uses the same Unit 1 wording plus Generate & Test, AO*, Tabu, CSP, Means-Ends Analysis, Quiescence, Local search/GA/ACO/PSO, Planning and NLP. Its separate ML course covers Find-S, Naive Bayes, K-Medoids, DBSCAN, Apriori, HMM, SVD, RL and Q-learning. The CSE-AIML AI course (AY 2025-26) also uses Unit 1 "Fundamentals of Artificial Intelligence", followed by Logical agents, PROLOG and Planning — [CSE-AIML Syllabus AY 25-26](https://www.vit.edu/CSE-AI-ML/wp-content/uploads/2025/09/AIML-Syllabus_CSE_AIML_AY-25_26_Ver-3.0-_F.docx-3.pdf). The 2018-19 Computer Engg syllabus had a separate "Introduction to Time Series Analysis and Forecasting" course (moving averages, exponential smoothing, regression-based forecasting) — [Comp Syllabus 2018-19](https://www.vit.edu/computer/wp-content/uploads/2024/04/Comp_Syllabus_AY2018_19.pdf)

### Inferences
- The unit and topic wording of the current playlist (e.g., U1 has PEAS, the four agent types, tic-tac-toe, water jug, M&C, N-queens, 8-puzzle) follows this Computer Engineering 2026-27 syllabus very closely. The playlist was almost certainly built from it.
- The theory ESE is only 40% of the course, but it is the only written exam. Questions will come from the six units above, worth roughly 6–10 hours each. Topics outside this list, such as AO*, Naive Bayes, DBSCAN, exponential smoothing and McCulloch-Pitts, are **not in the official CE syllabus**. Below they are marked OPTIONAL: useful background, low exam priority.

### Gaps
- The syllabus does not publish an ESE question-paper pattern (number of questions, unit weightage). There were no VIT CE AIML past papers to check which numericals actually get asked, because this is a new AY 2026-27 course. The list of "commonly asked numericals" below comes from typical exam practice for these topics, not from VIT papers.
- The Text Books and Reference Books section for this course was not extracted, so the course's prescribed textbooks are not recorded here.

## For each subtopic: which existing lecture covers it, and how well? (unit-by-unit audit)

### Takeaway
Most of the syllabus is covered. U1, U2 and U3 have broad topic coverage. U4, U5 and U6 cover every listed topic but are thin on **worked numericals**. The main gaps are worked numericals for linear regression, ID3 entropy, k-means, backpropagation and perceptron weight updates, plus solved A*, minimax and alpha-beta trees. Smaller conceptual gaps are regularisation ("techniques to eliminate overfitting"), knowledge-base systems, and the Sudoku, maze and route-finding formulations. Coverage ratings are my judgement from lecture titles, channels and durations. I did not watch the videos.

### Cited Findings
(Syllabus topics are from the [V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf). Lecture data is from the local `courses.js`.)

#### Unit 1 – Fundamentals of AI (aiml-u1, 19 lectures)
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| AI representation / what is AI | aiml-u1 #1 "Lec-3: What is Artificial Intelligence…" (Gate Smashers) | Full |
| Non-AI & AI techniques | #2 "AI L 8 \| AI Technique…" (Dopamine, 5:35) | Partial. Covers AI technique. The classic Rich & Knight non-AI vs AI tic-tac-toe comparison is probably only touched. |
| Representation of knowledge | #4 "Lec-26: Knowledge Representation and Reasoning \| Logic, Semantic Net, Frames" | Full |
| Knowledge Base Systems | #4 (indirect) | Partial/Missing. No dedicated KBS/expert-system-architecture lecture. |
| State space search | #5 "Lec-4: What is State Space Search" | Full |
| Production systems, problem characteristics | #6 "Problem Formulation in AI \| Production Systems, Control Strategies & Problem Characteristics" (Prof. Rahul Jain) | Full |
| Turing test | #3 "L12: Turing Test…" (Easy Engineering Classes) | Full |
| Nature of environments, PEAS | #7 "The Nature of Task Environment (PEAS…)" (Dr. Dafda) | Full |
| Agent types (simple reflex, model-based, goal, utility) | #8–#12 (Gate Smashers Lec-28 to Lec-32) | Full |
| Formulation: Tic-Tac-Toe | #14 | Full |
| Water-Jar | #15 | Full |
| Missionaries & Cannibals | #16 | Full |
| Vacuum world | #13 "Toy problems/vacuum world/8-puzzle/8-queens" | Full |
| N-Queens | #17 "L40: N Queen Problem", #13 | Full |
| 8-Puzzle | #18 "Lec-14: 8-Puzzle … without Heuristic", #13 | Full |
| Sudoku, Maze, Route-finding | none (#19 CSP touches Sudoku-type problems indirectly) | Missing (minor) |
| (Not in CE syllabus) CSP | #19 "Lec-39: What is Constraint Satisfaction" | Off-syllabus, low value |

**Essence verdict U1: covered.** It is a descriptive unit, and the definitions, agent diagrams, PEAS and the classic formulations are all there. The only real hole is "Knowledge Base Systems". Route-finding comes up again as a worked graph in A* problems, which the U2 additions cover.

#### Unit 2 – Problem Solving & Search (aiml-u2, 18 lectures)
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| Uninformed vs informed (overview) | #1 Lec-5, #2 Lec-6 | Full |
| BFS | #3 Lec-7 | Full (with example) |
| DFS | #4 Lec-8 | Full (with example) |
| Depth Limited Search | #10 Lec-12 | Full (misplaced: it sits after the heuristic lectures) |
| IDDFS | #6 Lec-13 | Full |
| Bidirectional | #7 Lec-10 | Full |
| Comparison of uninformed strategies | #5 Lec-9 (BFS/DFS time and space only) | Partial. No single table comparing completeness, optimality and time/space for BFS/DFS/DLS/IDDFS/Bidirectional (and UCS). |
| Heuristics | #8 Lec-15, #11 Lec-16 (8-puzzle with heuristic) | Full |
| Best First Search | #12 Lec-11 | Full |
| Hill Climbing | #13 Lec-19 | Full |
| A* | #14 Lec-20, #15 Lec-21 (admissibility) | Full concept. One worked example. A second exam-style numerical is recommended. |
| Minimax | #16 Lec-23, #17 Lec-24 | Full concept. Add a solved-tree numerical. |
| Alpha-beta cut-offs | #18 Lec-25 (16:21) | Full. One extra solved tree recommended. |
| Duplicate | #9 "Lec-14: 8-Puzzle … without Heuristic" (`_CrEYrcImv0`) | Duplicate of aiml-u1 #18 |

**Essence verdict U2: covered.** Every official topic is present. Gaps are practice depth (more A*, minimax and alpha-beta numericals) and a consolidated comparison of uninformed strategies. Order should be BFS → DFS → DLS → IDDFS → Bidirectional → comparison → heuristic → Best-first → A* → Hill climbing → game playing.

#### Unit 3 – Supervised Learning (aiml-u3, 28 lectures)
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| ML basics; supervised/unsupervised/RL | #1 (5 Min Engg intro), #2 Gate Smashers Lec-37 | Full |
| Linear regression | #3 (14:20), #4 | Partial. Concept only. No least-squares slope/intercept numerical, no cost function / gradient-descent derivation. |
| Logistic regression | #4, #5 (with Python) | Partial/Full. Sigmoid and decision boundary covered. Log-loss is likely brief. |
| k-NN | #6 (solved example), #7 (choosing K) | Full |
| Decision trees | #8, #9 (5 Min Engg Part 1/2, DMW-style) | Partial. No full ID3 entropy/information-gain worked numerical. Gini/CART not covered. |
| SVM (conceptual) | #10, #11, #12 (kernel) | Full (the syllabus asks only for the concept) |
| Ensembles: bagging, boosting | #13, #14, #15, #16 (Random Forest) | Full. AdaBoost weight-update mechanics are optional depth. |
| Train-test split | #17, #18 | Full |
| Cross-validation | #19 (K-fold), #20 (LOO/LPO) | Full |
| Accuracy, Precision, Recall, F1 | #21, #22, #23 | Full (with solved example) |
| ROC (/AUC) | #24, #25 | Full |
| Overfitting/underfitting | #26 | Partial. "Basic techniques to eliminate those issues" (regularisation L1/L2, more data, early stopping, pruning) is not separately covered. |
| Bias-variance trade-off | #27, #28 | Full |

**Essence verdict U3: mostly covered.** All topics are present, but the numerical side is weak. Linear regression (least-squares fitting) and decision-tree ID3 entropy/IG are the two most likely numericals and both need dedicated solved examples. Regularisation is needed for the "eliminate overfitting" clause.

#### Unit 4 – Unsupervised Learning (aiml-u4, 8 lectures)
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| K-means | #1 (5 Min Engg, 7:25) | Partial. A short example. A full multi-iteration Euclidean-distance numerical is recommended. |
| Hierarchical clustering | #2 (agglomerative vs divisive), #3, #4 (single linkage solved, 2 parts) | Partial/Full. Single linkage solved. Complete and average linkage are missing, and exams often ask for "complete-link dendrogram". |
| PCA (intro) | #5, #6 (solved example) | Full (more than the "intro" the syllabus asks for) |
| Model evaluation (clustering) | #7 (Elbow + Silhouette solved, Mahesh Huddar), #8 (Silhouette intro) | Full |

**Essence verdict U4: covered**, with a small gap in numerical depth (k-means iterations, complete/average linkage).

#### Unit 5 – Time Series Analysis & Forecasting (aiml-u5, 8 lectures)
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| Sequential vs time series analysis | #8 "Time Series Kya hota hai" (5 Min Engg), #1, #2 (Tech Classes) | Partial. Defines time series and its data. The explicit "sequential vs time-series analysis" comparison is not a dedicated topic in any video title. |
| Components / decomposition (trend, seasonality, cyclic, irregular) – prerequisite | #1/#2 (likely touched) | Partial |
| Stationarity, differencing (prerequisites for ARIMA) | #3, #4 | Full (#4 is 17:43 and Python-heavy) |
| ACF / PACF (order selection for AR/MA) | #5 | Full |
| ARMA, ARIMA, SARIMA | #6 "All Forecasting Models in ONE Video \| AR \| MA \| ARMA \| ARIMA \| SARIMA…" (32:48) | Full, but compressed into one long video that also covers VAR/VMA/VARIMA, which are off-syllabus |
| Model evaluation (MAE, MAPE, MSE, RMSE, AIC, BIC) | #7 | Full |
| (Not in CE syllabus) Moving average and exponential smoothing | none | Missing (OPTIONAL, but a common short numerical in forecasting exams) |

**Essence verdict U5: covered, thinly.** The syllabus only lists ARMA, ARIMA, SARIMA and evaluation, and these are present. The intro video (#8) should come first. Decomposition, MA and exponential-smoothing additions help the student answer "explain components / forecasting methods" questions.

#### Unit 6 – Introduction to Neural Networks (aiml-u6, 18 lectures)
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| Basic neural networks (biological vs artificial neuron) | #1 Gate Smashers Lec-35 | Full |
| Perceptron | #2 Krish Naik "What Is Perceptron" (22:56) | Partial/Full. Concept covered. A worked perceptron-learning-rule numerical (AND gate) and linear separability/XOR are missing. |
| Feedforward networks | #3 (3:54), #4 Krish Naik forward propagation | Full |
| Backpropagation | #5 (weight-update formula), #6 (chain rule) | Partial. Derivation covered, but no worked numerical weight update, which is the classic exam question. |
| Basics of hyperparameters | #16 (epochs, batch size, iterations), #14 (learning rate inside gradient descent) | Partial. No overview of hidden layers/neurons/learning rate/epochs as "hyperparameters". |
| Types of activation functions | #7–#12 (Gate Smashers) | Full (very thorough) |
| Types of optimizers | #14 (gradient descent, Gate Smashers), #15 (SGD/Adam/RMSprop, Piyush Z, 6:58) | Partial/Full. #15 is short and from a less-established channel. |
| Loss functions | #13 | Full |
| Model evaluation | #17 (confusion matrix), #18 (overfitting) | Full via duplicates of aiml-u3 #21 and #26 |

**Essence verdict U6: covered conceptually.** The numericals are missing: perceptron weight updates and a backprop forward-plus-backward pass with numbers.

### Inferences
- Numerical types and whether the lectures have worked examples:
  - A*: yes (U2 #14), a single example.
  - Minimax / alpha-beta: yes (U2 #17, #18).
  - Decision tree entropy / ID3: weak (U3 #8–#9). Add one.
  - Naive Bayes: absent, and **not in the CE syllabus** (OPTIONAL).
  - KNN: yes (U3 #6).
  - k-means: short (U4 #1). Add one.
  - Hierarchical single link: yes (U4 #3–#4).
  - PCA: yes (U4 #6).
  - Linear regression least squares: absent. Add.
  - Confusion matrix / precision / recall / F1: yes (U3 #21).
  - ARIMA: conceptual only (U5 #6). The syllabus does not demand hand calculation.
  - Moving average / exponential smoothing: absent (OPTIONAL).
  - Perceptron learning rule: absent. Add.
  - Backprop numerical: absent. Add.

### Gaps
- I did not watch the videos, so "Partial" ratings for U3 #8–#9 (decision tree) and U5 #1–#2 (components) are inferred from titles and durations. A 5 Minutes Engineering decision-tree video may include an IG calculation.
- No verified video specifically titled "sequential vs time series analysis" was found. The existing U5 #8 and #1 are the best available.
- No verified dedicated video was found for "Knowledge Base Systems" or for the Sudoku/maze/route-finding formulations. These are low exam weight.

## Are any existing lectures off-topic, duplicated, or low-value for the exam?

### Takeaway
There are three exact duplicates and a few off-syllabus or low-value items. Nothing is badly off-topic. The bigger structural issue is ordering in U2 and U5.

### Cited Findings (all from local courses.js, judged against the [V4 syllabus](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf))
- **Duplicate:** `_CrEYrcImv0` "Lec-14: 8-Puzzle Problem … without Heuristic" appears as aiml-u1 #18 and aiml-u2 #9. Keep it in U1 (formulation) and drop it from U2, or the reverse.
- **Duplicate:** `AyP85ocS-8Y` "Confusion Matrix…" is aiml-u3 #21 and aiml-u6 #17.
- **Duplicate:** `ICCA3-7a5bw` "Overfitting and Underfitting…" is aiml-u3 #26 and aiml-u6 #18. These two are defensible as "model evaluation" for U6 but add no new content.
- **Off-syllabus for the CE course:** aiml-u1 #19 "Lec-39: What is Constraint Satisfaction (CSP)". CSP is in the AI&DS AI course, not CE AIML. It is low value but tangentially useful for Sudoku/N-queens formulation.
- **Partly off-syllabus:** aiml-u5 #6 also covers VAR/VMA/VARIMA. aiml-u5 #4 (17:43) is heavily Python-oriented, which is lower value for a theory paper.
- **Low-authority or thin:** aiml-u6 #15 "Deep Learning Optimizers Explained in Hindi | SGD, Adam, RMSprop" (Piyush Z, 6:58). aiml-u6 #3 "Feed Forward Network…" (3:54) is very short but is backed up by #4.
- **Ordering:** in U2, DLS (#10) and 8-puzzle-without-heuristic (#9) come after "What is Heuristic" (#8). Best-First (#12, Lec-11) comes after Lec-16. In U5, the intro "Time Series Kya hota hai" (#8) should be #1.

### Inferences
- Removing the three duplicates and the CSP video saves about 35 minutes with no loss of syllabus coverage.

### Gaps
- None material.

## Which ML algorithms in this syllabus need implementing from scratch in C++?

### Takeaway
The list below follows the official syllabus. The lab already mandates C/C++/Java, with no ready-made models, for the search algorithms, k-NN and k-means.

### Cited Findings
- The lab mandates from-scratch C/C++/Java for BFS/DFS, Best-First/A*, k-NN and k-means ("No use of readymade … model") — [V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)

### Inferences
List of algorithms in the syllabus, for the C++ implementation track:
- **U2 (AI search, also lab-mandated in C/C++):** BFS, DFS, Depth-Limited Search, IDDFS, Bidirectional search, Greedy Best-First, A*, Hill Climbing, Minimax, Alpha-Beta pruning.
- **U3 Supervised:** Linear Regression (closed-form OLS and gradient descent), Logistic Regression (gradient descent on log-loss), k-NN classifier, Decision Tree (ID3 entropy/IG; optionally CART/Gini), linear SVM (conceptual in the syllabus; implement via hinge loss + SGD or simplified SMO), Bagging, Random Forest, Boosting (AdaBoost). Evaluation utilities: train-test split, k-fold cross-validation, confusion matrix, accuracy, precision, recall, F1, ROC/AUC. Optional: L1/L2-regularised regression.
- **U4 Unsupervised:** K-means (plus elbow/WCSS), Agglomerative hierarchical clustering (single, complete, average linkage), PCA (covariance plus eigen-decomposition, e.g. power iteration or Jacobi), Silhouette coefficient.
- **U5 Time series:** Differencing/stationarity transforms, ACF/PACF, AR, MA, ARMA, ARIMA, SARIMA (fitting via least squares / Yule-Walker), forecast metrics (MAE, MSE, RMSE, MAPE; AIC/BIC).
- **U6 Neural networks:** Perceptron (learning rule), multi-layer feed-forward network with backpropagation, activation functions (sigmoid, tanh, ReLU, Leaky ReLU, softmax), loss functions (MSE, cross-entropy), optimizers (batch/mini-batch/SGD, momentum, RMSprop, Adam), epoch/batch training loop.

### Gaps
- C++ resources are out of scope for these notes; another researcher covers them.

## Recommended YouTube additions to fill gaps (all verified via YouTube oEmbed on 2026-11-29)

### Takeaway
44 candidate videos were fetched through `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ID`, and all returned a title and author. The table uses the exact returned `title` and `author_name`. **CORE** marks a gap in an official syllabus subtopic or its standard numerical. **OPTIONAL** marks a topic outside the CE syllabus or extra practice.

### Cited Findings
- Each video's title and channel were confirmed with the YouTube oEmbed endpoint, e.g. [oEmbed for tUoUdOdTkRw](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=tUoUdOdTkRw). The same URL pattern was used for every id in the table.
- Candidate IDs were found through YouTube search results pages ([example query](https://www.youtube.com/results?search_query=backpropagation+solved+numerical+example+Mahesh+Huddar)).
- Two oEmbed titles contain an en dash (–). The console showed it as an unprintable character, so the dash is my reconstruction: `QcPycBZomac` ("Linear Regression Algorithm – Solved…") and `-rxxIeYcZzU` ("McCulloch–Pitts"). Re-check those two strings if exact matching matters.
- The oEmbed title for `9hU2RZ_Y3DA` is "Lec-37: Ridge and Lasso Regression | Machine Learning". The search page showed it without the "Lec-37:" prefix. The oEmbed form is used below.

### Inferences
- Priority order if time is short:
  - U3: linear regression numerical → ID3 numerical → regularisation.
  - U6: backprop numerical → perceptron rule → XOR/linear separability.
  - U4: k-means numerical → complete linkage.
  - U2: A* / minimax / alpha-beta solved examples.
  - U5: decomposition and MA/exponential smoothing.
- Multiple rows with the same `insert_after_lecture_number` should be inserted in the order listed.

### Gaps
- No verified video was found for "sequential vs time-series analysis", "Knowledge Base Systems", "hyperparameters overview" or the Sudoku/maze/route-finding formulations. Route-finding is effectively covered by the A* solved example.

### Machine-readable insertion table
(Pipe characters inside titles are escaped as `\|`. insert_after_lecture_number is the 1-based position in the current module array. Use 0 to insert at the start.)

| module_id | insert_after_lecture_number | video_id | exact_title | channel | gap_it_fills |
|---|---|---|---|---|---|
| aiml-u2 | 5 | w5Xawyfrf0s | Introduction to Uniform Cost Search (UCS) \| Artificial Intelligence | Gate Smashers | OPTIONAL: UCS, completes the "comparison of uninformed strategies" (UCS not explicitly in CE syllabus) |
| aiml-u2 | 12 | h-AfcPvpld4 | Lec-17: Generate and Test Search in Artificial Intelligence with Examples \| Heuristic Search | Gate Smashers | OPTIONAL: Generate & Test (in VIT AI&DS/CSE-AIML AI syllabi, not CE) |
| aiml-u2 | 13 | ct9rpyxbgaE | L32: Simulated Annealing in Artificial Intelligence \| Difference Hill Climbing & Simulated Annealing | Easy Engineering Classes | OPTIONAL: hill-climbing limitations and the simulated-annealing remedy |
| aiml-u2 | 15 | lusRf5v-TI0 | A* Search \| A Star Search algorithm Solved Example in Artificial Intelligence by Magesh Huddar | Mahesh Huddar | CORE: extra exam-style A* numerical (route-finding graph, f=g+h table) |
| aiml-u2 | 15 | u_TE42-uWD0 | Lec-22: AO* algorithm in AI (artificial intelligence) in HINDI \| AO* algorithm with example | Gate Smashers | OPTIONAL: AO* / AND-OR graphs (not in CE syllabus) |
| aiml-u2 | 15 | HahoNumgTCU | Means Ends Analysis Search Technique Solved Example Artificial Intelligence by Dr. Mahesh Huddar | Mahesh Huddar | OPTIONAL: Means-Ends Analysis (not in CE syllabus) |
| aiml-u2 | 17 | tDv7lrklaQE | 1. MiniMax Search Algorithm Solved Example \| Min Max Search Artificial Intelligence by Mahesh Huddar | Mahesh Huddar | CORE: minimax solved game-tree numerical |
| aiml-u2 | 18 | 9D1hVGumxCo | 1. Alpha Beta Pruning (Cutoff) Search Algorithm Solved Example Artificial Intelligence Mahesh Huddar | Mahesh Huddar | CORE: alpha-beta pruning solved tree (which branches are cut) |
| aiml-u3 | 3 | QcPycBZomac | Linear Regression Algorithm – Solved Numerical Example in Machine Learning by Mahesh Huddar | Mahesh Huddar | CORE: least-squares slope/intercept numerical for linear regression |
| aiml-u3 | 3 | _OyKjstWe80 | Multiple Linear Regression Solved Numerical Example in Machine Learning Data Mining by Mahesh Huddar | Mahesh Huddar | OPTIONAL: multiple linear regression numerical |
| aiml-u3 | 4 | sDv4f4s2SB8 | Gradient Descent, Step-by-Step | StatQuest with Josh Starmer | CORE: cost function and gradient-descent fitting of regression (also supports U6 optimizers) |
| aiml-u3 | 4 | Ti7c-Hz7GSM | Regression Metrics \| MSE, MAE & RMSE \| R2 Score & Adjusted R2 Score | CampusX | CORE: evaluation of regression models (MAE/MSE/RMSE/R2) |
| aiml-u3 | 7 | 9sbYn15Y7MI | Naive Bayes Classifier Algorithm Explained with Solved Numerical in Hindi \| Machine Learning Course | 5 Minutes Engineering | OPTIONAL: Naive Bayes numerical (not in CE syllabus; frequently asked elsewhere) |
| aiml-u3 | 9 | coOTEc-0OGw | 1. Decision Tree \| ID3 Algorithm \| Solved Numerical Example \| by Mahesh Huddar | Mahesh Huddar | CORE: ID3 entropy / information-gain full numerical |
| aiml-u3 | 9 | zNYdkpAcP-g | Build Decision Tree using Gini Index Solved Numerical Example Machine Learning by Dr. Mahesh Huddar | Mahesh Huddar | CORE: Gini index / CART split numerical |
| aiml-u3 | 12 | rhz7AGlO5fw | SVM algorithm Find Hyperplane Solved Numerical Example in Machine Learning by Mahesh Huddar | Mahesh Huddar | OPTIONAL: SVM hyperplane numerical (syllabus says "conceptual") |
| aiml-u3 | 15 | LsK-xG1cLYA | AdaBoost, Clearly Explained | StatQuest with Josh Starmer | CORE: boosting mechanics (sample weights, amount of say) |
| aiml-u3 | 26 | 9hU2RZ_Y3DA | Lec-37: Ridge and Lasso Regression \| Machine Learning | Gate Smashers | CORE: regularisation, the "basic techniques to eliminate overfitting" clause |
| aiml-u4 | 1 | KzJORp8bgqs | K Means Clustering Algorithm \| K Means Solved Numerical Example Euclidean Distance by Mahesh Huddar | Mahesh Huddar | CORE: full multi-iteration k-means numerical |
| aiml-u4 | 1 | ChBxx4aR-bY | 1. K-Medoids Clustering Algorithm \| K-Medoids Clustering Solved Example \| K-Medoids by Mahesh Huddar | Mahesh Huddar | OPTIONAL: K-medoids (not in CE syllabus) |
| aiml-u4 | 4 | 0A0wtto9wHU | Complete Linkage Hierarchical Clustering using Agglomerative Method Machine Learning Mahesh Huddar | Mahesh Huddar | CORE: complete-linkage dendrogram numerical |
| aiml-u4 | 4 | bn4gHhwSG68 | Average Linkage Hierarchical Clustering Agglomerative Clustering Solved Example Vidya Mahesh Huddar | Mahesh Huddar | CORE: average-linkage dendrogram numerical |
| aiml-u4 | 4 | gFS_zmgvW_c | DBSCAN Clustering Algorithm with Numerical example | Gate Smashers | OPTIONAL: density-based clustering (not in CE syllabus) |
| aiml-u5 | 0 | lcS0jiNoj6o | Time Series Kya hota hai l Machine Learning | 5 Minutes Engineering | REORDER (existing video, currently #8): move the intro to the start of U5 |
| aiml-u5 | 2 | XXPBcxlJtQk | Classical Time Series Decomposition \| Additive \| Multiplicative \| Trend \| Seasonality \| Residual | Tech Classes | CORE-support: components and decomposition of time series (background for ARIMA/SARIMA seasonality) |
| aiml-u5 | 2 | jqJVOECJUYQ | Moving Average \| Exponential Smoothing \| Weighted Moving Average \| Time Series Analysis \| Part 10 | Tech Classes | OPTIONAL: MA / WMA / exponential smoothing forecasting methods |
| aiml-u5 | 2 | k_HN0wOKDd0 | Forecasting: Exponential Smoothing, MSE | Joshua Emmanuel | OPTIONAL: exponential-smoothing hand numerical with MSE evaluation |
| aiml-u6 | 1 | 5PWHcSRn2W4 | L85: MCP(McCulloch Pitts Neuron Model) \| Artificial Intelligence Lectures(Course) in Hindi | Easy Engineering Classes | OPTIONAL: McCulloch-Pitts neuron (historical basis of the perceptron) |
| aiml-u6 | 2 | zmIzNBMsQYQ | 2  AND GATE  Perceptron Training Rule \| Artificial Neural Networks Machine Learning by Mahesh Huddar | Mahesh Huddar | CORE: perceptron learning-rule weight-update numerical (AND gate) |
| aiml-u6 | 2 | sgaGp6ENSa0 | L92: Linearly Separable Patterns in Context of Linear Separability \| AND, OR, XOR Problem \| AI | Easy Engineering Classes | CORE: linear separability / why a single perceptron cannot do XOR |
| aiml-u6 | 6 | tUoUdOdTkRw | #1 Solved Example Back Propagation Algorithm Multi-Layer Perceptron Network by Dr. Mahesh Huddar | Mahesh Huddar | CORE: backpropagation forward and backward pass numerical with weight updates |
| aiml-u6 | 6 | llfbUEAPCC4 | Tutorial 6- Vanishing Gradient Problem in Multilayered Neural Network- Krish Naik Hindi | Krish Naik Hindi | CORE-support: vanishing gradient (why ReLU over sigmoid; activation-function questions) |

Other verified IDs that were not put in the table (alternates if a primary video is disliked):
- `NiY32wS2UVw` AO Star Search Algorithm | AND OR Graph | Problem Reduction in Artificial Intelligence Mahesh Huddar (Mahesh Huddar)
- `qu7c8eU-aNE` TABU Search Algorithm in AI | VND vs TABU | Characteristics | Example | Artificial Intelligence (T V Nagaraju Technical)
- `O6vwN74aSGY` FIND S Algorithm | Finding A Maximally Specific Hypothesis | Solved Example - 1 by Mahesh Huddar (Mahesh Huddar)
- `XzSlEA4ck2I` 1. Solved Example Naive Bayes Classifier to classify New Instance PlayTennis Example Mahesh Huddar (Mahesh Huddar)
- `2A8AGfxs0D8` 3  Decision Tree | ID3 Algorithm | Solved Numerical Example by Mahesh Huddar (Mahesh Huddar)
- `FosEwkYIGmU` Lec-17: K-medoids Clustering with Numerical Example | Machine Learning (Gate Smashers)
- `IVlfuA4LdrU` Apriori Algorithm ll Generating Association Rules Explained With Example in Hindi (5 Minutes Engineering)
- `gxfqZr7HnNs` Components of Time Series|B.Sc4Sem Statistics|Trend,Seasonal,Cyclical,Irregular #TimeSeries #BScStat (Statistics Perfection)
- `afyhQWYWaGo` Moving Averages (3, 4 & 5 yearly Moving Averages) (Statistics by PJ Sir (Prasanna Joshi))
- `vQCcD0j-vHQ` TSA - Exponential Smoothing - Trend and/or Seasonality (Holt Winters) (theory + R code) (Meerkat Statistics)
- `8h96qjKd1Wk` Least Square Method | Straight line method | Find the trend values using least Square method |part-1 (Arya Anjum)
- `DipOB2H6ick` Forecasting: Weighted Moving Averages, MAD (Joshua Emmanuel)
- `-rxxIeYcZzU` 4. Implement AND function using McCulloch–Pitts neuron | Soft Computing Neural Network Mahesh Huddar (Mahesh Huddar)
- `YVVnBauo7yY` 7. Design a Hebb net to implement logical AND function Soft Computing Machine Learning Mahesh Huddar (Mahesh Huddar)

Suggested removals (not insertions):
- aiml-u2 #9 `_CrEYrcImv0` (duplicate of aiml-u1 #18)
- aiml-u6 #17 `AyP85ocS-8Y` and #18 `ICCA3-7a5bw` (duplicates of aiml-u3 #21 and #26; optional to keep)
- aiml-u1 #19 `AgyCSmDVk5s` CSP (off-syllabus for CE)
