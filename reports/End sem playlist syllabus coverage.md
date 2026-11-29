# Four playlists nearly cover the syllabus

All four End-Sem Academy playlists touch almost every official subtopic. Only two of them, AIML and Image Processing, are exam-ready without changes, and even those two need a short list of worked numericals added. **Cryptography & Network Security (CNS) is the weak one:** its Unit 4 has **no lecture at all on Digital Forensics or Blockchain**, though both are whole blocks of the official syllabus. **AIML** covers every topic as a concept but is missing the standard hand-worked numericals: least-squares regression, ID3 entropy, k-means iterations, the perceptron rule and backpropagation. **Generative AI (MDM)** misses nothing outright, but its time is spent badly. Unit 3 runs about 20.6 hours of video for a 5-hour unit, while Unit 2, the heaviest unit in the syllabus, gets under 2 hours. **Image Processing** misses three topics added in the 2026-27 revision: basics of object recognition, compression ratio, and PSNR. Its Otsu thresholding lecture has no worked example. Three existing lectures will not play inside the app (one in CNS, two in IP), and each subject has duplicates that can be marked optional. About 88 verified YouTube videos fill the gaps; the "add first" lists below keep this to roughly 6–10 per subject. For the AIML C++ track, good from-scratch C++ videos exist for graph search, A*, minimax/alpha-beta, linear regression, k-NN, k-means, the perceptron and the MLP. Random forest, SVM, hierarchical clustering, the time-series models and hill climbing have no C++ video, so for those the student will be porting Python or reading C++ repos. **Method caveat:** every coverage call below was made from lecture titles, durations and channels in the app's `courses.js`. No video was watched. Video IDs were checked with YouTube's oEmbed endpoint on 2026-11-29.

## Verdict per subject at a glance

The percentages are computed from the unit-by-unit tables below. Each official subtopic row scores 1 for Full, 0.5 for Partial and 0 for Missing. "Touched" counts every row that has at least one lecture. Row counts understate whole missing blocks: CNS's two missing blocks, forensics and blockchain, together contain 12 named sub-items.

| Subject (official course) | Rows F / P / M | Weighted coverage | Touched | Biggest gaps |
|---|---|---|---|---|
| **AIML** (PCC, CE Sem VI, 2026-27) | 45 / 15 / 1 | **~86%** | 98% | No worked numericals for linear regression, ID3, k-means, perceptron rule or backprop. No complete/average-linkage dendrogram. No regularisation. Knowledge Base Systems is thin. |
| **CNS** (taught as CS3220 Cyber Security) | 57 / 14 / 5 | **~84%** (U4 ~71%) | 93% | **Digital Forensics and Blockchain have zero lectures.** Cyber ethics, secure coding and ECDH are missing. ECC over Zp, SHA-512 and Kerberos are thin. |
| **Generative AI** (MDM, CE Sem VI, 2026-27) | 26 / 10 / 0 | **~86%** | 100% | VAE variational inference/ELBO, GAN training dynamics, prompt-type taxonomy, deployment challenges. Time is badly misallocated (U3 runs 4.1x its syllabus hours, U2 0.3x). |
| **Image Processing** (CS3053, PEC1, 2026-27) | 42 / 5 / 3 | **~89%** | 94% | Basics of object recognition, compression ratio and PSNR are missing. Otsu has no numerical. JPEG is covered only at pop-science level. HSV conversion is missing. |

The playlist module titles match the official unit titles word for word for AIML, GenAI and IP, which means the playlists were built from these documents. AIML is "Artificial Intelligence and Machine Learning" on pp. 82–84 (unit text p. 83), GenAI is "CSM: GenAI" on pp. 138–141 (unit text p. 139), and IP is "CS3053: Image Processing" on pp. 108–113. All three are in the **Computer Engineering Structure & Syllabus w.e.f. AY 2026-27, V4** ([VIT CE Syllabus 2026-27 V4](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)). CNS is different. Its four module titles match the section headings of **CS3220: Cyber Security**, pp. 103–109 of the **AY 2024-25** CE syllabus. That document also lists Digital Forensics, Cloud, AI-in-security and Blockchain under the last section ([VIT CE Syllabus AY2024-25](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)). No 2025-26 or 2026-27 revision of CS3220 was found, so the student should confirm the current CNS syllabus with the course teacher. The CNS findings depend on that document.

The written exam's weight differs by course and changes how much each gap matters. AIML's ESE is **40%** of a 4-credit course, and Lab + CVV is the other 60% ([V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)). GenAI's ESE is also **40%** (HA 10, MSE 30, CP 20) (same PDF). CNS's written ESE is **60 marks scaled to 30** ([AY2024-25 PDF](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)). For IP, the 2026-27 assessment columns could not be parsed reliably, so the weight of a written theory ESE is unconfirmed. Its predecessor CS4222 (2025-26) had no written ESE, only MCQ plus viva ([VIT CE 2025-26 Ver 3](https://www.vit.edu/computer/wp-content/uploads/2025/12/3.-Syllabus-TY-Final-Year-BTech-2025-26_Ver-3_Dec2025.pdf)). No past question papers exist for any of the four courses: three are new in 2026-27, and none were found for CS3220. "Likely numericals" below follows the textbooks and standard exam practice, not VIT papers.

## AIML covers every concept but skips the numericals

The official AIML syllabus has six units: Fundamentals of AI (6 h), Search (9 h), Supervised Learning (10 h), Unsupervised (5 h), Time Series (5 h) and Neural Networks (7 h) ([V4 PDF, p. 83](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)). The playlist's 99 lectures map onto all six. The pattern is consistent. Concepts come from Gate Smashers, 5 Minutes Engineering and Krish Naik, and are present for nearly every line of the syllabus. Very few of those videos work a numerical end to end. Topics outside the CE syllabus (Naive Bayes, AO\*, DBSCAN, CSP, McCulloch-Pitts, exponential smoothing) are optional below: they appear in VIT's AI&DS and CSE-AIML courses, not this one ([CSE-AIML Syllabus AY 25-26](https://www.vit.edu/CSE-AI-ML/wp-content/uploads/2025/09/AIML-Syllabus_CSE_AIML_AY-25_26_Ver-3.0-_F.docx-3.pdf)).

| Unit (official hours) | Lectures | F / P / M | Missing or partial subtopics | Essence covered? |
|---|---|---|---|---|
| U1 Fundamentals of AI (6 h) | 19 | 13 / 2 / 1 | Knowledge Base Systems: no dedicated lecture, only indirect via #4. Non-AI vs AI techniques: #2 is 5:35 and probably skips the classic tic-tac-toe comparison. Sudoku, Maze and Route-finding formulations are missing (minor; route-finding comes back via A\*). | Yes |
| U2 Problem Solving & Search (9 h) | 18 | 12 / 1 / 0 | No consolidated comparison table of uninformed strategies: #5 covers only BFS/DFS time and space. A\*, minimax and alpha-beta each have only one worked tree. | Yes. Ordering is wrong: DLS (#10) and Best-First (#12) come after the heuristic lectures. |
| U3 Supervised Learning (10 h) | 28 | 9 / 4 / 0 | Linear regression is concept only, with no least-squares slope/intercept or cost/gradient-descent derivation. Logistic regression's log-loss is likely brief. Decision tree has no full ID3 entropy/IG numerical and no Gini/CART. For overfitting, the clause "techniques to eliminate" (L1/L2, early stopping, pruning) is not covered. | Mostly. These are the most likely numericals and they are missing. |
| U4 Unsupervised Learning (5 h) | 8 | 2 / 2 / 0 | K-means has only a 7:25 short example and no multi-iteration numerical. Hierarchical clustering has single linkage solved, but complete and average linkage are missing. | Yes |
| U5 Time Series (5 h) | 8 | 4 / 2 / 0 | Sequential vs time-series analysis has no dedicated treatment. Components/decomposition is only touched. ARMA, ARIMA and SARIMA are crammed into one 32:48 video that also covers off-syllabus VAR/VARIMA. | Thinly |
| U6 Neural Networks (7 h) | 18 | 5 / 4 / 0 | No perceptron-rule numerical (AND gate) and no XOR/linear separability. No backprop numerical forward-plus-backward pass. No overview of hyperparameters. Optimizers rest on #15, a 6:58 video from a small channel. | Conceptually yes |

All lecture mappings above come from `courses.js`, judged against the [V4 syllabus](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf). The notes do not report an oEmbed playability check of AIML's *existing* lectures, so whether any of them are broken is **unknown**. Run the same check used for CNS and IP.

**Duplicates and low-value lectures (mark optional):** `_CrEYrcImv0` (8-Puzzle without heuristic) is aiml-u2 #9 and an exact duplicate of aiml-u1 #18. `AyP85ocS-8Y` (Confusion Matrix) at aiml-u6 #17 duplicates aiml-u3 #21. `ICCA3-7a5bw` (Overfitting/Underfitting) at aiml-u6 #18 duplicates aiml-u3 #26. `AgyCSmDVk5s` (CSP) at aiml-u1 #19 is off-syllabus for CE. aiml-u5 #4 (17:43) is Python-heavy. aiml-u6 #15 (Piyush Z optimizers, 6:58) is thin. Dropping the three duplicates and CSP saves about 35 minutes and loses nothing. Move aiml-u5 #8 `lcS0jiNoj6o` ("Time Series Kya hota hai") to the start of U5.

**AIML: add these first (CORE, all oEmbed-verified).** "After #" uses the *original* `courses.js` positions. Where several rows share a position, insert them in the order listed.

| Priority | Module, after # | Video ID | Exact title | Channel | Fills |
|---|---|---|---|---|---|
| 1 | aiml-u3, 3 | `QcPycBZomac` | Linear Regression Algorithm – Solved Numerical Example in Machine Learning by Mahesh Huddar | Mahesh Huddar | Least-squares numerical (the en dash in the title is reconstructed; re-check if exact match matters) |
| 2 | aiml-u3, 9 | `coOTEc-0OGw` | 1. Decision Tree \| ID3 Algorithm \| Solved Numerical Example \| by Mahesh Huddar | Mahesh Huddar | ID3 entropy and information gain |
| 3 | aiml-u6, 6 | `tUoUdOdTkRw` | #1 Solved Example Back Propagation Algorithm Multi-Layer Perceptron Network by Dr. Mahesh Huddar | Mahesh Huddar | Backprop weight-update numerical |
| 4 | aiml-u6, 2 | `zmIzNBMsQYQ` | 2  AND GATE  Perceptron Training Rule \| Artificial Neural Networks Machine Learning by Mahesh Huddar | Mahesh Huddar | Perceptron learning rule |
| 5 | aiml-u4, 1 | `KzJORp8bgqs` | K Means Clustering Algorithm \| K Means Solved Numerical Example Euclidean Distance by Mahesh Huddar | Mahesh Huddar | Multi-iteration k-means |
| 6 | aiml-u3, 26 | `9hU2RZ_Y3DA` | Lec-37: Ridge and Lasso Regression \| Machine Learning | Gate Smashers | Regularisation ("eliminate overfitting") |
| 7 | aiml-u4, 4 | `0A0wtto9wHU` | Complete Linkage Hierarchical Clustering using Agglomerative Method Machine Learning Mahesh Huddar | Mahesh Huddar | Complete-link dendrogram |
| 8 | aiml-u2, 17 | `tDv7lrklaQE` | 1. MiniMax Search Algorithm Solved Example \| Min Max Search Artificial Intelligence by Mahesh Huddar | Mahesh Huddar | Minimax solved tree |
| 9 | aiml-u2, 18 | `9D1hVGumxCo` | 1. Alpha Beta Pruning (Cutoff) Search Algorithm Solved Example Artificial Intelligence Mahesh Huddar | Mahesh Huddar | Alpha-beta solved tree |
| 10 | aiml-u2, 15 | `lusRf5v-TI0` | A* Search \| A Star Search algorithm Solved Example in Artificial Intelligence by Magesh Huddar | Mahesh Huddar | Second A\* numerical (route-finding) |
| 11 | aiml-u6, 2 | `sgaGp6ENSa0` | L92: Linearly Separable Patterns in Context of Linear Separability \| AND, OR, XOR Problem \| AI | Easy Engineering Classes | XOR / linear separability |
| 12 | aiml-u3, 9 | `zNYdkpAcP-g` | Build Decision Tree using Gini Index Solved Numerical Example Machine Learning by Dr. Mahesh Huddar | Mahesh Huddar | Gini / CART |
| 13 | aiml-u3, 4 | `sDv4f4s2SB8` | Gradient Descent, Step-by-Step | StatQuest with Josh Starmer | Cost function + GD (also supports U6 optimizers) |
| 14 | aiml-u3, 4 | `Ti7c-Hz7GSM` | Regression Metrics \| MSE, MAE & RMSE \| R2 Score & Adjusted R2 Score | CampusX | Regression evaluation |
| 15 | aiml-u3, 15 | `LsK-xG1cLYA` | AdaBoost, Clearly Explained | StatQuest with Josh Starmer | Boosting mechanics |
| 16 | aiml-u4, 4 | `bn4gHhwSG68` | Average Linkage Hierarchical Clustering Agglomerative Clustering Solved Example Vidya Mahesh Huddar | Mahesh Huddar | Average-link dendrogram |
| 17 | aiml-u5, 2 | `XXPBcxlJtQk` | Classical Time Series Decomposition \| Additive \| Multiplicative \| Trend \| Seasonality \| Residual | Tech Classes | Components/decomposition |
| 18 | aiml-u6, 6 | `llfbUEAPCC4` | Tutorial 6- Vanishing Gradient Problem in Multilayered Neural Network- Krish Naik Hindi | Krish Naik Hindi | Vanishing gradient (activation choice) |

Each ID was confirmed with the oEmbed pattern used across the notes, e.g. [oEmbed for tUoUdOdTkRw](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=tUoUdOdTkRw). The optional AIML adds are all verified. U2 has UCS `w5Xawyfrf0s`, Generate & Test `h-AfcPvpld4`, Simulated Annealing `ct9rpyxbgaE`, AO\* `u_TE42-uWD0` and Means-Ends `HahoNumgTCU`. U3 has Multiple LR `_OyKjstWe80`, Naive Bayes `9sbYn15Y7MI` and the SVM hyperplane numerical `rhz7AGlO5fw`. U4 has K-Medoids `ChBxx4aR-bY` and DBSCAN `gFS_zmgvW_c`. U5 has MA/exponential smoothing `jqJVOECJUYQ` and `k_HN0wOKDd0`. U6 has McCulloch-Pitts `5PWHcSRn2W4`. No verified video was found for Knowledge Base Systems, "sequential vs time-series analysis", a hyperparameter overview, or the Sudoku/maze formulations. These are low-weight items to cover from the textbook.

## AIML's C++ track splits into strong and orphaned algorithms

The C++ requirement follows the official syllabus, and the lab already demands part of it. The lab list requires BFS/DFS (Water-Jar, Missionaries & Cannibals), Best-First/A\* (8-Puzzle, Route-Finding), k-NN and k-means **in C/C++/Java with "no use of readymade" models**. Decision trees, ensembles, time series and neural nets are Python labs ([V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)). From-scratch C++ for the syllabus algorithms therefore doubles as lab preparation. The **required algorithms** by unit are as follows.

- **U2:** BFS, DFS, DLS, IDDFS, Bidirectional, Greedy Best-First, A\*, Hill Climbing, Minimax and Alpha-Beta.
- **U3:** Linear Regression (closed-form OLS and gradient descent), Logistic Regression, k-NN, Decision Tree (ID3, optionally CART), linear SVM (hinge-loss SGD), Bagging/Random Forest and AdaBoost. Also the evaluation utilities: train-test split, k-fold CV, confusion matrix, precision/recall/F1 and ROC/AUC.
- **U4:** K-means plus elbow/WCSS, agglomerative clustering (single, complete and average linkage), PCA (covariance plus power-iteration or Jacobi eigen) and Silhouette.
- **U5:** Differencing, ACF/PACF, AR/MA/ARMA/ARIMA/SARIMA fitted via least squares or Yule-Walker, and MAE/MSE/RMSE/MAPE/AIC/BIC.
- **U6:** Perceptron, a multi-layer feed-forward net with backprop, sigmoid/tanh/ReLU/softmax, MSE/cross-entropy, and SGD/momentum/RMSprop/Adam.

U1 has no algorithm of its own. Its problem formulations become the U2 test cases.

The C++ resources are uneven. The strongest single thread is **Gerard Taylor's "C++ Machine Learning Tutorial"**, which builds k-NN, K-means and a deep NN in plain C++ on one MNIST codebase ([GitHub gtaylor5/mnist_ml](https://github.com/gtaylor5/mnist_ml)). The episodes are about an hour each and unedited ("Bugs aren't edited out"), and Part 1 (ETL) is a prerequisite ([Part 2 KNN](https://www.youtube.com/watch?v=oCF8QwJ_1-A)). **javidx9's A\*** has 173k views and is plain STL apart from the console drawing ([YouTube](https://www.youtube.com/watch?v=icZj67PTFhc)). **Dave Miller's neural-net simulator** is the classic library-free MLP. The YouTube copy `sK9AbJ4P8ao` (CodeWode) is a **re-upload** whose description credits Dave Miller, so credit and link the original too ([original](http://www.millermattson.com/dave/?p=54); [re-upload](https://www.youtube.com/watch?v=sK9AbJ4P8ao)). Two videos depend on **Eigen**: The Working Model's linear regression `jKtbNvCT8Dc` and Nick G's logistic regression `sVv2zglUQTA`. Plain-STL alternatives exist for both, so Eigen is never required. **No C++ video exists** for random forest, SVM, Naive Bayes (the only hit came from an auto-generated Q&A channel), hierarchical clustering, Apriori, hill climbing (C only) or any time-series model ([TheAlgorithms C++ ML folder](https://github.com/TheAlgorithms/C-Plus-Plus/tree/master/machine_learning) is the best plain-C++ written fallback for A\*, OLS, k-NN and NN). The notes also found **no resource at all**, in C++ or otherwise, for DLS, IDDFS, Bidirectional, Best-First, AdaBoost, ACF/PACF, ARMA/SARIMA fitting, the optimizers or the evaluation utilities. The student writes these by extending code already built: DFS with a depth cap, two BFS frontiers, A\* with f = h, and decision stumps reweighted.

The sequence below keeps the existing theory lecture first, adds the missing hand numerical, and only then codes. Theory IDs are the existing `courses.js` lectures. Implementation IDs are oEmbed-verified ([method example](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=hGZJtBUbnAk)).

| Unit | Algorithm | 1. Theory (existing) | 2. Hand numerical (add) | 3. C++ implementation | Written C++ reference / flags |
|---|---|---|---|---|---|
| U2 | BFS (apply to Water-Jar, M&C) | `qul0f79gxGs` | — | `-tgVpUgsQ5k` take U forward, 19:39 | Lab-mandated |
| U2 | DFS → DLS → IDDFS → Bidirectional | `f8luGFRtshY`, aiml-u2 #10, #6, #7 | — | `Qzf1a--rhp8` take U forward (DFS); extend by hand for DLS/IDDFS/Bidirectional | No dedicated resource found |
| U2 | Hill climbing | `3SiWtAnUROs` | — | `sSymdU3jrGg` Clarity Education (**C, not C++**, N-Queens) | No C++ video |
| U2 | Best-First → A\* (8-Puzzle, Route-Finding) | aiml-u2 #12, `tvAh0JZF2YE` | `lusRf5v-TI0` | `icZj67PTFhc` javidx9, 31:18; Best-First = A\* with f = h | TheAlgorithms `a_star_search.cpp`; lab-mandated |
| U2 | Minimax (tic-tac-toe) | `Ntu8nNBL28o` | `tDv7lrklaQE` | `CwziaVrM_vc` MakingGamesWithBen, or `StXYf5xO-kw` ByteClocker | Repo adUst0/Tic-Tac-Toe |
| U2 | Alpha-beta | `dEs_kbvu_0s` | `9D1hVGumxCo` | `l-hh51ncgDI` Sebastian Lague (pseudocode), then `4ig0c0b9AW4` ByteClocker C++ | SFML used only for UI |
| U3 | Linear regression (GD, then normal equation) | `lzGKRSvs5HM` | `QcPycBZomac`, `sDv4f4s2SB8` | `hGZJtBUbnAk` Yacine (14:58, no libraries) or `3bFs3_NvvIs` (theory 0:30, code 6:35); normal equation via `jMpNdxnDaXg` (Python) | TheAlgorithms `ordinary_least_squares_regressor.cpp`; skip Eigen-based `jKtbNvCT8Dc` unless matrix form is wanted |
| U3 | Logistic regression | `x74JPEneGA8` | — | `tEF5zxjOxdQ` Carter (5:15, thin), plus Patrick Loeber `rLOyrWV8gmA` (NumPy) to port | `sVv2zglUQTA` uses Eigen; Analytics Vidhya C++ article |
| U3 | k-NN | `CJjSPCslxqQ` | (existing U3 #6) | `E1K9SZCm0fQ` (ETL prerequisite), then `oCF8QwJ_1-A` Gerard Taylor | TheAlgorithms `k_nearest_neighbors.cpp`; lab-mandated |
| U3 | Decision tree (ID3/CART) | `RVuy1ezN_qA`, `ffZ0ShPi-wg` | `coOTEc-0OGw`, `zNYdkpAcP-g` | `LDRbO9a6XPU` Google (pure Python, 9:53) to port; `M0sQdMnNoNQ` is a C++ project showcase | juliangaal/dtree (CART/Gini) |
| U3 | Linear SVM | `xLkk6MUrvrw`, `0MJTaPoHv-g` | — | `T9UcK-TxQGw` AssemblyAI (Python hinge-loss GD) to port | koba-jon/svm_cpp |
| U3 | Bagging / Random forest, AdaBoost | `WkFtIqWmX9o`; AdaBoost `LsK-xG1cLYA` | — | `kFwe2ZZU7yw` AssemblyAI (Python); AdaBoost by hand on stumps | ComePerin/RandomForest (0 stars, low signal) |
| U3 | Evaluation utilities | aiml-u3 #17–#25 | — | Write by hand (split, k-fold, confusion matrix, P/R/F1, ROC) | — |
| U4 | K-means + elbow | `CLKW6uWJtTc` | `KzJORp8bgqs` | `knXGdIUExBY` Gerard Taylor (1:07:10); `6UF5Ysk_2gk` AssemblyAI as shorter Python | [Reasonable Deviations blog](https://reasonabledeviations.com/2019/10/02/k-means-in-cpp/), aditya1601/kmeans-clustering-cpp; lab-mandated |
| U4 | Agglomerative (single/complete/average) | `7enWesSofhg`, `EFhcDnw7RGY` | `0A0wtto9wHU`, `bn4gHhwSG68` | `Ka5i9TVUT-E` CampusX (Python, may use scipy) | cdalitz/hclust-cpp (optimised, advanced); no C++ video |
| U4 | PCA | `83x5X66uWK0`, `o0NNUeWNnL4` | (existing U4 #6) | `Rjr62b_h7S4` AssemblyAI (Python), then `ifxUSa5r_Ls` QuantitativeBytes C++ (needs his qbLinAlg episodes) | Parikshit00/pca_mnist (lists OpenCV dependency) |
| U5 | Differencing, ACF/PACF, AR/MA/ARIMA | `zB4nuPKCRmI` | `XXPBcxlJtQk`, `jqJVOECJUYQ` | `xDVOwL1fAZI` Egor Howell (Python, likely statsmodels); hand-roll SMA, SES, AR(p) via least squares | rafat/ctsa (ANSI C); no C++ video exists |
| U6 | Perceptron | `FKJeFvDgyTA` | `zmIzNBMsQYQ`, `sgaGp6ENSa0` | `kiRf-mGCP-U` William Munsch (25:54, Iris) or `8WPGA-QdPyM` REBWAR AI, then its XOR sequel `fHuRMfQqvGY` | wmunsch/perceptron |
| U6 | MLP + backprop, activations, optimizers | `6B9kPHXlcQQ`, `83E3g9a4Psg`, `k3B8ZoxTpOk` | `tUoUdOdTkRw` | `sK9AbJ4P8ao` (Dave Miller re-upload), then `k_VdZVJeEyg` Coding Man, or `DVQRaG1l72A` Gerard Taylor (theory Parts 4 `tZp49wmFuOo`, 5 `XyYuzBdddYk`), or `kPBK_b6bqfU` Gautam Sharma (series start `I_pF7BuhYHA`); add optimizers by hand | TheAlgorithms `neural_network.cpp` |

Two sequencing rules matter. First, do U2 before U3: graph search needs only `queue`, `stack` and `priority_queue`, and gives the student a working C++ toolchain early. Second, do linear regression before logistic regression and the perceptron, because the three share the same gradient-descent loop. Insert Gerard Taylor's ETL Part 1 once, just before the first k-NN episode. Where only Python exists, the AssemblyAI and Patrick Loeber lessons use NumPy only and map almost line for line onto `std::vector<double>` loops ([Loeber full course](https://www.youtube.com/watch?v=rLOyrWV8gmA)). The quality of the low-star repos (ComePerin/RandomForest, wmunsch/perceptron) was not reviewed beyond their READMEs.

## CNS leaves two whole syllabus blocks empty

CNS's 131 lectures are front-loaded and solid on cryptography. In Unit 1, every standard numerical has a worked example: Euclid/EEA, multiplicative inverse, CRT, Euler/Fermat, RSA, Diffie-Hellman, S-DES, S-AES and RC4. Unit 4 is where it fails. Under "Physical Security and Forensics", CS3220 lists **Digital Forensics** (introduction, data recovery, OS forensics, email crimes, cyber forensics). It also lists **Introduction to Blockchain** (DLT, hash, Merkle tree, public/private chains, consensus, smart contracts, Solidity, EVM/gas) ([AY2024-25 PDF, pp. 104–105](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)). The playlist has no lecture on either. Classical ciphers (Caesar, Playfair, Hill) and MD5 are not in CS3220, so their absence is not a gap.

| Unit | Lectures | F / P / M | Missing or partial subtopics | Essence covered? |
|---|---|---|---|---|
| U1 Information Security | 55 | 19 / 4 / 1 | **ECDH missing.** ECC over Zp is partial: #36 has no point-addition, doubling or point-finding numerical. Risk management (#52–53) is generic, with no named laws or frameworks. Groups/rings/fields have no GF(2^n) polynomial example. Primes appear only implicitly. | Yes |
| U2 Network Security | 37 | 14 / 4 / 1 | **Security by design / writing secure code is missing.** SHA-512 (#32) is only 1:56. Kerberos (#25, 6:43) lacks the V4 AS/TGS/server message exchange. Web-security considerations are generic. | Mostly |
| U3 Cyber Attacks & Pen Testing | 24 | 16 / 2 / 1 | **Cyber ethics is missing.** Pen-test objectives, limitations, scoping, RoE and managing findings are partial, and #23 is broken. Countermeasures are thin. | Attacks yes; pen-test methodology partial |
| U4 Network & Physical Security | 15 | 8 / 4 / 2 | **Digital Forensics and Blockchain have no lectures.** Cloud threats and solutions are partial. BCMS vs DRMS (#10, 2:17) is partial. BC testing and maintenance are unverified inside #8/#9. Physical "access types" is partial. | **No** |

Lecture mappings come from `courses.js`, checked against [CS3220](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf).

**Broken / unembeddable:** all 131 CNS IDs were tested with oEmbed. Only **cns-u3 #23 `NMXJju577S4` "Phases of Penetration Testing by PTES"** failed, returning HTTP 401. It also has an empty `channel` field. A 401 means the video is either private or has embedding disabled; the check cannot tell which. Replace it with the two scoping/RoE videos below.

**Mark optional (duplicates and low-value):**

- **cns-u3:** DoS appears three times (#9, #16, #17) and SQLi three times (#16, #17, #18). #16 (Edu Desire, 23:46) makes #9 and #18 near-duplicates.
- **cns-u4:** #8 (34:04) and #9 (40:54) are both ISO 22301 deep dives from one channel, about 75 minutes. Keep one.
- **cns-u1:** #45 (Bhava Veda) overlaps #46 (Neso). #55 "Randomness in Cryptography" (18:31) goes beyond a one-line syllabus item. #15/#16/#43 are three modular-arithmetic videos.
- **cns-u2:** #30 (Technical Haroon) overlaps #21. #1 overlaps #22. #28–#29 partly repeat #9–#12. #13–#14 (firewalls) are off-syllabus but cheap.

**CNS: add these first (all oEmbed-verified).**

| Priority | Module, after # | Video ID | Exact title | Channel | Fills |
|---|---|---|---|---|---|
| 1 | cns-u4, 15 | `mfSr-c9sAjI` | Introduction To Blockchain Part-1 Explained in Hindi | 5 Minutes Engineering | Blockchain intro, DLT |
| 2 | cns-u4, 15 | `NG-oONGrRoc` | Merkle Tree in Blockchain 🔥🔥 | Perfect Computer Engineer | Hash and Merkle tree |
| 3 | cns-u4, 15 | `2VWhJgeQiXE` | Types of Blockchain : Public, Private, Hybrid and Consortium Explained in Hindi | 5 Minutes Engineering | Public vs private |
| 4 | cns-u4, 15 | `80GC5USD_ds` | Consensus in Blockchain Explained in Hindi | 5 Minutes Engineering | Consensus types |
| 5 | cns-u4, 15 | `-2RJz-_8lbo` | What are Smart Contracts in Blockchain Explained in Hindi | 5 Minutes Engineering | Smart contracts |
| 6 | cns-u4, 15 | `XZD39fYJ0XI` | What is Solidity Explained in Hindi l Blockchain Series | 5 Minutes Engineering | Solidity |
| 7 | cns-u4, 11 | `8zxrd6O9QC0` | Digital Forensics Explained: Process, Techniques & Tools in 6 Minutes! - Ep.1 | WsCube Cyber Security | Forensics intro |
| 8 | cns-u4, 11 | `NfV6E8CCaYg` | Process Of Digital Forensics in Hindi \| Digital Forensic Lectures In Hindi | Last moment tuitions | Forensics process / cyber forensics |
| 9 | cns-u4, 11 | `4oJiBmRqJq4` | File Carving, Metadata & Deleted Data Recovery in Hindi \| Digital Forensics Episode 94 | GlobalTech Infosystems | Data recovery |
| 10 | cns-u4, 11 | `lfDdrMKyD1o` | How File Systems Work in Digital Forensics Investigations Ep 6 | WsCube Cyber Security | OS / file-system forensics |
| 11 | cns-u4, 11 | `IuBLnSEUGCk` | Email Forensics Explained in 5 Minutes \| Cyber Security & Digital Forensics I GTU DIPLOMA SEM 6 | Guptasmartclasses | Email crimes |
| 12 | cns-u1, 36 | `NTztut15D2E` | Elliptic Curve #3: Example of Point Doubling and Point Addition | Advanced Maths | ECC point arithmetic numerical |
| 13 | cns-u1, 36 | `whzszVIi0qo` | Elliptic Curve Cryptography \| Finding Points \| Solved Example | Sigma Solver | ECC over Zp: finding points |
| 14 | cns-u2, 32 | `qZ1eleFWNnU` | SHA-512 Hash Algorithm Explained \| Secure Hash Algorithm \| Cryptography Tutorial | Dr Shanti Verma Lectures | SHA-512 in exam depth (9:50) |
| 15 | cns-u2, 25 | `i3uMwpjpca8` | Kerberos Version 4 message exchange in cryptography | Chirag Bhalodia | Kerberos V4 exchange |
| 16 | cns-u2, 25 | `X1TUCeRVv5k` | Kerberos in Hindi – Network Authentication Protocol, KDC, AS, TGS | Easy Engineering Classes | KDC/AS/TGS |
| 17 | cns-u3, 23 | `RC3WOxJC6KM` | CompTIA PenTest+ 2026 (PT0-003) - Lesson 2: Planning & Scoping: Rules of Engagement | SecureTechIn | Pen-test scoping; replaces broken #23 |
| 18 | cns-u3, 23 | `2Hx8zJJAGLc` | Penetration Testing Scoping & Rules of Engagement (RoE) Guide #AkannoSecurityLabs | Akanno Security Labs | Scoping quick revision |
| 19 | cns-u3, 6 | `Uava1c51FIw` | Cyber Ethics \| Meaning \| Need \| Issues \|Major Cyber Ethics (Hindi) #cyberethics #cyberlawandethics | lets understand stop cramming | Cyber ethics |
| 20 | cns-u2, 34 | `3l8GwLv2f3E` | 10 Principles for Secure by Design: Baking Security into Your Systems | IBM Technology | Security by design |
| 21 | cns-u2, 34 | `pYK802pSufw` | Secure Coding Best Practices \| Cybersecurity Interview \| Secure Coding Practices \| Secure Coding | CyberPlatter | Writing secure code |
| 22 | cns-u4, 13 | `SMMemzKTF7s` | Lec-42 : Cloud Security Threats and Mitigation Strategies | Gate Smashers | Cloud threats and solutions |
| 23 | cns-u4, 10 | `B6lgGs-Z6nU` | Business Continuity Plan BCP Vs Disaster Recovery Plan DRP | Luv Johar Free IT Training Videos | BCMS vs DRMS |
| 24 | cns-u4, 10 | `EQN0dCEbVu0` | The Essential Guide to Business Continuity and Disaster Recovery Planning (Hindi) | Bijay Kumar | BC testing and maintenance |
| 25 | cns-u4, 1 | `jkoRNz67_eI` | Physical Security, Disaster & its Control \| Information Security - Kanika Vats | Kanika Vats | Physical access types |
| 26 | cns-u1, 36 | `z0bGaajdp2A` | ECC Most Important Topic 🔥 \| Elliptic Curve Cryptography \| SPPU Blockchain Technology | ANISH PHATAKE | ECC revision; **ECDH fit guessed from title only** |

Verification used `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ID`, e.g. [oEmbed for qZ1eleFWNnU](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=qZ1eleFWNnU). The search listing showed `SMMemzKTF7s` as "Lec-41", but oEmbed returns "Lec-42". No reputable exam-channel video on ECDH specifically was found, and none on Truffle/Remix/EVM gas. Those are likely lab topics.

## Generative AI has everything but weights it wrongly

GenAI is the opposite of CNS: **no official subtopic is missing**, but the hours are inverted. The syllabus allots U1 5 h, U2 6 h, U3 5 h, U4 5 h, U5 4 h and U6 3 h ([V4 PDF, p. 139](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)). The playlist carries about **37.7 hours** of video for a 28-hour course. U3 alone is 1,238 minutes of CampusX deep dives (about 4.1x its syllabus hours), while U2, which has the most syllabus hours, gets 119 minutes (about 0.3x). A 2-hour-a-week MDM with a 40% ESE will reward short theory answers: AE vs VAE, GAN minimax loss, RNN limits vs the transformer, attention, fine-tuning vs prompting, and zero/few-shot/CoT. Diffusion, BERT/GPT by name, RLHF, RAG and hallucination are not named in the syllabus, so they count as essence or nice-to-have, not gaps.

| Unit (hours) | Lectures / video time | F / P / M | Partial subtopics | Essence covered? |
|---|---|---|---|---|
| U1 Introduction (5 h) | 10 / ~5 h 52 m | 3 / 2 / 0 | Overview of generative-model families and why they matter (#5–#6 only contrast generative vs discriminative). TF static vs PyTorch dynamic graph contrast is only implicit. | Yes; overweight on NN revision (#1–#4 ≈ 2 h 55 m) and PyTorch code |
| U2 Generative AI Models (6 h) | 9 / ~1 h 59 m | 4 / 3 / 0 | Variational inference (KL, ELBO, reparameterization) has uncertain depth. VAE applications are incidental. GAN training (alternating optimisation, mode collapse, instability) is partial. | Architecture yes; long-answer theory partial |
| U3 Transformers & Attention (5 h) | 25 / ~20 h 38 m | 7 / 0 / 0 | None. Needs a concise revision path and a decoder-only explainer. | Yes, ~4x too long |
| U4 Large Language Models (5 h) | 7 / ~3 h 26 m | 3 / 2 / 0 | Fine-tuning *concepts* (full vs PEFT vs instruction tuning) are partial: #5–#6 are hands-on. The customer-support case study (#7 Unisoul) is a business overview, not technical. | Mostly |
| U5 Prompt Engineering (4 h) | 9 / ~3 h 15 m | 4 / 1 / 0 | Taxonomy of prompt types (role/system, instruction, contextual, template) is partial. | Yes; LangChain over-covered (4 videos) |
| U6 Applications (3 h) | 12 / ~2 h 32 m | 5 / 2 / 0 | Text-generation applications are partial. Deployment challenges (hallucination, cost, latency, privacy) are thin beyond ethics (#11). | Yes |

Durations and mappings come from `courses.js`. The notes do **not** report an oEmbed check of GenAI's existing 72 lectures, so their playability is unknown. One *candidate*, `kzxz8NVKpCI`, failed verification and was excluded. U2 #3 (Deepia's 20-minute animated VAE) may in fact cover the ELBO and reparameterization. Only watching it can settle the "Partial" call.

**Mark optional (about 8 hours):**

- **Duplicates:** U1 #6 (keep #5). U2 #1/#2 autoencoders (keep one). U5 #5 (keep IBM's #4). U5 #8/#9 LangChain templates (CampusX #6 already covers them). U6 #9 duplicates #7 (healthcare). U6 #10 is generic AI, not GenAI.
- **Low-value for theory:** U1 #1 (67 min) and #2 (38 min) are revision only. U1 #9–#10 are about 2 h 9 m of PyTorch coding. U2 #5 is a 34-min Keras VAE code walk. U2 #7 is a 2-minute GAN clip. U3 #8 (LSTM code, 60 min), #9 (GRU, 86 min), #12 (Bahdanau vs Luong, 53 min) and #19 (Layer Norm, 47 min) go beyond the syllabus wording. U5 #7 (Intro to LangChain, 38 min). U6 #12 is a 2-minute promo clip.

No lecture is genuinely off-topic.

**GenAI: add these first (all oEmbed-verified; durations not returned).**

| Priority | Module, after # | Video ID | Exact title | Channel | Fills |
|---|---|---|---|---|---|
| 1 | genai-u2, 4 | `9zKuYvjFFS8` | Variational Autoencoders | Arxiv Insights | Variational inference, KL, reparameterization |
| 2 | genai-u2, 8 | `Sw9r8CL98N0` | Generative Adversarial Networks (GANs) - Computerphile | Computerphile | Training GANs |
| 3 | genai-u3, 12 | `zxQyTK8quyY` | Transformer Neural Networks, ChatGPT's foundation, Clearly Explained!!! | StatQuest with Josh Starmer | One-shot transformer revision |
| 4 | genai-u5, 2 | `1c9iyoVIwDs` | 4 Methods of Prompt Engineering | IBM Technology | Types of prompts |
| 5 | genai-u6, 11 | `cfqtFvWOfg0` | Why Large Language Models Hallucinate | IBM Technology | Deployment challenges |
| 6 | genai-u1, 6 | `hfIUstzHs9A` | What are Generative AI models? | IBM Technology | Generative-model overview |
| 7 | genai-u2, 4 | `HBYQvKlaE0A` | Understanding Variational Autoencoders (VAEs) | DeepBean | ELBO derivation |
| 8 | genai-u4, 6 | `eC6Hd1hFvos` | Fine-tuning Large Language Models (LLMs) \| w/ Example Code | Shaw Talebi | Fine-tuning concepts |
| 9 | genai-u4, 7 | `T-D1OfcDW1M` | What is Retrieval-Augmented Generation (RAG)? | IBM Technology | Customer-support case: solution side |
| 10 | genai-u3, 24 | `bQ5BoolX9Ag` | Decoder-Only Transformers, ChatGPTs specific Transformer, Clearly Explained!!! | StatQuest with Josh Starmer | Attention in *generative* models |
| 11 | genai-u1, 8 | `ORMx45xqWkA` | PyTorch in 100 Seconds | Fireship | Dynamic-graph contrast |
| 12 | genai-u1, 6 | `i8NETqtGHms` | TensorFlow in 100 Seconds | Fireship | Static-graph context |
| 13 | genai-u4, 2 | `LPZh9BOjkQs` | Large Language Models explained briefly | 3Blue1Brown | Concise LLM overview |
| 14 | genai-u3, 14 | `eMlx5fFNoYc` | Attention in transformers, step-by-step \| Deep Learning Chapter 6 | 3Blue1Brown | Visual self-/multi-head attention |
| 15 | genai-u6, 2 | `zizonToFXDs` | Introduction to large language models | Google Cloud Tech | Text-generation applications |
| 16 | genai-u6, 4 | `1CIpzeNxIhU` | How AI Image Generators Work (Stable Diffusion / Dall-E) - Computerphile | Computerphile | Diffusion (concise) |
| 17 | genai-u1, 6 | `G2fqAlgmoPo` | Introduction to Generative AI | Google Cloud Tech | GenAI vs traditional ML |
| 18 | genai-u4, 2 | `5sLYAQS9sWQ` | How Large Language Models Work | IBM Technology | LLM overview |
| 19 | genai-u4, 4 | `t45S_MwAcOw` | Transformer models and BERT model: Overview | Google Cloud Tech | BERT (essence, optional) |
| 20 | genai-u4, 6 | `T_X4XFwKX8k` | Reinforcement Learning from Human Feedback (RLHF) Explained | IBM Technology | RLHF (optional) |

Verified with the same oEmbed pattern ([oEmbed for 9zKuYvjFFS8](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=9zKuYvjFFS8)). The notes also verified `7xTGNNLPyMI` (Karpathy) and `_ZvnD73m40o` (freeCodeCamp) but rejected both as too long. No verified video targets GAN mode collapse, static vs dynamic graphs, or a technical LLM customer-support case study. For that case study, pair RAG (`T-D1OfcDW1M`) with hallucination (`cfqtFvWOfg0`) as the challenges-and-solutions answer, alongside existing U4 #7. Net effect: skipping the optional 8 hours and adding about 1.5–2 hours of these explainers moves study time from U3 into U2, which matches the syllabus.

## Image Processing misses what the 2026-27 revision added

IP's gaps trace to one cause. The 2026-27 CS3053 syllabus added "Basics of Object Recognition" to U5 and "Performance Metrics (Compression Ratio, PSNR)" to U6 ([V4 PDF](https://www.vit.edu/computer/wp-content/uploads/2026/08/3.-Syllabus-TY-Final-Year-BTech-2026-27_V4.pdf)). Neither line is in the 2025-26 CS4222 version, which the playlist appears to have been built against ([2025-26 Ver 3](https://www.vit.edu/computer/wp-content/uploads/2025/12/3.-Syllabus-TY-Final-Year-BTech-2025-26_Ver-3_Dec2025.pdf)). Everything else is strong. The textbook is Gonzalez & Woods, so expect G&W-style numericals, and most of them already have worked lectures: histogram equalization, mask convolution, Sobel, region growing, binary erosion/dilation, Hough, Harris, chain codes, and Huffman/Shannon-Fano/RLE. Arithmetic coding, LZW and HOG are not in CS3053.

| Unit (8 h each) | Lectures | F / P / M | Missing or partial subtopics | Essence covered? |
|---|---|---|---|---|
| U1 Introduction | 18 | 8 / 3 / 0 | Scenes and digital images (image as sampled matrix, M×N×k bits) is partial. Vector algebra is partial (#5 generic 3Blue1Brown). HSV has no conversion numerical (#11 is a 4:24 overview). | Yes |
| U2 Enhancement | 20 | 7 / 0 / 0 | None | Fully |
| U3 Segmentation | 24 | 8 / 1 / 0 | **Otsu has no worked numerical** (#17 is a 6:09 concept video). | Yes |
| U4 Morphology | 13 | 4 / 0 / 0 | None | Fully (heavy duplication) |
| U5 Feature Extraction & Recognition | 22 | 9 / 0 / 1 | **Basics of object recognition missing** (pattern classes, minimum-distance matching). | Mostly |
| U6 Compression | 18 | 6 / 1 / 2 | **Compression ratio / relative redundancy and PSNR/fidelity criteria missing.** JPEG is partial: Branch Education, Computerphile, Leo Isikdogan and Reducible give intuition but no exam-style encoder/decoder block diagram. | Coding methods yes; metrics no |

Mappings come from `courses.js`. Whether ip-u6 #1 or #5 happens to work a compression-ratio example could not be verified from titles.

**Broken / unembeddable:** two existing lectures return oEmbed HTTP 401 while the watch page reports `"playableInEmbed":false`. The videos exist but will not play in the app's embedded player. They are **ip-u2 #11 `2OW2aLFaV8A`** "correlation and convolution in image processing: Dr Manjusha Deshmukh" ([oEmbed](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=2OW2aLFaV8A)) and **ip-u4 #10 `d1we_yqUASg`** "Dilation and Erosion, Opening and Closing : Image morphology" ([oEmbed](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=d1we_yqUASg)). Both have empty `channel` fields. ip-u4 #10 is redundant and can simply go. ip-u2 #11 needs a convolution replacement, and the notes did not verify one; ip-u2 #10 and #16 partly cover the topic meanwhile.

**Likely off-topic:** ip-u1 #6 `vyYrvhbDhW4` "Image and Kernel" is by Professor Dave Explains ([oEmbed](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=vyYrvhbDhW4)). From the channel, it is almost certainly the linear-algebra image/kernel (range/null space), not convolution kernels. Remove it, or watch it to confirm.

**Mark optional:**

- **Low-value or out of scope:** ip-u3 #19 `UFWLkN5dIpQ` (OpenCV code). ip-u3 #24 `lv8-YgWYtU4` (feature extraction, no longer in 2026-27 U3). ip-u5 #16 (2-minute matching clip). ip-u6 #17 and #18 (good intuition, wrong format). ip-u1 #5 (generic vectors).
- **Overlaps:** ip-u1 #12/#13 (YCbCr). ip-u4 #3–#7 (five erosion/dilation videos) and #8–#10. ip-u2 #17–#20 (four sharpening videos). ip-u6 #7/#8 and #4/#6. ip-u5 #21 repeats U3. The Hough overlap between U3 #14 and U5 #3–#5 is justified by the syllabus.

**IP: add these first (all oEmbed-verified; durations from YouTube search).**

| Priority | Module, after # | Video ID | Exact title | Channel | Fills |
|---|---|---|---|---|---|
| 1 | ip-u3, 17 | `_MdhmngHJ3U` | DIP(L-26)\| Optimum Global Thresholding (Otsu’s Algorithm), Basic Adaptive Thresholding | Dr RAMESH KUMAR THAKUR | Otsu derivation (13:05) |
| 2 | ip-u3, 17 | `3CVr2_jSTaA` | Computer Vision \|\| Q270 : 3 marks Compute the between-class variance using Otsu'smethod. | Ambitious Brain | Otsu numerical (4:46) |
| 3 | ip-u6, 6 | `g_Gu5FVglNg` | Part I : Image Compression, Intro, Lossless and Lossy, Compression Ratio Relative Data Redundancy | Varsha's engineering stuff | Compression ratio, R_D (13:01) |
| 4 | ip-u6, 15 | `DW985xv1pUU` | JPEG Compression - Image Compression - Image Processing | Ekeeda | JPEG block diagram (26:47) |
| 5 | ip-u6, 15 | `2DfPyaddl-E` | JPEG compression with example in DIP and its implementation in MATLAB \|\| Lossy Compression \|\| #DIP | Study with Dr. Dafda | JPEG worked example (8:19) |
| 6 | ip-u6, 18 | `a3ETSmWL1DI` | Part 3: Image Compression, Fidelity Criteria, Subjective, Objective, Entropy, Encoder, Decoder | Varsha's engineering stuff | Fidelity criteria, RMS error (18:31) |
| 7 | ip-u6, 18 | `RGQ-IXg0REQ` | MSE and PSNR - Part 1 | Chaos and Cryptography | PSNR formula (4:07); not an exam channel |
| 8 | ip-u5, 22 | `cEZ-I7jlmSc` | Patterns and Pattern Classes - Object Recognition - Image Processing and Machine Vision | Ekeeda | Object-recognition basics (18:10) |
| 9 | ip-u5, 22 | `HgMQhJEHetM` | Minimum Distance Classifier \| Pattern Classification - Solved Example \| Computer Vision | Sigma Solver | Recognition-by-matching numerical (16:54) |
| 10 | ip-u1, 11 | `3Gbhw1Q7Byc` | RGB to HSI Color Model Conversion: Formulas & Solved Numerical Example \| DIP | EC Academy | Colour conversion (HSI, the G&W model; no verified HSV numerical exists) |
| 11 | ip-u1, 4 | `06OHflWNCOE` | Digital Images - Computerphile | Computerphile | Image as sampled/quantized matrix |

The verified alternates are `1e5ZubIdmnE` "DIP(L-37)\| Image Compression\| Data Redundancy, Fidelity Criteria and Types (Lossy, Lossless)" (Dr RAMESH KUMAR THAKUR, 28:18), an exam-channel substitute for `RGQ-IXg0REQ`, and `gGbY7G5td_w` (Study with Dr. Dafda) for object recognition ([oEmbed for 1e5ZubIdmnE](https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=1e5ZubIdmnE)).

## Conclusion

The four audits show one pattern. The gaps sit where the syllabus moved and the playlist did not. IP missed exactly the lines the 2026-27 revision added. CNS follows a 2024-25 document whose newer sections (forensics, blockchain) were never filled. And CNS may itself be a superseded syllabus: if CS3220 has been revised, its gap list changes. The cheapest high-value fix is therefore not more videos. It is to re-diff each playlist against the newest syllabus PDF every academic year, and to run the oEmbed playability check on AIML and GenAI, which this research did not do for existing lectures. Two kinds of fix follow from this audit. The playlists are concept-rich and numerical-poor, so adding numericals (Mahesh Huddar for AIML, Dr Thakur/Varsha/Ekeeda for IP) gives the most marks per minute in AIML, IP and CNS Unit 1. For GenAI the fix is to cut: marking about 8 hours optional does more for exam readiness than any addition.

For AIML, the C++ requirement turns out to be an asset rather than a burden. Four of the lab tasks (search, A\*, k-NN, k-means) already demand from-scratch C/C++, and the theory → hand numerical → code sequence above means each implementation also rehearses an exam numerical. The real C++ risk is concentrated in random forest, SVM, hierarchical clustering and the ARIMA family. For these the student must port Python or read repos, and the syllabus asks only for SVM "conceptually" and ARIMA at no stated hand-calculation depth. So these are the right places to accept a simpler C++ implementation (linear SVM via hinge-loss SGD, AR(p) via least squares) and not chase full fidelity. All of these judgments rest on titles, lengths and channels, not on watching the videos. Before relying on any "Partial" call or on the title-only ECDH pick (`z0bGaajdp2A`), spot-check the video itself.
