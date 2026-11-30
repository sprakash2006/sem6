// Course catalog for End-Sem Academy: subjects → units → lectures.
// Built from the End-Sem Prep playlists, then extended with syllabus gap-fillers (tag "added"/"optional")
// and from-scratch C++ implementation lectures for AIML (tag "cpp"). See reports/End sem playlist syllabus coverage.md.
window.COURSES = [
 {
  "id": "aiml",
  "code": "AIML",
  "title": "Artificial Intelligence & Machine Learning",
  "summary": "From search-based problem solving to supervised and unsupervised learning, time-series forecasting and neural networks.",
  "modules": [
   {
    "id": "aiml-u1",
    "code": "AIML-U1",
    "title": "Fundamentals of Artificial Intelligence",
    "lectures": [
     {
      "id": "s-s9ilkMVj8",
      "title": "What is Artificial Intelligence?",
      "duration": "8:31",
      "channel": "Gate Smashers"
     },
     {
      "id": "9SLMAJCWCBA",
      "title": "AI Techniques",
      "duration": "5:35",
      "channel": "Dopamine"
     },
     {
      "id": "PaDyuD788Us",
      "title": "The Turing Test",
      "duration": "5:44",
      "channel": "Easy Engineering Classes"
     },
     {
      "id": "9iN3O_oL2ac",
      "title": "Knowledge Representation and Reasoning",
      "duration": "7:44",
      "channel": "Gate Smashers"
     },
     {
      "id": "E5jVBqe59EE",
      "title": "State Space Search and Problem Solving",
      "duration": "10:47",
      "channel": "Gate Smashers"
     },
     {
      "id": "pUdqsDxqATs",
      "title": "Problem Formulation: Production Systems and Control Strategies",
      "duration": "7:44",
      "channel": "Professor Rahul Jain"
     },
     {
      "id": "WUpSfzOlUAI",
      "title": "Task Environments: PEAS and Their Properties",
      "duration": "6:42",
      "channel": "Study with Dr. Dafda"
     },
     {
      "id": "BkedAnQfJ_U",
      "title": "Intelligent Agents and Their Types",
      "duration": "11:10",
      "channel": "Gate Smashers"
     },
     {
      "id": "KZFfbebQPAU",
      "title": "Simple Reflex Agents",
      "duration": "9:04",
      "channel": "Gate Smashers"
     },
     {
      "id": "xKxh3fQwU8E",
      "title": "Model-Based Reflex Agents",
      "duration": "7:15",
      "channel": "Gate Smashers"
     },
     {
      "id": "HsdiMkKnNLk",
      "title": "Goal-Based Agents",
      "duration": "5:28",
      "channel": "Gate Smashers"
     },
     {
      "id": "e-egxFtAF_4",
      "title": "Utility-Based Agents",
      "duration": "5:35",
      "channel": "Gate Smashers"
     },
     {
      "id": "B9gLlOR1Vw4",
      "title": "Toy Problems: Vacuum World, 8-Puzzle and 8-Queens",
      "duration": "11:10",
      "channel": "Munipraveena Rela's Classroom"
     },
     {
      "id": "H0hRly9JanE",
      "title": "Tic-Tac-Toe Problem",
      "duration": "5:21",
      "channel": "Easy Engineering Classes"
     },
     {
      "id": "WtRWfbUZzZw",
      "title": "Water Jug Problem",
      "duration": "6:28",
      "channel": "Easy Engineering Classes"
     },
     {
      "id": "yLEB-n4URu4",
      "title": "Missionaries and Cannibals Problem",
      "duration": "6:36",
      "channel": "Easy Engineering Classes"
     },
     {
      "id": "pnLFu0yJzN8",
      "title": "N-Queens Problem",
      "duration": "10:44",
      "channel": "Easy Engineering Classes"
     },
     {
      "id": "_CrEYrcImv0",
      "title": "8-Puzzle Problem without Heuristics",
      "duration": "11:05",
      "channel": "Gate Smashers"
     },
     {
      "id": "AgyCSmDVk5s",
      "title": "Constraint Satisfaction Problems (CSP)",
      "duration": "8:11",
      "channel": "Gate Smashers"
     }
    ]
   },
   {
    "id": "aiml-u2",
    "code": "AIML-U2",
    "title": "Problem Solving & Search Techniques",
    "lectures": [
     {
      "id": "gZpUcsB9TFc",
      "title": "Uninformed vs Informed Search",
      "duration": "8:17",
      "channel": "Gate Smashers"
     },
     {
      "id": "YatDNnaJ1TU",
      "title": "Informed vs Uninformed vs Adversarial Search",
      "duration": "6:23",
      "channel": "Gate Smashers"
     },
     {
      "id": "qul0f79gxGs",
      "title": "Breadth-First Search (BFS)",
      "duration": "12:57",
      "channel": "Gate Smashers"
     },
     {
      "id": "f8luGFRtshY",
      "title": "Depth-First Search (DFS)",
      "duration": "9:13",
      "channel": "Gate Smashers"
     },
     {
      "id": "_Ky9w2zF8JM",
      "title": "Time and Space Complexity of BFS and DFS",
      "duration": "7:58",
      "channel": "Gate Smashers"
     },
     {
      "id": "w5Xawyfrf0s",
      "title": "Uniform Cost Search (UCS)",
      "duration": "10:41",
      "channel": "Gate Smashers",
      "tag": "optional",
      "note": "UCS, completes the \"comparison of uninformed strategies\" (UCS not explicitly in CE syllabus)"
     },
     {
      "id": "0-vP781wblQ",
      "title": "Iterative Deepening DFS (IDDFS)",
      "duration": "5:11",
      "channel": "Gate Smashers"
     },
     {
      "id": "rEema9uQ02c",
      "title": "Bidirectional Search",
      "duration": "8:47",
      "channel": "Gate Smashers"
     },
     {
      "id": "5F9YzkpnaRw",
      "title": "Heuristics: What They Are and How to Calculate Them",
      "duration": "12:57",
      "channel": "Gate Smashers"
     },
     {
      "id": "_CrEYrcImv0",
      "title": "8-Puzzle Problem without Heuristics",
      "duration": "11:05",
      "channel": "Gate Smashers"
     },
     {
      "id": "jbw6nWFWxDk",
      "title": "Depth-Limited Search (DLS)",
      "duration": "13:11",
      "channel": "Gate Smashers"
     },
     {
      "id": "nmWGhb9E4es",
      "title": "8-Puzzle Problem with Heuristics",
      "duration": "11:07",
      "channel": "Gate Smashers"
     },
     {
      "id": "7ffDUDjwz5E",
      "title": "Best-First Search",
      "duration": "14:41",
      "channel": "Gate Smashers"
     },
     {
      "id": "h-AfcPvpld4",
      "title": "Generate and Test",
      "duration": "7:58",
      "channel": "Gate Smashers",
      "tag": "optional",
      "note": "Generate & Test (in VIT AI&DS/CSE-AIML AI syllabi, not CE)"
     },
     {
      "id": "3SiWtAnUROs",
      "title": "Hill Climbing",
      "duration": "10:14",
      "channel": "Gate Smashers"
     },
     {
      "id": "ct9rpyxbgaE",
      "title": "Simulated Annealing vs Hill Climbing",
      "duration": "6:21",
      "channel": "Easy Engineering Classes",
      "tag": "optional",
      "note": "hill-climbing limitations and the simulated-annealing remedy"
     },
     {
      "id": "tvAh0JZF2YE",
      "title": "A* Search",
      "duration": "14:34",
      "channel": "Gate Smashers"
     },
     {
      "id": "xz1Nq6cZejI",
      "title": "Admissibility of A*: Underestimation and Overestimation",
      "duration": "12:25",
      "channel": "Gate Smashers"
     },
     {
      "id": "lusRf5v-TI0",
      "title": "A* Search: Solved Example",
      "duration": "9:57",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "extra exam-style A* numerical (route-finding graph, f=g+h table)"
     },
     {
      "id": "u_TE42-uWD0",
      "title": "AO* Search",
      "duration": "13:23",
      "channel": "Gate Smashers",
      "tag": "optional",
      "note": "AO* / AND-OR graphs (not in CE syllabus)"
     },
     {
      "id": "HahoNumgTCU",
      "title": "Means-Ends Analysis: Solved Example",
      "duration": "8:04",
      "channel": "Mahesh Huddar",
      "tag": "optional",
      "note": "Means-Ends Analysis (not in CE syllabus)"
     },
     {
      "id": "FFzdXJ49KAI",
      "title": "Introduction to Game Playing",
      "duration": "7:07",
      "channel": "Gate Smashers"
     },
     {
      "id": "Ntu8nNBL28o",
      "title": "Minimax Algorithm",
      "duration": "12:29",
      "channel": "Gate Smashers"
     },
     {
      "id": "tDv7lrklaQE",
      "title": "Minimax: Solved Example",
      "duration": "8:24",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "minimax solved game-tree numerical"
     },
     {
      "id": "dEs_kbvu_0s",
      "title": "Alpha-Beta Pruning",
      "duration": "16:21",
      "channel": "Gate Smashers"
     },
     {
      "id": "9D1hVGumxCo",
      "title": "Alpha-Beta Pruning: Solved Example",
      "duration": "8:22",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "alpha-beta pruning solved tree (which branches are cut)"
     },
     {
      "id": "-tgVpUgsQ5k",
      "title": "BFS in C++",
      "duration": "19:39",
      "channel": "take U forward",
      "tag": "cpp",
      "note": "19:39",
      "lang": "C++",
      "algorithm": "BFS"
     },
     {
      "id": "Qzf1a--rhp8",
      "title": "DFS in C++",
      "duration": "20:16",
      "channel": "take U forward",
      "tag": "cpp",
      "note": "20:16",
      "lang": "C++",
      "algorithm": "DFS"
     },
     {
      "id": "icZj67PTFhc",
      "title": "A* Path Planning in Code",
      "duration": "31:17",
      "channel": "javidx9",
      "tag": "cpp",
      "note": "31:18",
      "lang": "C++",
      "algorithm": "A*"
     },
     {
      "id": "sSymdU3jrGg",
      "title": "N-Queens with Hill Climbing in C",
      "duration": "8:42",
      "channel": "Clarity Education",
      "tag": "cpp",
      "note": "8:43; no C++ video found",
      "lang": "C",
      "algorithm": "hill climbing"
     },
     {
      "id": "StXYf5xO-kw",
      "title": "Unbeatable Tic-Tac-Toe AI with Minimax in C++",
      "duration": "12:00",
      "channel": "ByteClocker",
      "tag": "cpp",
      "note": "12:00",
      "lang": "C++",
      "algorithm": "minimax"
     },
     {
      "id": "4ig0c0b9AW4",
      "title": "Speeding Up Minimax with Alpha-Beta Pruning",
      "duration": "4:54",
      "channel": "ByteClocker",
      "tag": "cpp",
      "note": "4:55",
      "lang": "C++",
      "algorithm": "alpha-beta"
     }
    ]
   },
   {
    "id": "aiml-u3",
    "code": "AIML-U3",
    "title": "Supervised Learning",
    "lectures": [
     {
      "id": "Y4qO9unerGs",
      "title": "Introduction to Machine Learning",
      "duration": "12:01",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "4dwsSz_fNSQ",
      "title": "Supervised, Unsupervised and Reinforcement Learning",
      "duration": "9:28",
      "channel": "Gate Smashers"
     },
     {
      "id": "lzGKRSvs5HM",
      "title": "Linear Regression",
      "duration": "14:20",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "QcPycBZomac",
      "title": "Linear Regression: Solved Example",
      "duration": "5:29",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "least-squares slope/intercept numerical for linear regression"
     },
     {
      "id": "_OyKjstWe80",
      "title": "Multiple Linear Regression: Solved Example",
      "duration": "8:09",
      "channel": "Mahesh Huddar",
      "tag": "optional",
      "note": "multiple linear regression numerical"
     },
     {
      "id": "HYE9ruNDESA",
      "title": "Linear vs Logistic Regression",
      "duration": "6:27",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "sDv4f4s2SB8",
      "title": "Gradient Descent, Step by Step",
      "duration": "23:54",
      "channel": "StatQuest with Josh Starmer",
      "tag": "added",
      "note": "cost function and gradient-descent fitting of regression (also supports U6 optimizers)"
     },
     {
      "id": "Ti7c-Hz7GSM",
      "title": "Regression Metrics: MSE, MAE, RMSE and R²",
      "duration": "43:55",
      "channel": "CampusX",
      "tag": "added",
      "note": "evaluation of regression models (MAE/MSE/RMSE/R2)"
     },
     {
      "id": "x74JPEneGA8",
      "title": "Logistic Regression",
      "duration": "8:53",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "CJjSPCslxqQ",
      "title": "K-Nearest Neighbours (KNN): Solved Example",
      "duration": "7:58",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "rbi1ukfBK6E",
      "title": "Choosing K in KNN",
      "duration": "9:16",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "9sbYn15Y7MI",
      "title": "Naive Bayes Classifier: Solved Example",
      "duration": "9:46",
      "channel": "5 Minutes Engineering",
      "tag": "optional",
      "note": "Naive Bayes numerical (not in CE syllabus; frequently asked elsewhere)"
     },
     {
      "id": "RVuy1ezN_qA",
      "title": "Decision Trees, Part 1",
      "duration": "8:49",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "ffZ0ShPi-wg",
      "title": "Decision Trees, Part 2: Building the Tree",
      "duration": "6:42",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "coOTEc-0OGw",
      "title": "Decision Trees with ID3: Solved Example",
      "duration": "23:53",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "ID3 entropy / information-gain full numerical"
     },
     {
      "id": "zNYdkpAcP-g",
      "title": "Decision Trees with Gini Index: Solved Example",
      "duration": "14:18",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "Gini index / CART split numerical"
     },
     {
      "id": "xLkk6MUrvrw",
      "title": "Support Vector Machines (SVM), Part 1",
      "duration": "7:48",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "0MJTaPoHv-g",
      "title": "Support Vector Machines (SVM), Part 2",
      "duration": "7:20",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "owsAQ_fiwIw",
      "title": "Non-Linear SVM and Kernel Functions",
      "duration": "6:28",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "rhz7AGlO5fw",
      "title": "SVM Hyperplane: Solved Example",
      "duration": "11:36",
      "channel": "Mahesh Huddar",
      "tag": "optional",
      "note": "SVM hyperplane numerical (syllabus says \"conceptual\")"
     },
     {
      "id": "LNrBcDfUhq0",
      "title": "Ensemble Learning",
      "duration": "7:12",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "kW4XSvuBtDw",
      "title": "Bagging (Bootstrap Aggregation)",
      "duration": "6:42",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "CV9PE3iTjPI",
      "title": "Boosting",
      "duration": "9:32",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "LsK-xG1cLYA",
      "title": "AdaBoost",
      "duration": "20:54",
      "channel": "StatQuest with Josh Starmer",
      "tag": "added",
      "note": "boosting mechanics (sample weights, amount of say)"
     },
     {
      "id": "WkFtIqWmX9o",
      "title": "Random Forest",
      "duration": "11:27",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "1f61P_TQvbk",
      "title": "Training and Testing Phases",
      "duration": "10:04",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "bTzocAdTlj4",
      "title": "Train-Test Split with Python",
      "duration": "7:30",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "tYMMgwp3D10",
      "title": "K-Fold Cross-Validation",
      "duration": "9:52",
      "channel": "Gate Smashers"
     },
     {
      "id": "XTyEpR0oRuQ",
      "title": "Leave-P-Out and Leave-One-Out Cross-Validation",
      "duration": "7:14",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "AyP85ocS-8Y",
      "title": "Confusion Matrix: Accuracy, Error Rate, Precision and Recall",
      "duration": "8:22",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "n5pD4CglwPk",
      "title": "Precision and Recall",
      "duration": "8:44",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "01GlhWoZ-Oc",
      "title": "F1 Score",
      "duration": "6:13",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "yvIuKK-HFxo",
      "title": "ROC Curve",
      "duration": "10:01",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "7qzZYw0AjHE",
      "title": "AUC (Area Under the ROC Curve)",
      "duration": "9:57",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "ICCA3-7a5bw",
      "title": "Overfitting and Underfitting",
      "duration": "9:16",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "9hU2RZ_Y3DA",
      "title": "Ridge and Lasso Regression",
      "duration": "14:10",
      "channel": "Gate Smashers",
      "tag": "added",
      "note": "regularisation, the \"basic techniques to eliminate overfitting\" clause"
     },
     {
      "id": "L8h2CHh5KJ4",
      "title": "Bias and Variance",
      "duration": "7:52",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "viV_53s97Nw",
      "title": "The Bias-Variance Trade-off",
      "duration": "8:49",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "hGZJtBUbnAk",
      "title": "Linear Regression from Scratch in C++",
      "duration": "14:58",
      "channel": "Deep Learning with Yacine",
      "tag": "cpp",
      "note": "14:58",
      "lang": "C++",
      "algorithm": "linear regression (GD)"
     },
     {
      "id": "tEF5zxjOxdQ",
      "title": "Logistic Regression in C++",
      "duration": "5:15",
      "channel": "Carter",
      "tag": "cpp",
      "note": "5:15",
      "lang": "C++",
      "algorithm": "logistic regression"
     },
     {
      "id": "E1K9SZCm0fQ",
      "title": "ML in C++, Part 1: Extract, Transform, Load (ETL)",
      "duration": "1:08:07",
      "channel": "Gerard Taylor",
      "tag": "cpp",
      "note": "1:08:07",
      "lang": "C++",
      "algorithm": "KNN"
     },
     {
      "id": "oCF8QwJ_1-A",
      "title": "ML in C++, Part 2: K-Nearest Neighbours",
      "duration": "1:04:01",
      "channel": "Gerard Taylor",
      "tag": "cpp",
      "note": "1:04:02",
      "lang": "C++",
      "algorithm": "KNN"
     },
     {
      "id": "LDRbO9a6XPU",
      "title": "Decision Tree Classifier from Scratch",
      "duration": "9:52",
      "channel": "Google for Developers",
      "tag": "cpp",
      "note": "9:53; pure Python CART/Gini; C++ ref juliangaal/dtree",
      "lang": "Python",
      "algorithm": "decision tree"
     },
     {
      "id": "M0sQdMnNoNQ",
      "title": "Building a Decision Tree in C++",
      "duration": "18:57",
      "channel": "TehFingergunz",
      "tag": "cpp",
      "note": "18:57",
      "lang": "C++",
      "algorithm": "decision tree"
     },
     {
      "id": "kFwe2ZZU7yw",
      "title": "Random Forest from Scratch in Python",
      "duration": "13:31",
      "channel": "AssemblyAI",
      "tag": "cpp",
      "note": "13:31; no C++ video; C++ ref ComePerin/RandomForest",
      "lang": "Python",
      "algorithm": "random forest"
     },
     {
      "id": "T9UcK-TxQGw",
      "title": "SVM from Scratch in Python",
      "duration": "14:44",
      "channel": "AssemblyAI",
      "tag": "cpp",
      "note": "14:45; hinge-loss GD; C++ ref koba-jon/svm_cpp",
      "lang": "Python",
      "algorithm": "SVM"
     },
     {
      "id": "TLInuAorxqE",
      "title": "Naive Bayes from Scratch in Python",
      "duration": "14:37",
      "channel": "AssemblyAI",
      "tag": "cpp",
      "note": "14:37; optional; C++ ref lrvine/Bayesian",
      "lang": "Python",
      "algorithm": "Naive Bayes"
     }
    ]
   },
   {
    "id": "aiml-u4",
    "code": "AIML-U4",
    "title": "Unsupervised Learning",
    "lectures": [
     {
      "id": "CLKW6uWJtTc",
      "title": "K-Means Clustering",
      "duration": "7:25",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "KzJORp8bgqs",
      "title": "K-Means Clustering: Solved Example",
      "duration": "8:54",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "full multi-iteration k-means numerical"
     },
     {
      "id": "ChBxx4aR-bY",
      "title": "K-Medoids Clustering: Solved Example",
      "duration": "11:45",
      "channel": "Mahesh Huddar",
      "tag": "optional",
      "note": "K-medoids (not in CE syllabus)"
     },
     {
      "id": "7enWesSofhg",
      "title": "Hierarchical Clustering: Agglomerative and Divisive",
      "duration": "7:11",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "EFhcDnw7RGY",
      "title": "Single-Linkage Agglomerative Clustering, Part 1",
      "duration": "11:21",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "G_Ob1k28ZJo",
      "title": "Single-Linkage Agglomerative Clustering, Part 2",
      "duration": "7:48",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "0A0wtto9wHU",
      "title": "Complete-Linkage Agglomerative Clustering: Solved Example",
      "duration": "8:20",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "complete-linkage dendrogram numerical"
     },
     {
      "id": "bn4gHhwSG68",
      "title": "Average-Linkage Agglomerative Clustering: Solved Example",
      "duration": "8:11",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "average-linkage dendrogram numerical"
     },
     {
      "id": "gFS_zmgvW_c",
      "title": "DBSCAN: Solved Example",
      "duration": "15:18",
      "channel": "Gate Smashers",
      "tag": "optional",
      "note": "density-based clustering (not in CE syllabus)"
     },
     {
      "id": "83x5X66uWK0",
      "title": "Principal Component Analysis (PCA), Part 1",
      "duration": "9:07",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "o0NNUeWNnL4",
      "title": "Principal Component Analysis (PCA), Part 2: Solved Example",
      "duration": "12:46",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "wW1tgWtkj4I",
      "title": "Elbow and Silhouette Methods for K-Means",
      "duration": "9:45",
      "channel": "Mahesh Huddar"
     },
     {
      "id": "oukd7h5uSIQ",
      "title": "Clustering Evaluation: Silhouette Coefficient",
      "duration": "6:22",
      "channel": "The MaxX Academy"
     },
     {
      "id": "knXGdIUExBY",
      "title": "ML in C++, Part 3: K-Means Clustering",
      "duration": "1:07:09",
      "channel": "Gerard Taylor",
      "tag": "cpp",
      "note": "1:07:10",
      "lang": "C++",
      "algorithm": "K-means"
     },
     {
      "id": "Ka5i9TVUT-E",
      "title": "Agglomerative Clustering in Python",
      "duration": "37:23",
      "channel": "CampusX",
      "tag": "cpp",
      "note": "37:23; no C++ video; may use scipy/sklearn; C++ ref cdalitz/hclust-cpp (advanced)",
      "lang": "Python",
      "algorithm": "hierarchical clustering"
     },
     {
      "id": "ifxUSa5r_Ls",
      "title": "Principal Component Analysis in C++",
      "duration": "50:10",
      "channel": "QuantitativeBytes",
      "tag": "cpp",
      "note": "50:11",
      "lang": "C++",
      "algorithm": "PCA"
     },
     {
      "id": "87ogbzhXUxo",
      "title": "DBSCAN in C++",
      "duration": "7:36",
      "channel": "Modern C++",
      "tag": "cpp",
      "note": "7:36",
      "lang": "C++",
      "algorithm": "DBSCAN"
     }
    ]
   },
   {
    "id": "aiml-u5",
    "code": "AIML-U5",
    "title": "Time Series Analysis and Forecasting",
    "lectures": [
     {
      "id": "lcS0jiNoj6o",
      "title": "What is a Time Series?",
      "duration": "8:29",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "qnAWC-18gfI",
      "title": "Time Series Analysis, Part 1: Overview",
      "duration": "11:28",
      "channel": "Tech Classes"
     },
     {
      "id": "r5Zqu1wwLLM",
      "title": "Time Series Analysis, Part 2: Time Series Data",
      "duration": "10:55",
      "channel": "Tech Classes"
     },
     {
      "id": "XXPBcxlJtQk",
      "title": "Time Series Decomposition: Trend, Seasonality and Residual",
      "duration": "15:09",
      "channel": "Tech Classes",
      "tag": "added",
      "note": "components and decomposition of time series (background for ARIMA/SARIMA seasonality)"
     },
     {
      "id": "jqJVOECJUYQ",
      "title": "Moving Averages and Exponential Smoothing",
      "duration": "13:30",
      "channel": "Tech Classes",
      "tag": "optional",
      "note": "MA / WMA / exponential smoothing forecasting methods"
     },
     {
      "id": "k_HN0wOKDd0",
      "title": "Forecasting with Exponential Smoothing",
      "duration": "4:59",
      "channel": "Joshua Emmanuel",
      "tag": "optional",
      "note": "exponential-smoothing hand numerical with MSE evaluation"
     },
     {
      "id": "Da-nWryjdrw",
      "title": "Stationarity: Weak and Strict",
      "duration": "14:01",
      "channel": "Tech Classes"
     },
     {
      "id": "eC2tS8-a9Ak",
      "title": "Making a Time Series Stationary",
      "duration": "17:43",
      "channel": "Tech Classes"
     },
     {
      "id": "EU8yO5WIOrg",
      "title": "Autocorrelation (ACF) and Partial Autocorrelation (PACF)",
      "duration": "14:33",
      "channel": "Tech Classes"
     },
     {
      "id": "zB4nuPKCRmI",
      "title": "Forecasting Models: AR, MA, ARMA, ARIMA, SARIMA and VAR",
      "duration": "32:48",
      "channel": "Tech Classes"
     },
     {
      "id": "UAWrbUbQtp8",
      "title": "Forecast Evaluation Metrics: MAE, MAPE, RMSE, AIC and BIC",
      "duration": "9:00",
      "channel": "Tech Classes"
     },
     {
      "id": "xDVOwL1fAZI",
      "title": "Autoregressive Model in Python",
      "duration": "13:45",
      "channel": "Egor Howell",
      "tag": "cpp",
      "note": "13:46; likely statsmodels; C ref rafat/ctsa",
      "lang": "Python",
      "algorithm": "AR / ARIMA basics"
     }
    ]
   },
   {
    "id": "aiml-u6",
    "code": "AIML-U6",
    "title": "Introduction to Neural Networks",
    "lectures": [
     {
      "id": "EYeF2e2IKEo",
      "title": "Introduction to Neural Networks",
      "duration": "11:20",
      "channel": "Gate Smashers"
     },
     {
      "id": "5PWHcSRn2W4",
      "title": "McCulloch-Pitts Neuron Model",
      "duration": "6:31",
      "channel": "Easy Engineering Classes",
      "tag": "optional",
      "note": "McCulloch-Pitts neuron (historical basis of the perceptron)"
     },
     {
      "id": "FKJeFvDgyTA",
      "title": "The Perceptron: Single-Layer Neural Network",
      "duration": "22:56",
      "channel": "Krish Naik Hindi"
     },
     {
      "id": "zmIzNBMsQYQ",
      "title": "Perceptron Training Rule: AND Gate Example",
      "duration": "6:55",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "perceptron learning-rule weight-update numerical (AND gate)"
     },
     {
      "id": "sgaGp6ENSa0",
      "title": "Linear Separability: AND, OR and XOR",
      "duration": "9:21",
      "channel": "Easy Engineering Classes",
      "tag": "added",
      "note": "linear separability / why a single perceptron cannot do XOR"
     },
     {
      "id": "svZBH0_qSt0",
      "title": "Feed-Forward Neural Networks",
      "duration": "3:54",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "6B9kPHXlcQQ",
      "title": "Forward Propagation in Multi-Layer Networks",
      "duration": "14:36",
      "channel": "Krish Naik Hindi"
     },
     {
      "id": "83E3g9a4Psg",
      "title": "Backpropagation and Weight Updates",
      "duration": "12:33",
      "channel": "Krish Naik Hindi"
     },
     {
      "id": "k3B8ZoxTpOk",
      "title": "Chain Rule in Backpropagation",
      "duration": "12:08",
      "channel": "Krish Naik Hindi"
     },
     {
      "id": "tUoUdOdTkRw",
      "title": "Backpropagation: Solved Example",
      "duration": "14:30",
      "channel": "Mahesh Huddar",
      "tag": "added",
      "note": "backpropagation forward and backward pass numerical with weight updates"
     },
     {
      "id": "llfbUEAPCC4",
      "title": "The Vanishing Gradient Problem",
      "duration": "14:21",
      "channel": "Krish Naik Hindi",
      "tag": "added",
      "note": "vanishing gradient (why ReLU over sigmoid; activation-function questions)"
     },
     {
      "id": "hgARO7_a0n0",
      "title": "Why Activation Functions Are Needed",
      "duration": "8:42",
      "channel": "Gate Smashers"
     },
     {
      "id": "0Zo47Ry8RRw",
      "title": "Sigmoid Activation",
      "duration": "12:16",
      "channel": "Gate Smashers"
     },
     {
      "id": "LMn3hdBOp4c",
      "title": "Tanh Activation",
      "duration": "8:11",
      "channel": "Gate Smashers"
     },
     {
      "id": "xyo2ELUOpqg",
      "title": "ReLU and Leaky ReLU",
      "duration": "8:17",
      "channel": "Gate Smashers"
     },
     {
      "id": "qgcY4OK97Ok",
      "title": "Softmax Activation",
      "duration": "6:31",
      "channel": "Gate Smashers"
     },
     {
      "id": "ceA9Pf1lKNs",
      "title": "Activation Functions and Their Use Cases",
      "duration": "6:17",
      "channel": "Gate Smashers"
     },
     {
      "id": "Ffv7L5avJ3M",
      "title": "Loss Functions in Neural Networks",
      "duration": "5:53",
      "channel": "Gate Smashers"
     },
     {
      "id": "vtOI7NgXMQQ",
      "title": "Gradient Descent: How Models Minimise Loss",
      "duration": "9:35",
      "channel": "Gate Smashers"
     },
     {
      "id": "2ve5ALQR6RY",
      "title": "Optimisers: SGD, RMSprop and Adam",
      "duration": "6:58",
      "channel": "Piyush Z"
     },
     {
      "id": "0_GUEM0Jgdw",
      "title": "Epochs, Batch Size and Iterations",
      "duration": "10:29",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "AyP85ocS-8Y",
      "title": "Confusion Matrix: Accuracy, Error Rate, Precision and Recall",
      "duration": "8:22",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "ICCA3-7a5bw",
      "title": "Overfitting and Underfitting",
      "duration": "9:16",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "kiRf-mGCP-U",
      "title": "Coding a Perceptron in C++",
      "duration": "25:54",
      "channel": "William Munsch",
      "tag": "cpp",
      "note": "25:54",
      "lang": "C++",
      "algorithm": "perceptron"
     },
     {
      "id": "sK9AbJ4P8ao",
      "title": "Neural Network Implementation in C++",
      "duration": "1:05:24",
      "channel": "CodeWode",
      "tag": "cpp",
      "note": "1:05:24",
      "lang": "C++",
      "algorithm": "MLP + backprop"
     },
     {
      "id": "k_VdZVJeEyg",
      "title": "Artificial Neural Network from Scratch in C++",
      "duration": "1:20:40",
      "channel": "Coding Man (Itan)",
      "tag": "cpp",
      "note": "1:20:40",
      "lang": "C++",
      "algorithm": "MLP + backprop"
     }
    ]
   }
  ]
 },
 {
  "id": "cns",
  "code": "CNS",
  "title": "Cryptography & Network Security",
  "summary": "Security principles, cryptographic building blocks, network defenses, and the attacks and penetration-testing methods used against them.",
  "modules": [
   {
    "id": "cns-u1",
    "code": "CNS-U1",
    "title": "Information Security",
    "lectures": [
     {
      "id": "CrLRFn5O_F8",
      "title": "Security Goals: Confidentiality, Integrity and Availability",
      "duration": "6:32",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "lvARQKJnwp0",
      "title": "Elements of Information Security",
      "duration": "9:58",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "cMOWZkYVleg",
      "title": "Security Policy",
      "duration": "9:26",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "fKFKThuUdnI",
      "title": "Symmetric Key Cryptography",
      "duration": "7:42",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "yvf3lgBxdrA",
      "title": "Asymmetric Key Cryptography",
      "duration": "9:06",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "H7w4ZmaFzfg",
      "title": "Symmetric vs Asymmetric Cryptography",
      "duration": "5:31",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "dOKXCCwlwCk",
      "title": "Stream Ciphers",
      "duration": "7:02",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "aGxdQxO0nEo",
      "title": "Block Ciphers",
      "duration": "6:02",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "It0KU1kyMUQ",
      "title": "Block Cipher Modes: Electronic Codebook (ECB)",
      "duration": "7:57",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "fueyWs92cvs",
      "title": "Block Cipher Modes: Cipher Block Chaining (CBC)",
      "duration": "7:38",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "QqcctEPQKuU",
      "title": "Block Cipher Modes: Cipher Feedback (CFB)",
      "duration": "11:09",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "pypos_NnLfM",
      "title": "Block Cipher Modes: Output Feedback (OFB)",
      "duration": "5:55",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "6X1GkaJpBj0",
      "title": "Block Cipher Modes: Counter (CTR)",
      "duration": "4:50",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "uVeChiA_yv0",
      "title": "Feistel Cipher",
      "duration": "8:03",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "O3JnMMugG44",
      "title": "Modular Arithmetic, Part 1",
      "duration": "8:07",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "wvGicFDnIHE",
      "title": "Modular Arithmetic, Part 2",
      "duration": "6:11",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "0uRL3ymzWig",
      "title": "Euler's Totient Function",
      "duration": "8:26",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "y7sk9XIGdws",
      "title": "Euler's Theorem",
      "duration": "7:14",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "N0aLkfJaX1E",
      "title": "Fermat's Little Theorem",
      "duration": "7:17",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "Qv4NXy5F5IY",
      "title": "RSA Algorithm, Part 1",
      "duration": "14:22",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "-Fsf0ZVjJ4Y",
      "title": "RSA Algorithm, Part 2",
      "duration": "5:00",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "kegrmlWbFQQ",
      "title": "RSA Algorithm, Part 3",
      "duration": "8:55",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "8B1rN1rnTiU",
      "title": "Data Encryption Standard (DES), Part 1",
      "duration": "6:07",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "sL0gD1N-kfM",
      "title": "Data Encryption Standard (DES), Part 2",
      "duration": "5:48",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "6Sycf0wI_q8",
      "title": "Data Encryption Standard (DES), Part 3",
      "duration": "6:23",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "khFqzQVuYRQ",
      "title": "Data Encryption Standard (DES), Part 4",
      "duration": "5:54",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "o-MZgVJP-rI",
      "title": "Advanced Encryption Standard (AES), Part 1",
      "duration": "6:26",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "FRWkzxI1Fcw",
      "title": "Advanced Encryption Standard (AES), Part 2",
      "duration": "4:59",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "4Kfasc_wN-U",
      "title": "Advanced Encryption Standard (AES), Part 3",
      "duration": "8:20",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "dkmR5k_UJ-0",
      "title": "Advanced Encryption Standard (AES), Part 4",
      "duration": "6:10",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "9qh5FZZEEIY",
      "title": "Euclid's Algorithm",
      "duration": "7:28",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "qoXTLPu0Fi4",
      "title": "Euclidean Algorithm: Numericals",
      "duration": "8:56",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "61sph5R5Juw",
      "title": "Extended Euclidean Algorithm",
      "duration": "11:19",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "FnBjew1qMbY",
      "title": "Multiplicative Inverse",
      "duration": "7:46",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "zLNug0LrFiU",
      "title": "Diffie-Hellman Key Exchange",
      "duration": "15:25",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "0NGPhAPKYv4",
      "title": "Elliptic Curve Cryptography (ECC)",
      "duration": "14:32",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "NTztut15D2E",
      "title": "Elliptic Curves: Point Addition and Doubling",
      "duration": "13:16",
      "channel": "Advanced Maths",
      "tag": "added",
      "note": "ECC arithmetic numerical (point add/double)"
     },
     {
      "id": "whzszVIi0qo",
      "title": "Elliptic Curves: Finding Points",
      "duration": "8:50",
      "channel": "Sigma Solver",
      "tag": "added",
      "note": "ECC over Zp: finding points numerical"
     },
     {
      "id": "z0bGaajdp2A",
      "title": "Elliptic Curve Cryptography: Exam Revision",
      "duration": "10:56",
      "channel": "ANISH PHATAKE",
      "tag": "added",
      "note": "ECC exam revision / ECC key exchange (tutorial: ECC over DH)"
     },
     {
      "id": "rGSsEdx0dcU",
      "title": "Double DES and the Meet-in-the-Middle Attack",
      "duration": "14:57",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "_zldFlu7tCM",
      "title": "Triple DES",
      "duration": "6:14",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "4Uo7kivJ0EQ",
      "title": "Weaknesses of DES",
      "duration": "6:53",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "lg1GyrUtOrM",
      "title": "DES Analysis: Avalanche and Completeness Effects",
      "duration": "4:12",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "3NpRhXWWWMQ",
      "title": "Shannon's Confusion and Diffusion",
      "duration": "8:23",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "BPXEy6FzoWU",
      "title": "AES vs DES",
      "duration": "6:44",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "P-H1PAX5oIM",
      "title": "Modulus of a Negative Number",
      "duration": "11:59",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "Fyr9rUWhhTM",
      "title": "Chinese Remainder Theorem",
      "duration": "14:57",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "MaRKRPyCyuA",
      "title": "Algebraic Structures: Groups, Rings and Fields",
      "duration": "5:16",
      "channel": "Bhava Veda"
     },
     {
      "id": "oBL-Cb5GxA0",
      "title": "Rings, Fields and Finite Fields",
      "duration": "13:04",
      "channel": "Neso Academy"
     },
     {
      "id": "WePXQyKX7uo",
      "title": "Simplified DES (S-DES): Key Generation",
      "duration": "6:17",
      "channel": "Mahesh Huddar"
     },
     {
      "id": "_dhjApiDLow",
      "title": "Simplified DES (S-DES): Encryption",
      "duration": "8:25",
      "channel": "Shafiq Refat"
     },
     {
      "id": "XFV8ux_TU9c",
      "title": "Simplified AES (S-AES): Example",
      "duration": "39:27",
      "channel": "Mukesh Chinta"
     },
     {
      "id": "I35NHFMkcgs",
      "title": "RC4 Stream Cipher: KSA and PRGA",
      "duration": "12:46",
      "channel": "Dr Shanti Verma Lectures"
     },
     {
      "id": "cC8kKIvve-M",
      "title": "Attacks on RSA",
      "duration": "11:49",
      "channel": "Computer Science and Engineering "
     },
     {
      "id": "BtxxejQYq34",
      "title": "Security Governance and Risk Management",
      "duration": "4:57",
      "channel": "Unbeaten Learning"
     },
     {
      "id": "ujkNmD3ygoY",
      "title": "Governance, Risk and Compliance (GRC)",
      "duration": "8:43",
      "channel": "InvGate"
     },
     {
      "id": "jHRUesuBVmM",
      "title": "What is a Nonce?",
      "duration": "2:32",
      "channel": "What is cybersecurity?"
     },
     {
      "id": "qYa-WiHwQyY",
      "title": "Randomness in Cryptography",
      "duration": "18:31",
      "channel": "Cryptography"
     }
    ]
   },
   {
    "id": "cns-u2",
    "code": "CNS-U2",
    "title": "Network Security",
    "lectures": [
     {
      "id": "yUeI4nqvNs8",
      "title": "Digital Signatures: Basics",
      "duration": "8:01",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "xwtZBLxbjaU",
      "title": "IPsec Architecture",
      "duration": "5:44",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "V0tk99kA_i8",
      "title": "Security Associations (SA) and Their Parameters",
      "duration": "7:05",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "QLuJYzcWbmM",
      "title": "IPsec Modes: Transport and Tunnel",
      "duration": "5:26",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "baTcW5ofgFo",
      "title": "IPsec: Authentication Header (AH)",
      "duration": "5:52",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "-TAaml6fImY",
      "title": "Authentication Header Modes of Operation",
      "duration": "5:25",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "EPVwhLFT0tY",
      "title": "IPsec: Encapsulating Security Payload (ESP)",
      "duration": "6:57",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "SFT4fBIKskM",
      "title": "ESP Modes: Transport and Tunnel",
      "duration": "6:36",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "SXErMCgrT0o",
      "title": "SSL Protocol Stack",
      "duration": "8:44",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "bm8mB8zYST0",
      "title": "SSL Record Protocol",
      "duration": "8:11",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "Nh5jdNxPL7g",
      "title": "SSL Handshake Protocol",
      "duration": "6:57",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "yeiU5SRSBjU",
      "title": "SSL Alert Protocol",
      "duration": "4:25",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "QakKuZQ4xsw",
      "title": "What is a Firewall?",
      "duration": "4:15",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "Yi2HfNySPUk",
      "title": "Firewall Types: Packet Filter and Application Gateway",
      "duration": "9:49",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "RKp2gnrF_9c",
      "title": "SHA-1, Part 1",
      "duration": "10:52",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "j8SCxp8ROOA",
      "title": "SHA-1, Part 2",
      "duration": "12:53",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "BdDd_Ez4iZs",
      "title": "Network Security Basics",
      "duration": "7:31",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "V0d5VdTIz_c",
      "title": "Network Security Model",
      "duration": "9:17",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "Om4O14irGzA",
      "title": "Message Authentication Codes (MAC)",
      "duration": "14:41",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "SAz7-A6rNKM",
      "title": "Message Authentication Functions",
      "duration": "11:49",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "jNoUtbK8hv4",
      "title": "Hash Functions",
      "duration": "16:59",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "y6e70OKHg7c",
      "title": "Digital Signatures",
      "duration": "12:54",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "jXw-CXYT01M",
      "title": "RSA Digital Signature Scheme",
      "duration": "9:10",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "TPznt04CCpA",
      "title": "SSH (Secure Shell) Protocol",
      "duration": "8:37",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "OuJe0d1NGaM",
      "title": "Kerberos Authentication",
      "duration": "6:43",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "i3uMwpjpca8",
      "title": "Kerberos Version 4 Message Exchange",
      "duration": "7:53",
      "channel": "Chirag Bhalodia",
      "tag": "added",
      "note": "Kerberos step-by-step message exchange"
     },
     {
      "id": "X1TUCeRVv5k",
      "title": "Kerberos: KDC, AS and TGS",
      "duration": "10:53",
      "channel": "Easy Engineering Classes",
      "tag": "added",
      "note": "Kerberos KDC/AS/TGS explanation"
     },
     {
      "id": "zHl7NJ1ABd0",
      "title": "Digital Certificates, PKI and Certificate Authorities",
      "duration": "12:25",
      "channel": "Easy Engineering Classes"
     },
     {
      "id": "3KkdEKImlDg",
      "title": "X.509 Certificates",
      "duration": "4:02",
      "channel": "Unbeaten Learning"
     },
     {
      "id": "D-rdfKDM1Kg",
      "title": "How TLS Works",
      "duration": "5:05",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "_iqm6cMrD6o",
      "title": "HTTPS and TLS",
      "duration": "9:47",
      "channel": "CodeLaw"
     },
     {
      "id": "pBZdYEZdHZo",
      "title": "Hashing and Password Hashing",
      "duration": "9:32",
      "channel": "Technical Haroon "
     },
     {
      "id": "iFvUFZ8G7oM",
      "title": "Salt vs Nonce",
      "duration": "7:49",
      "channel": "MySeeder"
     },
     {
      "id": "Eb0YrPH4GZA",
      "title": "SHA-512",
      "duration": "1:56",
      "channel": "Pooja Patel"
     },
     {
      "id": "qZ1eleFWNnU",
      "title": "SHA-512: Step by Step",
      "duration": "9:49",
      "channel": "Dr Shanti Verma Lectures",
      "tag": "added",
      "note": "SHA-512 / SHA-2 in exam depth"
     },
     {
      "id": "i-W4icLRep8",
      "title": "Authentication and Access Control",
      "duration": "4:53",
      "channel": "Notes Tube "
     },
     {
      "id": "dGaUzXWund4",
      "title": "Multi-Factor Authentication (MFA)",
      "duration": "4:23",
      "channel": "Naved Rizvi"
     },
     {
      "id": "3l8GwLv2f3E",
      "title": "Secure by Design: 10 Principles",
      "duration": "17:28",
      "channel": "IBM Technology",
      "tag": "added",
      "note": "Security by design"
     },
     {
      "id": "pYK802pSufw",
      "title": "Secure Coding Practices",
      "duration": "9:41",
      "channel": "CyberPlatter",
      "tag": "added",
      "note": "Writing secure code"
     },
     {
      "id": "9Ty5SQyu1PI",
      "title": "SAST vs DAST vs IAST vs RASP vs SCA",
      "duration": "9:41",
      "channel": "CyberPlatter"
     },
     {
      "id": "nrhxNNH5lt0",
      "title": "What is DevSecOps?",
      "duration": "8:20",
      "channel": "TechWorld with Nana"
     },
     {
      "id": "HE244moNuXE",
      "title": "OWASP Top 10",
      "duration": "17:22",
      "channel": "Cyberwings Security"
     }
    ]
   },
   {
    "id": "cns-u3",
    "code": "CNS-U3",
    "title": "Cyber Attacks and Penetration Testing",
    "lectures": [
     {
      "id": "szHSgMWYSiQ",
      "title": "Security Attacks: Active and Passive",
      "duration": "8:10",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "tSkh7zqbQwg",
      "title": "Types of Active Attacks",
      "duration": "9:26",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "mjaY0ExSmFU",
      "title": "Active vs Passive Attacks",
      "duration": "6:17",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "OHUps89pDns",
      "title": "Brute-Force Attacks",
      "duration": "7:46",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "eaVBvrhwbk0",
      "title": "Malware: Viruses, Worms, Trojans, Ransomware and Spyware",
      "duration": "9:08",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "ktb7aouxpRw",
      "title": "Security Attacks in Cryptography",
      "duration": "10:55",
      "channel": "Abhishek Sharma"
     },
     {
      "id": "Uava1c51FIw",
      "title": "Cyber Ethics",
      "duration": "11:42",
      "channel": "lets understand stop cramming",
      "tag": "added",
      "note": "Cyber ethics"
     },
     {
      "id": "WWQt85woqaA",
      "title": "Threat Modelling",
      "duration": "12:57",
      "channel": "The Techzeen"
     },
     {
      "id": "BkbUgwZkMys",
      "title": "Attacks at Each OSI Layer",
      "duration": "15:07",
      "channel": "RB EDUCATION HUB "
     },
     {
      "id": "9scmB5BlYPA",
      "title": "DoS and DDoS Attacks",
      "duration": "6:37",
      "channel": "LearnUnlimited"
     },
     {
      "id": "5mOwdZ_qCTw",
      "title": "SYN Flooding",
      "duration": "8:49",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "whxAR4ug8xg",
      "title": "Session Hijacking",
      "duration": "6:45",
      "channel": "Infomax Computer Academy"
     },
     {
      "id": "gv4wx099ut8",
      "title": "ARP Spoofing and Man-in-the-Middle",
      "duration": "8:04",
      "channel": "Cyber Bhudev"
     },
     {
      "id": "2QijB5GtNE4",
      "title": "ARP and DNS Poisoning",
      "duration": "7:28",
      "channel": "Professor Messer"
     },
     {
      "id": "LZ-_E_5MtnE",
      "title": "Phishing: Spear Phishing and Whaling",
      "duration": "4:47",
      "channel": "AI Technical"
     },
     {
      "id": "mWqrA1xZaxs",
      "title": "Buffer Overflow",
      "duration": "5:54",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "L1ej09bLaR4",
      "title": "DoS, SQL Injection, Buffer Overflow and Identity Theft",
      "duration": "23:46",
      "channel": "Edu Desire"
     },
     {
      "id": "nuuymOMOrbw",
      "title": "Web Attacks and Prevention: SQLi, XSS and DDoS",
      "duration": "14:07",
      "channel": "Easy Engineering Classes"
     },
     {
      "id": "lwqACxcFOO0",
      "title": "SQL Injection: Practical Demo",
      "duration": "4:11",
      "channel": "Cyber Aware Hub"
     },
     {
      "id": "q_0fdnSNXsU",
      "title": "Cross-Site Scripting (XSS)",
      "duration": "6:07",
      "channel": "Enlight The Hack"
     },
     {
      "id": "8JAALEF39ZU",
      "title": "Packet Sniffing",
      "duration": "7:41",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "qEBZc0oxCDM",
      "title": "Penetration Testing: Stages and Steps",
      "duration": "6:24",
      "channel": "Technical Haroon "
     },
     {
      "id": "bQh-nhhYcS4",
      "title": "Vulnerability Assessment vs Penetration Testing",
      "duration": "10:30",
      "channel": "Cyber Security Resource"
     },
     {
      "id": "RC3WOxJC6KM",
      "title": "Pentest Planning and Scoping: Rules of Engagement",
      "duration": "13:58",
      "channel": "SecureTechIn",
      "tag": "added",
      "note": "Pen-test scoping, planning, RoE, objectives/limitations (also replaces broken #23)"
     },
     {
      "id": "2Hx8zJJAGLc",
      "title": "Pentest Scoping and Rules of Engagement (RoE)",
      "duration": "3:38",
      "channel": "Akanno Security Labs",
      "tag": "added",
      "note": "Pen-test scoping quick revision"
     },
     {
      "id": "-1dD-CMypA4",
      "title": "Secure SDLC",
      "duration": "28:45",
      "channel": "Cybervie - Ai Engeering | Cybersecurity Training"
     }
    ]
   },
   {
    "id": "cns-u4",
    "code": "CNS-U4",
    "title": "Network And Physical Security",
    "lectures": [
     {
      "id": "mdbgLi-EvCc",
      "title": "Physical Security: Access Control, CCTV and IDS",
      "duration": "15:48",
      "channel": "University Academy"
     },
     {
      "id": "jkoRNz67_eI",
      "title": "Physical Security and Disaster Control",
      "duration": "12:42",
      "channel": "Kanika Vats",
      "tag": "added",
      "note": "Physical access types / physical controls"
     },
     {
      "id": "p3UY1w1O3PA",
      "title": "Crime Prevention Through Environmental Design (CPTED)",
      "duration": "3:57",
      "channel": "ASIS International"
     },
     {
      "id": "MHFT3kTLBpk",
      "title": "OT Security: ICS and SCADA",
      "duration": "21:21",
      "channel": "Simone's CyberSecurity"
     },
     {
      "id": "o8gsGlIkxPI",
      "title": "IoT Protocols: HTTP, MQTT and CoAP",
      "duration": "6:37",
      "channel": "knobly"
     },
     {
      "id": "9eXLa1kurEQ",
      "title": "MQTT Protocol",
      "duration": "6:33",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "EE25b3FuM7E",
      "title": "CoAP Protocol",
      "duration": "7:37",
      "channel": "IoTGyaan"
     },
     {
      "id": "4z7pobOJE7Y",
      "title": "Disaster Recovery Metrics: RTO, RPO and MTD",
      "duration": "3:01",
      "channel": "Cyber Security Entertainment"
     },
     {
      "id": "PxeBjjqdywg",
      "title": "ISO 22301 Business Continuity Management, Part 1",
      "duration": "34:04",
      "channel": "IEVISION IT SERVICES Pvt Ltd"
     },
     {
      "id": "24tPhZXs6-4",
      "title": "Implementing ISO 22301 (BCMS)",
      "duration": "40:54",
      "channel": "IEVISION IT SERVICES Pvt Ltd"
     },
     {
      "id": "-O26Eh3luFg",
      "title": "Business Continuity vs Disaster Recovery",
      "duration": "2:17",
      "channel": "Akita"
     },
     {
      "id": "B6lgGs-Z6nU",
      "title": "BCP vs DRP",
      "duration": "5:30",
      "channel": "Luv Johar Free IT Training Videos",
      "tag": "added",
      "note": "BCMS vs DRMS"
     },
     {
      "id": "EQN0dCEbVu0",
      "title": "Business Continuity and Disaster Recovery Planning",
      "duration": "8:46",
      "channel": "Bijay Kumar",
      "tag": "added",
      "note": "BC/DR planning, testing, maintenance"
     },
     {
      "id": "jWywH3c9Ycc",
      "title": "Business Resilience vs Business Continuity",
      "duration": "4:16",
      "channel": "APMG International"
     },
     {
      "id": "8zxrd6O9QC0",
      "title": "Digital Forensics: Process, Techniques and Tools",
      "duration": "6:33",
      "channel": "WsCube Cyber Security",
      "tag": "added",
      "note": "Intro to digital forensics"
     },
     {
      "id": "NfV6E8CCaYg",
      "title": "The Digital Forensics Process",
      "duration": "12:47",
      "channel": "Last moment tuitions",
      "tag": "added",
      "note": "Digital forensics process / cyber forensics"
     },
     {
      "id": "4oJiBmRqJq4",
      "title": "File Carving, Metadata and Deleted Data Recovery",
      "duration": "8:24",
      "channel": "GlobalTech Infosystems",
      "tag": "added",
      "note": "Data recovery"
     },
     {
      "id": "lfDdrMKyD1o",
      "title": "File Systems in Forensic Investigations",
      "duration": "9:09",
      "channel": "WsCube Cyber Security",
      "tag": "added",
      "note": "OS / file-system forensics"
     },
     {
      "id": "IuBLnSEUGCk",
      "title": "Email Forensics",
      "duration": "6:12",
      "channel": "Guptasmartclasses",
      "tag": "added",
      "note": "Email crimes and violations / email forensics"
     },
     {
      "id": "JJ0gAhH3R2w",
      "title": "Cloud Security: The Five Pillars",
      "duration": "10:11",
      "channel": "SecKnowlogy"
     },
     {
      "id": "afl6hzurcmI",
      "title": "Cloud Security Design Principles",
      "duration": "5:51",
      "channel": "EasyExamNotes.com"
     },
     {
      "id": "SMMemzKTF7s",
      "title": "Cloud Security Threats and Mitigation",
      "duration": "11:35",
      "channel": "Gate Smashers",
      "tag": "added",
      "note": "Cloud threats, risks and solutions"
     },
     {
      "id": "4QzBdeUQ0Dc",
      "title": "AI in Cybersecurity",
      "duration": "6:19",
      "channel": "IBM Technology"
     },
     {
      "id": "cjy5jpRS_S0",
      "title": "Will AI Help or Hurt Cybersecurity?",
      "duration": "10:01",
      "channel": "IBM Technology"
     },
     {
      "id": "mfSr-c9sAjI",
      "title": "Introduction to Blockchain",
      "duration": "8:48",
      "channel": "5 Minutes Engineering",
      "tag": "added",
      "note": "Blockchain intro, decentralized systems & DLT"
     },
     {
      "id": "NG-oONGrRoc",
      "title": "Merkle Trees",
      "duration": "2:54",
      "channel": "Perfect Computer Engineer",
      "tag": "added",
      "note": "Hash & Merkle tree"
     },
     {
      "id": "2VWhJgeQiXE",
      "title": "Types of Blockchain: Public, Private, Hybrid and Consortium",
      "duration": "9:40",
      "channel": "5 Minutes Engineering",
      "tag": "added",
      "note": "Public vs private blockchain"
     },
     {
      "id": "80GC5USD_ds",
      "title": "Consensus in Blockchain",
      "duration": "6:58",
      "channel": "5 Minutes Engineering",
      "tag": "added",
      "note": "Consensus and its types"
     },
     {
      "id": "-2RJz-_8lbo",
      "title": "Smart Contracts",
      "duration": "8:19",
      "channel": "5 Minutes Engineering",
      "tag": "added",
      "note": "Smart contracts"
     },
     {
      "id": "XZD39fYJ0XI",
      "title": "What is Solidity?",
      "duration": "6:09",
      "channel": "5 Minutes Engineering",
      "tag": "added",
      "note": "Solidity basics"
     }
    ]
   }
  ]
 },
 {
  "id": "genai",
  "code": "GenAI",
  "title": "Generative AI",
  "summary": "How generative models work: GANs and VAEs, transformers and attention, large language models, prompt engineering and real applications.",
  "modules": [
   {
    "id": "genai-u1",
    "code": "GenAI-U1",
    "title": "Introduction",
    "lectures": [
     {
      "id": "fHF22Wxuyw4",
      "title": "What is Deep Learning?",
      "duration": "1:06:58",
      "channel": "CampusX"
     },
     {
      "id": "X7iIKPoZ0Sw",
      "title": "The Perceptron",
      "duration": "38:34",
      "channel": "CampusX"
     },
     {
      "id": "7MuiScUkboE",
      "title": "Forward Propagation",
      "duration": "15:31",
      "channel": "CampusX"
     },
     {
      "id": "6M1wWQmcUjQ",
      "title": "Backpropagation",
      "duration": "54:19",
      "channel": "CampusX"
     },
     {
      "id": "xlipqsxc_FY",
      "title": "Discriminative vs Generative Models",
      "duration": "7:04",
      "channel": "Abhishek Mukherjee"
     },
     {
      "id": "9ogirG1ZA-A",
      "title": "Generative vs Discriminative AI Models",
      "duration": "3:12",
      "channel": "Computing For All"
     },
     {
      "id": "hfIUstzHs9A",
      "title": "What Are Generative AI Models?",
      "duration": "8:47",
      "channel": "IBM Technology",
      "tag": "added",
      "note": "Overview and importance of generative models (model families)"
     },
     {
      "id": "G2fqAlgmoPo",
      "title": "Introduction to Generative AI",
      "duration": "22:07",
      "channel": "Google Cloud Tech",
      "tag": "added",
      "note": "Overview of generative models / GenAI vs traditional ML"
     },
     {
      "id": "i8NETqtGHms",
      "title": "TensorFlow in 100 Seconds",
      "duration": "2:39",
      "channel": "Fireship",
      "tag": "added",
      "note": "Quick TensorFlow intro (static computational graph context)"
     },
     {
      "id": "xtWsX54ggxk",
      "title": "TensorFlow Basics: Graphs, Constants and Variables",
      "duration": "14:47",
      "channel": "Code With Aarohi"
     },
     {
      "id": "PcstG8qiObc",
      "title": "TensorFlow Tensor Basics",
      "duration": "22:44",
      "channel": "Patrick Loeber"
     },
     {
      "id": "ORMx45xqWkA",
      "title": "PyTorch in 100 Seconds",
      "duration": "2:42",
      "channel": "Fireship",
      "tag": "added",
      "note": "Quick PyTorch intro; dynamic computation graph contrast"
     },
     {
      "id": "mDsFsnw3SK4",
      "title": "Tensors in PyTorch",
      "duration": "1:14:32",
      "channel": "CampusX"
     },
     {
      "id": "BECZ0UB5AR0",
      "title": "PyTorch Autograd",
      "duration": "54:18",
      "channel": "CampusX"
     }
    ]
   },
   {
    "id": "genai-u2",
    "code": "GenAI-U2",
    "title": "Generative AI Models",
    "lectures": [
     {
      "id": "YG2IaZgEQCA",
      "title": "Autoencoders",
      "duration": "9:28",
      "channel": "Engineer Being"
     },
     {
      "id": "pQcFtak1gho",
      "title": "Autoencoders in Machine Learning",
      "duration": "9:52",
      "channel": "Education Point Online"
     },
     {
      "id": "qJeaCHQ1k2w",
      "title": "Variational Autoencoders, Animated",
      "duration": "20:09",
      "channel": "Deepia"
     },
     {
      "id": "AjQoonqeJ6s",
      "title": "Introduction to Variational Autoencoders (VAEs)",
      "duration": "7:05",
      "channel": "Analytics With Rajat"
     },
     {
      "id": "9zKuYvjFFS8",
      "title": "Variational Autoencoders",
      "duration": "15:05",
      "channel": "Arxiv Insights",
      "tag": "added",
      "note": "Variational inference: latent distribution, KL loss, reparameterization trick"
     },
     {
      "id": "HBYQvKlaE0A",
      "title": "Understanding Variational Autoencoders",
      "duration": "29:54",
      "channel": "DeepBean",
      "tag": "added",
      "note": "VAE ELBO derivation / variational inference theory"
     },
     {
      "id": "8wrLjnQ7EWQ",
      "title": "VAE on MNIST with Keras",
      "duration": "34:23",
      "channel": "DigitalSreeni"
     },
     {
      "id": "X_UUl4HrRFk",
      "title": "Generative Adversarial Networks (GANs)",
      "duration": "7:21",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "MXhjEkDr-O8",
      "title": "How GANs Work: Generator and Discriminator",
      "duration": "2:01",
      "channel": "Rochak Duniya"
     },
     {
      "id": "Gib_kiXgnvA",
      "title": "The Maths Behind GANs",
      "duration": "17:04",
      "channel": "Normalized Nerd"
     },
     {
      "id": "Sw9r8CL98N0",
      "title": "Generative Adversarial Networks",
      "duration": "21:21",
      "channel": "Computerphile",
      "tag": "added",
      "note": "Training GANs: adversarial training intuition and dynamics"
     },
     {
      "id": "71Wg3GQGyx0",
      "title": "Conditional GANs (cGAN)",
      "duration": "11:41",
      "channel": "Developers Hutt"
     }
    ]
   },
   {
    "id": "genai-u3",
    "code": "GenAI-U3",
    "title": "Transformer Models and Attention Mechanism",
    "lectures": [
     {
      "id": "4KpRP-YUw6c",
      "title": "Why RNNs? RNNs vs ANNs",
      "duration": "30:19",
      "channel": "CampusX"
     },
     {
      "id": "BjWqCcbusMM",
      "title": "RNN Architecture and Forward Propagation",
      "duration": "41:44",
      "channel": "CampusX"
     },
     {
      "id": "TkOBxzhIySg",
      "title": "Types of RNN: One-to-Many, Many-to-One, Many-to-Many",
      "duration": "22:20",
      "channel": "CampusX"
     },
     {
      "id": "OvCz1acvt-k",
      "title": "Backpropagation Through Time",
      "duration": "33:58",
      "channel": "CampusX"
     },
     {
      "id": "AWHSZzp96kM",
      "title": "Problems with RNNs",
      "duration": "32:18",
      "channel": "CampusX"
     },
     {
      "id": "z7IPBg6MyrU",
      "title": "LSTM, Part 1: What It Is",
      "duration": "42:18",
      "channel": "CampusX"
     },
     {
      "id": "Akv3poqqwI4",
      "title": "LSTM, Part 2: Architecture",
      "duration": "1:10:13",
      "channel": "CampusX"
     },
     {
      "id": "fiqo6uPCJVI",
      "title": "LSTM, Part 3: Next-Word Predictor",
      "duration": "1:00:05",
      "channel": "CampusX"
     },
     {
      "id": "QQfZAoNGQmE",
      "title": "Gated Recurrent Unit (GRU)",
      "duration": "1:26:22",
      "channel": "CampusX"
     },
     {
      "id": "KiL74WsgxoA",
      "title": "Encoder-Decoder (Seq2Seq) Architecture",
      "duration": "1:13:42",
      "channel": "CampusX"
     },
     {
      "id": "rj5V6q6-XUM",
      "title": "Attention Mechanism in Seq2Seq Models",
      "duration": "41:24",
      "channel": "CampusX"
     },
     {
      "id": "0hZT4_fHfNQ",
      "title": "Bahdanau vs Luong Attention",
      "duration": "52:33",
      "channel": "CampusX"
     },
     {
      "id": "zxQyTK8quyY",
      "title": "Transformers, Clearly Explained",
      "duration": "36:15",
      "channel": "StatQuest with Josh Starmer",
      "tag": "added",
      "note": "Concise transformer overview (fast-track revision of the 20 h unit)"
     },
     {
      "id": "BjRVS2wTtcA",
      "title": "Introduction to Transformers",
      "duration": "1:00:05",
      "channel": "CampusX"
     },
     {
      "id": "XnGGmvpDLA0",
      "title": "What is Self-Attention?",
      "duration": "23:21",
      "channel": "CampusX"
     },
     {
      "id": "eMlx5fFNoYc",
      "title": "Attention in Transformers, Step by Step",
      "duration": "26:09",
      "channel": "3Blue1Brown",
      "tag": "added",
      "note": "Visual, concise self-attention / multi-head attention revision"
     },
     {
      "id": "-tCKPl_8Xb8",
      "title": "Self-Attention with Code",
      "duration": "1:23:24",
      "channel": "CampusX"
     },
     {
      "id": "r7mAt0iVqwo",
      "title": "Scaled Dot-Product Attention",
      "duration": "50:42",
      "channel": "CampusX"
     },
     {
      "id": "bX2QwpjsmuA",
      "title": "Multi-Head Attention",
      "duration": "38:27",
      "channel": "CampusX"
     },
     {
      "id": "GeoQBNNqIbM",
      "title": "Positional Encoding",
      "duration": "1:13:15",
      "channel": "CampusX"
     },
     {
      "id": "qti0QPdaelg",
      "title": "Layer Normalisation vs Batch Normalisation",
      "duration": "46:57",
      "channel": "CampusX"
     },
     {
      "id": "Vs87qcdm8l0",
      "title": "Transformer Encoder Architecture",
      "duration": "54:58",
      "channel": "CampusX"
     },
     {
      "id": "m6onaKFzF94",
      "title": "Masked Multi-Head Attention",
      "duration": "1:00:54",
      "channel": "CampusX"
     },
     {
      "id": "smOnJtCevoU",
      "title": "Cross-Attention",
      "duration": "34:07",
      "channel": "CampusX"
     },
     {
      "id": "DI2_hrAulYo",
      "title": "Transformer Decoder Architecture",
      "duration": "48:26",
      "channel": "CampusX"
     },
     {
      "id": "FtsMOzlwxws",
      "title": "Transformer Inference",
      "duration": "45:12",
      "channel": "CampusX"
     },
     {
      "id": "bQ5BoolX9Ag",
      "title": "Decoder-Only Transformers",
      "duration": "36:44",
      "channel": "StatQuest with Josh Starmer",
      "tag": "added",
      "note": "Attention mechanism in generative models (decoder-only, autoregressive generation)"
     },
     {
      "id": "C9QSpl5nmrY",
      "title": "Coding a GPT-Style Transformer in PyTorch",
      "duration": "31:11",
      "channel": "StatQuest with Josh Starmer"
     }
    ]
   },
   {
    "id": "genai-u4",
    "code": "GenAI-U4",
    "title": "Large Language Models",
    "lectures": [
     {
      "id": "8fX3rOjTloc",
      "title": "History of Large Language Models: From LSTMs to ChatGPT",
      "duration": "1:27:06",
      "channel": "CampusX"
     },
     {
      "id": "t1USnXdvoCw",
      "title": "What is a Large Language Model?",
      "duration": "5:59",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "LPZh9BOjkQs",
      "title": "Large Language Models, Briefly",
      "duration": "7:58",
      "channel": "3Blue1Brown",
      "tag": "added",
      "note": "Concise overview of LLMs (pretraining, next-token prediction, RLHF mention)"
     },
     {
      "id": "5sLYAQS9sWQ",
      "title": "How Large Language Models Work",
      "duration": "5:33",
      "channel": "IBM Technology",
      "tag": "added",
      "note": "Overview of LLMs: what they are, how trained, business applications"
     },
     {
      "id": "rrTts5x8JSY",
      "title": "Text Generation with Hugging Face",
      "duration": "26:21",
      "channel": "Thank Code"
     },
     {
      "id": "mIj5ZwS2o3g",
      "title": "Getting Started with Hugging Face",
      "duration": "7:51",
      "channel": "Ai Engineer"
     },
     {
      "id": "t45S_MwAcOw",
      "title": "Transformer Models and BERT",
      "duration": "11:37",
      "channel": "Google Cloud Tech",
      "tag": "added",
      "note": "Pretrained LLM families (BERT, encoder models), essence beyond syllabus"
     },
     {
      "id": "bZcKYiwtw1I",
      "title": "Fine-Tuning LLMs with Hugging Face and PyTorch",
      "duration": "38:55",
      "channel": "Neural Breakdown with AVB"
     },
     {
      "id": "SrYXAd4nMvQ",
      "title": "Fine-Tuning with LoRA and QLoRA",
      "duration": "26:54",
      "channel": "Krish Naik Hindi"
     },
     {
      "id": "eC6Hd1hFvos",
      "title": "Fine-Tuning LLMs with Example Code",
      "duration": "28:18",
      "channel": "Shaw Talebi",
      "tag": "added",
      "note": "Fine-tuning concepts: why/what, full vs PEFT, dataset preparation"
     },
     {
      "id": "T_X4XFwKX8k",
      "title": "Reinforcement Learning from Human Feedback (RLHF)",
      "duration": "11:28",
      "channel": "IBM Technology",
      "tag": "added",
      "note": "RLHF / alignment fine-tuning (essence, optional)"
     },
     {
      "id": "6aCGEOyP8Xk",
      "title": "AI Chatbots in Customer Support",
      "duration": "12:56",
      "channel": "Unisoul Stories"
     },
     {
      "id": "T-D1OfcDW1M",
      "title": "Retrieval-Augmented Generation (RAG)",
      "duration": "6:35",
      "channel": "IBM Technology",
      "tag": "added",
      "note": "Customer-support case study: solution to hallucination/knowledge gaps (RAG)"
     }
    ]
   },
   {
    "id": "genai-u5",
    "code": "GenAI-U5",
    "title": "Prompt Engineering",
    "lectures": [
     {
      "id": "GJcR-2Q0ZYs",
      "title": "Prompting Techniques: Zero-Shot, Few-Shot and Chain-of-Thought",
      "duration": "5:46",
      "channel": "AI SayI"
     },
     {
      "id": "sW5xoicq5TY",
      "title": "Zero-Shot, One-Shot and Few-Shot Prompting",
      "duration": "3:46",
      "channel": "Analytics Vidhya"
     },
     {
      "id": "1c9iyoVIwDs",
      "title": "Four Methods of Prompt Engineering",
      "duration": "12:41",
      "channel": "IBM Technology",
      "tag": "added",
      "note": "Types of prompts and their uses (beyond zero/few-shot)"
     },
     {
      "id": "_2aHFh4jgj8",
      "title": "Prompt Engineering: Beginner to Pro",
      "duration": "16:23",
      "channel": "Vishnu Suthar"
     },
     {
      "id": "zYGDpG-pTho",
      "title": "RAG vs Fine-Tuning vs Prompt Engineering",
      "duration": "13:10",
      "channel": "IBM Technology"
     },
     {
      "id": "6SO-8FcSkz4",
      "title": "Prompt Engineering vs RAG vs Fine-Tuning",
      "duration": "17:48",
      "channel": "Krish Naik"
     },
     {
      "id": "3TGqlQxpuU0",
      "title": "Prompts in LangChain",
      "duration": "1:18:33",
      "channel": "CampusX"
     },
     {
      "id": "nlz9j-r0U9U",
      "title": "Introduction to LangChain",
      "duration": "37:44",
      "channel": "CampusX"
     },
     {
      "id": "RPFUAD3SvGU",
      "title": "LangChain Prompt Templates",
      "duration": "10:23",
      "channel": "Tech with Akshaykumar"
     },
     {
      "id": "s8uiqVjdeXU",
      "title": "LangChain Prompt Templates in Practice",
      "duration": "11:46",
      "channel": "learn by doing it"
     }
    ]
   },
   {
    "id": "genai-u6",
    "code": "GenAI-U6",
    "title": "Generative AI Applications",
    "lectures": [
     {
      "id": "NRmAXDWJVnU",
      "title": "What is Generative AI?",
      "duration": "5:02",
      "channel": "Simplilearn"
     },
     {
      "id": "vW9fIro6N6g",
      "title": "Generative AI in Business: Five Use Cases",
      "duration": "14:16",
      "channel": "AltexSoft"
     },
     {
      "id": "zizonToFXDs",
      "title": "Introduction to Large Language Models",
      "duration": "15:46",
      "channel": "Google Cloud Tech",
      "tag": "added",
      "note": "Text generation applications and LLM use cases"
     },
     {
      "id": "Rke0V_VkF3c",
      "title": "How AI Image Generation Works: DALL-E, Stable Diffusion and Midjourney",
      "duration": "15:41",
      "channel": "AltexSoft"
     },
     {
      "id": "iv-5mZ_9CPY",
      "title": "How AI Image and Video Generation Works",
      "duration": "37:20",
      "channel": "3Blue1Brown"
     },
     {
      "id": "1CIpzeNxIhU",
      "title": "How Diffusion Image Generators Work",
      "duration": "17:50",
      "channel": "Computerphile",
      "tag": "added",
      "note": "Image generation via diffusion models (concise)"
     },
     {
      "id": "bp7Qb8QY1Pw",
      "title": "How AI Sound and Music Generation Works",
      "duration": "18:11",
      "channel": "AltexSoft"
     },
     {
      "id": "Y037cY_2JFk",
      "title": "How AI Music Works",
      "duration": "9:16",
      "channel": "Busy Works Beats"
     },
     {
      "id": "3OGpbWLQQbo",
      "title": "Generative AI in Healthcare: Current and Future Uses",
      "duration": "11:05",
      "channel": "AHealthcareZ - Healthcare Finance Explained"
     },
     {
      "id": "nOo-ReFy5c4",
      "title": "Generative AI in Finance and Banking",
      "duration": "9:23",
      "channel": "Generative"
     },
     {
      "id": "Ivn4Gi0aCfc",
      "title": "How Generative AI Is Transforming Healthcare",
      "duration": "5:37",
      "channel": "Google Cloud"
     },
     {
      "id": "-iOggHCByFw",
      "title": "AI Use Cases in Banking and Finance",
      "duration": "6:10",
      "channel": "Data Talent Advisors"
     },
     {
      "id": "GX7pokuiOrw",
      "title": "Ethical Considerations and Challenges in Generative AI",
      "duration": "18:12",
      "channel": "NIIT"
     },
     {
      "id": "cfqtFvWOfg0",
      "title": "Why LLMs Hallucinate",
      "duration": "9:37",
      "channel": "IBM Technology",
      "tag": "added",
      "note": "Challenges in deploying generative AI models (hallucination, reliability)"
     },
     {
      "id": "AmKIW75EjEo",
      "title": "AI Video Generation: From VideoGAN to Sora",
      "duration": "2:05",
      "channel": "G Art"
     }
    ]
   }
  ]
 },
 {
  "id": "ip",
  "code": "IP",
  "title": "Image Processing",
  "summary": "Digital image fundamentals, enhancement, segmentation, morphological operations, feature extraction and compression.",
  "modules": [
   {
    "id": "ip-u1",
    "code": "IP-U1",
    "title": "Introduction of Image Processing",
    "lectures": [
     {
      "id": "aduibjn0ehM",
      "title": "Introduction to Digital Image Processing",
      "duration": "8:20",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "ag6x3OMKMb8",
      "title": "Fundamental Steps in Digital Image Processing",
      "duration": "5:57",
      "channel": "EC Academy"
     },
     {
      "id": "XxW2cQticsw",
      "title": "Components of an Image Processing System",
      "duration": "4:13",
      "channel": "EC Academy"
     },
     {
      "id": "347vIO1WiAo",
      "title": "Image Sensing, Acquisition and Image Formation",
      "duration": "9:53",
      "channel": "Study with Dr. Dafda"
     },
     {
      "id": "06OHflWNCOE",
      "title": "Digital Images",
      "duration": "8:15",
      "channel": "Computerphile",
      "tag": "added",
      "note": "Scenes and digital images: image as sampled/quantized pixel matrix (Partial)"
     },
     {
      "id": "fNk_zzaMoSs",
      "title": "Vectors",
      "duration": "9:52",
      "channel": "3Blue1Brown"
     },
     {
      "id": "vyYrvhbDhW4",
      "title": "Image and Kernel",
      "duration": "5:35",
      "channel": "Professor Dave Explains"
     },
     {
      "id": "JGQCm-_SWHw",
      "title": "Human Visual System",
      "duration": "9:47",
      "channel": "Study with Dr. Dafda"
     },
     {
      "id": "I15IQxITYos",
      "title": "Brightness Adaptation and Discrimination",
      "duration": "13:42",
      "channel": "Ekeeda"
     },
     {
      "id": "1me7aoL91Nk",
      "title": "RGB Colour Model",
      "duration": "10:44",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "tfzToTSuzf8",
      "title": "CMY Colour Model",
      "duration": "11:03",
      "channel": "5 Minutes Engineering"
     },
     {
      "id": "cKaRxd6tdHY",
      "title": "Colour Models: RGB, HSL, HSV and CMYK",
      "duration": "4:24",
      "channel": "The Scientist Algorithm"
     },
     {
      "id": "3Gbhw1Q7Byc",
      "title": "RGB to HSI Conversion: Solved Example",
      "duration": "7:39",
      "channel": "EC Academy",
      "tag": "added",
      "note": "Colour model conversion numerical (HSV/HSI) (Partial)"
     },
     {
      "id": "3dET-EoIMM8",
      "title": "YCbCr and RGB Colour",
      "duration": "6:34",
      "channel": "Computer Science Lessons"
     },
     {
      "id": "SjN_vCDi6_I",
      "title": "RGB vs YUV (YCbCr)",
      "duration": "9:55",
      "channel": "AKIO TV"
     },
     {
      "id": "JDsuds2oIF8",
      "title": "Pixel Neighbourhoods and Adjacency",
      "duration": "8:01",
      "channel": "College Friendly"
     },
     {
      "id": "aKhvfQHIR6g",
      "title": "4-, 8- and M-Connectivity",
      "duration": "12:48",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "NOIlN9Bexpk",
      "title": "Distance Measures Between Pixels",
      "duration": "17:11",
      "channel": "College Friendly"
     },
     {
      "id": "tXo9i1netss",
      "title": "Linear vs Non-Linear Systems",
      "duration": "5:09",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "KWc9SOOLfLw",
      "title": "Sampling and Quantisation",
      "duration": "11:33",
      "channel": "College Friendly"
     }
    ]
   },
   {
    "id": "ip-u2",
    "code": "IP-U2",
    "title": "Image Enhancement",
    "lectures": [
     {
      "id": "JKzC1B4JAJw",
      "title": "Image Enhancement in the Spatial Domain",
      "duration": "8:24",
      "channel": "EC Academy"
     },
     {
      "id": "pBlSO44J6eI",
      "title": "Image Negatives",
      "duration": "11:35",
      "channel": "EC Academy"
     },
     {
      "id": "jfoXoFoDb48",
      "title": "Log and Power-Law (Gamma) Transformations",
      "duration": "7:58",
      "channel": "College Friendly"
     },
     {
      "id": "YJIgFMoC_yg",
      "title": "Contrast Stretching and Intensity-Level Slicing",
      "duration": "17:29",
      "channel": "College Friendly"
     },
     {
      "id": "NlArUSA-Sd8",
      "title": "Piecewise Linear Transformations",
      "duration": "8:54",
      "channel": "EC Academy"
     },
     {
      "id": "jHPQxTMfvIE",
      "title": "Negatives, Thresholding, Clipping and Bit-Plane Slicing",
      "duration": "9:16",
      "channel": "Shrenik Jain"
     },
     {
      "id": "Yd6QISby8kk",
      "title": "Histogram Equalisation",
      "duration": "12:53",
      "channel": "College Friendly"
     },
     {
      "id": "uqeOrtAzSyU",
      "title": "Histogram Equalisation: Solved Example",
      "duration": "9:47",
      "channel": "EC Academy"
     },
     {
      "id": "r565euxWZBs",
      "title": "Histogram Matching",
      "duration": "8:19",
      "channel": "College Friendly"
     },
     {
      "id": "eDyJsFHYFFI",
      "title": "Fundamentals of Spatial Filtering",
      "duration": "17:33",
      "channel": "College Friendly"
     },
     {
      "id": "x6zoQ-a7A9U",
      "title": "Smoothing Spatial Filters",
      "duration": "10:19",
      "channel": "College Friendly"
     },
     {
      "id": "IsMWGkhnHpo",
      "title": "Median Filter and Salt-and-Pepper Noise",
      "duration": "6:04",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "wmw00dJSnnw",
      "title": "Averaging, Median, Bilateral and Gaussian Filters",
      "duration": "5:09",
      "channel": "Gate Smashers"
     },
     {
      "id": "7FP7ndMEfsc",
      "title": "Non-Linear Image Filters",
      "duration": "15:24",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "WlKAZeaE898",
      "title": "Applying Filters: Exam Question",
      "duration": "6:19",
      "channel": "Rudra Singh"
     },
     {
      "id": "ElE_XcYxvCY",
      "title": "Sharpening Spatial Filters",
      "duration": "18:21",
      "channel": "College Friendly"
     },
     {
      "id": "kewse-JsjH0",
      "title": "Laplacian Filter for Sharpening",
      "duration": "5:36",
      "channel": "EC Academy"
     },
     {
      "id": "Hutnurzr59o",
      "title": "Unsharp Masking and High-Boost Filtering",
      "duration": "8:14",
      "channel": "College Friendly"
     },
     {
      "id": "VbJK0UyZMXU",
      "title": "Image Sharpening",
      "duration": "10:57",
      "channel": "EC Academy"
     }
    ]
   },
   {
    "id": "ip-u3",
    "code": "IP-U3",
    "title": "Image Segmentation",
    "lectures": [
     {
      "id": "UkcNV7B9Hsw",
      "title": "Image Segmentation",
      "duration": "11:52",
      "channel": "College Friendly"
     },
     {
      "id": "RsJA3OUN1ZY",
      "title": "Introduction to Image Segmentation",
      "duration": "20:54",
      "channel": "Dr. Sapna Katiyar"
     },
     {
      "id": "4BO4NvFk5Po",
      "title": "Point and Line Detection",
      "duration": "12:03",
      "channel": "Varsha's engineering stuff"
     },
     {
      "id": "K26bOSbo37U",
      "title": "Edge Detection",
      "duration": "11:21",
      "channel": "Perfect Computer Engineer"
     },
     {
      "id": "7AlwDYmjrcs",
      "title": "Edge Detection: Overview",
      "duration": "1:58",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "lOEBsQodtEQ",
      "title": "Edge Detection Using Gradients",
      "duration": "10:44",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "fhDBy-wV3ic",
      "title": "First-Order Derivative Filters: Roberts, Sobel and Prewitt",
      "duration": "8:38",
      "channel": "College Friendly"
     },
     {
      "id": "EOlUrwDRA2k",
      "title": "Sobel Operator: Solved Example",
      "duration": "8:03",
      "channel": "TECH- PAK"
     },
     {
      "id": "uihBwtPIBxM",
      "title": "Finding Edges with the Sobel Operator",
      "duration": "7:46",
      "channel": "Computerphile"
     },
     {
      "id": "uNP6ZwQ3r6A",
      "title": "Edge Detection Using the Laplacian",
      "duration": "12:39",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "hUC1uoigH6s",
      "title": "Canny Edge Detector",
      "duration": "6:02",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "sRFM5IEqR2w",
      "title": "Canny Edge Detector in Practice",
      "duration": "7:51",
      "channel": "Computerphile"
     },
     {
      "id": "CkKBxbH2P8M",
      "title": "Edge Linking and Boundary Detection: Local Processing",
      "duration": "4:37",
      "channel": "Dr RAMESH KUMAR THAKUR"
     },
     {
      "id": "feYjR_KiASE",
      "title": "Edge Linking with the Hough Transform",
      "duration": "12:12",
      "channel": "Study with Dr. Dafda"
     },
     {
      "id": "DcWrbsPJEd8",
      "title": "Thresholding",
      "duration": "12:11",
      "channel": "College Friendly"
     },
     {
      "id": "eyTFqyM03Lk",
      "title": "Thresholding: Single, Multiple, Global and Adaptive",
      "duration": "23:11",
      "channel": "Dr. Sapna Katiyar"
     },
     {
      "id": "jUUkMaNuHP8",
      "title": "Otsu's Method",
      "duration": "6:09",
      "channel": "Jian Wei Tay"
     },
     {
      "id": "_MdhmngHJ3U",
      "title": "Otsu's Thresholding and Basic Adaptive Thresholding",
      "duration": "13:04",
      "channel": "Dr RAMESH KUMAR THAKUR",
      "tag": "added",
      "note": "Otsu optimum global thresholding, exam-style derivation (Partial)"
     },
     {
      "id": "3CVr2_jSTaA",
      "title": "Otsu's Method: Between-Class Variance Example",
      "duration": "4:45",
      "channel": "Ambitious Brain",
      "tag": "added",
      "note": "Otsu between-class variance worked numerical (Missing numerical)"
     },
     {
      "id": "nPyb2BVBeB8",
      "title": "Basic Adaptive Thresholding",
      "duration": "5:25",
      "channel": "Pratik Jain"
     },
     {
      "id": "UFWLkN5dIpQ",
      "title": "Adaptive Thresholding in OpenCV",
      "duration": "8:26",
      "channel": "Kevin Wood | Robotics & AI"
     },
     {
      "id": "mn3nD3bEnO0",
      "title": "Region-Based Segmentation",
      "duration": "23:49",
      "channel": "College Friendly"
     },
     {
      "id": "ZAXjI9CFvDU",
      "title": "Region Growing",
      "duration": "12:23",
      "channel": "Dr. Sapna Katiyar"
     },
     {
      "id": "0kUGpgIrZIw",
      "title": "Region Splitting and Merging",
      "duration": "21:02",
      "channel": "Dr. Sapna Katiyar"
     },
     {
      "id": "V5VTJEKRcVs",
      "title": "Region Splitting and Growing: Solved Questions",
      "duration": "13:12",
      "channel": "Education Arena"
     },
     {
      "id": "lv8-YgWYtU4",
      "title": "Feature Extraction in Colour Images",
      "duration": "6:25",
      "channel": "GridoWit"
     }
    ]
   },
   {
    "id": "ip-u4",
    "code": "IP-U4",
    "title": "Morphological Operations",
    "lectures": [
     {
      "id": "bRa770kRapc",
      "title": "Morphological Operations",
      "duration": "14:18",
      "channel": "College Friendly"
     },
     {
      "id": "h0u5KY0G_yM",
      "title": "Introduction to Morphology",
      "duration": "21:30",
      "channel": "Ekeeda"
     },
     {
      "id": "yEm-ND4E2dI",
      "title": "Dilation and Structuring Elements",
      "duration": "8:54",
      "channel": "EC Academy"
     },
     {
      "id": "2LAooUu1IjQ",
      "title": "Erosion and Dilation",
      "duration": "11:05",
      "channel": "CSE concepts with Parinita"
     },
     {
      "id": "aQ0dyeMghzM",
      "title": "Dilation: Numerical",
      "duration": "5:02",
      "channel": "Dr. Bageshree Pathak"
     },
     {
      "id": "cHiEHmORH68",
      "title": "Erosion: Numerical",
      "duration": "3:25",
      "channel": "Dr. Bageshree Pathak"
     },
     {
      "id": "1TsoVEOOTbM",
      "title": "Dilation and Erosion",
      "duration": "15:30",
      "channel": "Last moment tuitions"
     },
     {
      "id": "T8uWZXb92AU",
      "title": "Opening and Closing",
      "duration": "10:39",
      "channel": "CSE concepts with Parinita"
     },
     {
      "id": "C8Od0oxJzk4",
      "title": "Opening and Closing: Examples",
      "duration": "9:27",
      "channel": "Last moment tuitions"
     },
     {
      "id": "CNB1aMcZMsM",
      "title": "Hit-or-Miss Transform",
      "duration": "13:20",
      "channel": "Education Arena"
     },
     {
      "id": "dD9zwP6-37c",
      "title": "Boundary Extraction",
      "duration": "10:39",
      "channel": "CSE concepts with Parinita"
     },
     {
      "id": "mf16CPYM0W0",
      "title": "Region Filling",
      "duration": "4:58",
      "channel": "Rudra Singh"
     }
    ]
   },
   {
    "id": "ip-u5",
    "code": "IP-U5",
    "title": "Feature Extraction and Object Recognition",
    "lectures": [
     {
      "id": "wcqbiHonfbo",
      "title": "What is an Interest Point?",
      "duration": "6:57",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "fuDRbDSffCk",
      "title": "Feature Detection: Keypoints and Descriptors",
      "duration": "4:06",
      "channel": "AI Study Hub"
     },
     {
      "id": "XRBc_xkZREg",
      "title": "Hough Transform",
      "duration": "21:40",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "t1GXMvK9m84",
      "title": "Hough Transform: Example",
      "duration": "11:01",
      "channel": "College Friendly"
     },
     {
      "id": "LEJc02pIay0",
      "title": "Hough Transform: Solved Example",
      "duration": "15:48",
      "channel": "Last moment tuitions"
     },
     {
      "id": "Ltqt24SQQoI",
      "title": "Circle Hough Transform",
      "duration": "5:01",
      "channel": "Thales Sehn Körting"
     },
     {
      "id": "9D5rrtCC_E0",
      "title": "RANSAC",
      "duration": "4:33",
      "channel": "Cyrill Stachniss"
     },
     {
      "id": "EkYXjmiolBg",
      "title": "Dealing with Outliers: RANSAC",
      "duration": "7:59",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "Z_HwkG90Yvw",
      "title": "Corner Detection",
      "duration": "14:58",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "_uonNooKIl0",
      "title": "Harris Corner Detection: Solved Example",
      "duration": "9:04",
      "channel": "Eight minutes Engineering"
     },
     {
      "id": "KgsHoJYJ4S8",
      "title": "SIFT: Overview",
      "duration": "6:46",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "ram-jbLJjFg",
      "title": "SIFT Detector",
      "duration": "9:32",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "IBcsS8_gPzE",
      "title": "SIFT Descriptor",
      "duration": "10:23",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "4AvTMVD9ig0",
      "title": "SIFT in Five Minutes",
      "duration": "5:12",
      "channel": "Cyrill Stachniss"
     },
     {
      "id": "bFvSx-UEqIY",
      "title": "Feature Descriptors",
      "duration": "8:32",
      "channel": "Coursesteach"
     },
     {
      "id": "vtXaCNc4wPE",
      "title": "Feature Matching and RANSAC: Brute-Force vs FLANN",
      "duration": "2:01",
      "channel": "Professor Rahul Jain"
     },
     {
      "id": "NPyBHVmlyDY",
      "title": "Chain Codes and Normalised Chain Codes",
      "duration": "22:20",
      "channel": "Last moment tuitions"
     },
     {
      "id": "916I_LfOcjY",
      "title": "8-Chain Code and Shape Number: Exam Question",
      "duration": "6:04",
      "channel": "Rudra Singh"
     },
     {
      "id": "skenX9sxRAg",
      "title": "Boundary Following",
      "duration": "14:56",
      "channel": "Ekeeda"
     },
     {
      "id": "_dSs74SRlio",
      "title": "Boundary Descriptors",
      "duration": "7:01",
      "channel": "Ekeeda"
     },
     {
      "id": "ygVCjURa7ZE",
      "title": "Edge-Based Segmentation",
      "duration": "25:38",
      "channel": "Learning Orbis"
     },
     {
      "id": "FROJUMk9P3Y",
      "title": "Active Contours",
      "duration": "18:54",
      "channel": "First Principles of Computer Vision"
     },
     {
      "id": "cEZ-I7jlmSc",
      "title": "Patterns and Pattern Classes",
      "duration": "18:09",
      "channel": "Ekeeda",
      "tag": "added",
      "note": "Basics of Object Recognition (Missing)"
     },
     {
      "id": "HgMQhJEHetM",
      "title": "Minimum Distance Classifier: Solved Example",
      "duration": "16:53",
      "channel": "Sigma Solver",
      "tag": "added",
      "note": "Object recognition by matching – minimum distance classifier numerical (Missing)"
     }
    ]
   },
   {
    "id": "ip-u6",
    "code": "IP-U6",
    "title": "Image Compression",
    "lectures": [
     {
      "id": "Qp-9x8hyUN8",
      "title": "Introduction to Image Compression",
      "duration": "9:09",
      "channel": "Concepts In Depth And Easy !"
     },
     {
      "id": "Kv1Hiv3ox8I",
      "title": "How JPEG Compresses Images",
      "duration": "18:47",
      "channel": "Branch Education"
     },
     {
      "id": "vva_Ymu4ISI",
      "title": "Image Compression Model: Encoder, Channel and Decoder",
      "duration": "6:20",
      "channel": "Study with Dr. Dafda"
     },
     {
      "id": "Ib19BobR3L8",
      "title": "Types of Data Redundancy",
      "duration": "7:56",
      "channel": "Concepts In Depth And Easy !"
     },
     {
      "id": "-ICFmL601Dk",
      "title": "Coding Redundancy",
      "duration": "12:16",
      "channel": "Concepts In Depth And Easy !"
     },
     {
      "id": "r1oZGv5pORw",
      "title": "Coding, Spatial and Psychovisual Redundancy",
      "duration": "7:49",
      "channel": "Study with Dr. Dafda"
     },
     {
      "id": "g_Gu5FVglNg",
      "title": "Compression Ratio and Relative Data Redundancy",
      "duration": "13:01",
      "channel": "Varsha's engineering stuff",
      "tag": "added",
      "note": "Performance metric: compression ratio and relative data redundancy (Missing)"
     },
     {
      "id": "91WdRMWrJGU",
      "title": "Lossless and Lossy Compression",
      "duration": "5:00",
      "channel": "Er Sahil ka Gyan"
     },
     {
      "id": "e9hG_zjKkvI",
      "title": "Lossy vs Lossless Compression",
      "duration": "6:12",
      "channel": "Education 4u"
     },
     {
      "id": "uqIZSfLWMk0",
      "title": "Run-Length Coding",
      "duration": "15:02",
      "channel": "Dr. Sapna Katiyar"
     },
     {
      "id": "u3g6kKJYlr4",
      "title": "Run-Length Coding: Solved Examples",
      "duration": "8:50",
      "channel": "Easy Engineering Classes"
     },
     {
      "id": "acEaM2W-Mfw",
      "title": "Huffman Coding: Simple Example",
      "duration": "13:01",
      "channel": "Concepts In Depth And Easy !"
     },
     {
      "id": "IwNjHmOAduw",
      "title": "Huffman Coding: Complex Example",
      "duration": "10:56",
      "channel": "Concepts In Depth And Easy !"
     },
     {
      "id": "msyL-m5rc0E",
      "title": "Huffman Coding: Entropy, Length and Efficiency",
      "duration": "8:02",
      "channel": "Mahesh Huddar"
     },
     {
      "id": "U-SpTfzZwFY",
      "title": "Shannon-Fano Coding: Solved Example",
      "duration": "6:18",
      "channel": "Electronics Subjectified"
     },
     {
      "id": "vLp9y5njb24",
      "title": "Shannon-Fano Coding",
      "duration": "8:03",
      "channel": "Mahesh Huddar"
     },
     {
      "id": "DW985xv1pUU",
      "title": "JPEG Compression",
      "duration": "26:46",
      "channel": "Ekeeda",
      "tag": "added",
      "note": "JPEG compression technique, exam-style block diagram/steps (Partial)"
     },
     {
      "id": "2DfPyaddl-E",
      "title": "JPEG Compression: Example and MATLAB Implementation",
      "duration": "8:19",
      "channel": "Study with Dr. Dafda",
      "tag": "added",
      "note": "JPEG worked example (Partial)"
     },
     {
      "id": "Q2aEzeMDHMA",
      "title": "JPEG and the Discrete Cosine Transform (DCT)",
      "duration": "15:12",
      "channel": "Computerphile"
     },
     {
      "id": "Ba89cI9eIg8",
      "title": "How Image Compression Works",
      "duration": "6:52",
      "channel": "Leo Isikdogan"
     },
     {
      "id": "0me3guauqOU",
      "title": "JPEG from a Signal Processing View",
      "duration": "34:48",
      "channel": "Reducible"
     },
     {
      "id": "a3ETSmWL1DI",
      "title": "Fidelity Criteria and Entropy",
      "duration": "18:31",
      "channel": "Varsha's engineering stuff",
      "tag": "added",
      "note": "Fidelity criteria (RMS error, SNR) for performance metrics (Missing)"
     },
     {
      "id": "RGQ-IXg0REQ",
      "title": "MSE and PSNR",
      "duration": "4:07",
      "channel": "Chaos and Cryptography",
      "tag": "added",
      "note": "Performance metric: PSNR/MSE formula and calculation (Missing)"
     }
    ]
   }
  ]
 },
 {
  "id": "hld",
  "code": "HLD",
  "title": "High Level Design (System Design)",
  "summary": "Networking, APIs, databases, caching, sharding, messaging and distributed-systems patterns, then end-to-end system design case studies.",
  "modules": [
   {
    "id": "hld-u1",
    "code": "HLD-U1",
    "title": "Foundations, Networking & Load Balancing",
    "lectures": [
     {
      "id": "i7twT3x5yv8",
      "title": "System Design Interviews: A Step-by-Step Guide",
      "duration": "9:54",
      "channel": "ByteByteGo"
     },
     {
      "id": "FkLAEAcQXcc",
      "title": "A Framework for System Design Interviews",
      "duration": "14:22",
      "channel": "Hello Interview"
     },
     {
      "id": "27r4Bzuj5NQ",
      "title": "DNS",
      "duration": "5:45",
      "channel": "ByteByteGo"
     },
     {
      "id": "P6SZLcGE4us",
      "title": "Common Network Protocols",
      "duration": "6:25",
      "channel": "ByteByteGo"
     },
     {
      "id": "uwoD5YsGACg",
      "title": "TCP vs UDP",
      "duration": "4:37",
      "channel": "PowerCert Animated Videos"
     },
     {
      "id": "lJ4NEMNBeS4",
      "title": "Latency Percentiles: P90, P95 and P99",
      "duration": "6:41",
      "channel": "ByteMonk"
     },
     {
      "id": "xpDnVSmNFX0",
      "title": "Horizontal vs Vertical Scaling",
      "duration": "7:56",
      "channel": "Gaurav Sen"
     },
     {
      "id": "K0Ta65OqQkY",
      "title": "Load Balancing",
      "duration": "13:50",
      "channel": "Gaurav Sen"
     },
     {
      "id": "O_DfHBPYLTA",
      "title": "Layer 4 vs Layer 7 Load Balancers",
      "duration": "12:36",
      "channel": "IT k Funde"
     },
     {
      "id": "4NB0NDtOwIQ",
      "title": "Forward Proxy vs Reverse Proxy",
      "duration": "5:17",
      "channel": "ByteByteGo"
     }
    ]
   },
   {
    "id": "hld-u2",
    "code": "HLD-U2",
    "title": "APIs, Real-time Communication & Auth",
    "lectures": [
     {
      "id": "yWzKJPw_VzM",
      "title": "REST vs GraphQL",
      "duration": "5:15",
      "channel": "ByteByteGo"
     },
     {
      "id": "gnchfOojMk4",
      "title": "RPC and gRPC",
      "duration": "6:09",
      "channel": "ByteByteGo"
     },
     {
      "id": "DQ57zYedMdQ",
      "title": "API Design",
      "duration": "28:40",
      "channel": "Hello Interview"
     },
     {
      "id": "WS352jTTkPU",
      "title": "WebSockets vs Polling vs Server-Sent Events",
      "duration": "27:24",
      "channel": "Piyush Garg"
     },
     {
      "id": "fyTxwIa-1U0",
      "title": "Sessions vs JWT",
      "duration": "7:00",
      "channel": "ByteByteGo"
     },
     {
      "id": "ZV5yTm4pT8g",
      "title": "OAuth 2.0",
      "duration": "4:32",
      "channel": "ByteByteGo"
     }
    ]
   },
   {
    "id": "hld-u3",
    "code": "HLD-U3",
    "title": "Databases, Caching & Storage",
    "lectures": [
     {
      "id": "_Ss42Vb1SU4",
      "title": "SQL vs NoSQL",
      "duration": "4:01",
      "channel": "Aced (formerly Exponent)"
     },
     {
      "id": "TUcPS6dsWx4",
      "title": "Data Modelling",
      "duration": "30:35",
      "channel": "Hello Interview"
     },
     {
      "id": "BHCSL_ZifI0",
      "title": "Database Indexing: B-Trees, Geospatial and Inverted Indexes",
      "duration": "14:16",
      "channel": "Hello Interview"
     },
     {
      "id": "I6jB0nM9SKU",
      "title": "LSM Trees",
      "duration": "7:35",
      "channel": "ByteByteGo"
     },
     {
      "id": "GAe5oB742dw",
      "title": "ACID Properties",
      "duration": "4:57",
      "channel": "ByteByteGo"
     },
     {
      "id": "-gxyut1VLcs",
      "title": "Transaction Isolation Levels",
      "duration": "10:20",
      "channel": "Edredo for Learners"
     },
     {
      "id": "dGAgxozNWFE",
      "title": "Cache Systems",
      "duration": "5:48",
      "channel": "ByteByteGo"
     },
     {
      "id": "1NngTUYPdpI",
      "title": "Caching",
      "duration": "30:14",
      "channel": "Hello Interview"
     },
     {
      "id": "EIAbTpz-vnw",
      "title": "The Thundering Herd Problem",
      "duration": "14:04",
      "channel": "Piyush Garg"
     },
     {
      "id": "fmT5nlEkl3U",
      "title": "Redis Deep Dive",
      "duration": "31:00",
      "channel": "Hello Interview"
     },
     {
      "id": "RI9np1LWzqw",
      "title": "Content Delivery Networks (CDN)",
      "duration": "4:24",
      "channel": "ByteByteGo"
     },
     {
      "id": "RvaMHMxHjp4",
      "title": "Object Storage",
      "duration": "12:37",
      "channel": "Hello Interview"
     },
     {
      "id": "PuZvF2EyfBM",
      "title": "Elasticsearch Deep Dive",
      "duration": "44:03",
      "channel": "Hello Interview"
     }
    ]
   },
   {
    "id": "hld-u4",
    "code": "HLD-U4",
    "title": "Replication, Sharding & Consistency",
    "lectures": [
     {
      "id": "bI8Ry6GhMSE",
      "title": "Database Replication",
      "duration": "5:02",
      "channel": "Aced (formerly Exponent)"
     },
     {
      "id": "DAONthD50g0",
      "title": "Quorums and Leaderless Replication",
      "duration": "10:50",
      "channel": "Jordan has no life"
     },
     {
      "id": "5faMjKuB9bc",
      "title": "Database Sharding",
      "duration": "8:56",
      "channel": "Gaurav Sen"
     },
     {
      "id": "L521gizea4s",
      "title": "Sharding in Practice",
      "duration": "30:34",
      "channel": "Hello Interview"
     },
     {
      "id": "zaRkONvyGr8",
      "title": "Consistent Hashing",
      "duration": "10:50",
      "channel": "Gaurav Sen"
     },
     {
      "id": "VdrEq0cODu4",
      "title": "CAP Theorem",
      "duration": "13:56",
      "channel": "Hello Interview"
     },
     {
      "id": "g3BV_holJK4",
      "title": "Unique ID Generation: Snowflake",
      "duration": "5:51",
      "channel": "LeetJourney"
     },
     {
      "id": "IujMVjKvWP4",
      "title": "Raft Consensus",
      "duration": "8:51",
      "channel": "ankush"
     }
    ]
   },
   {
    "id": "hld-u5",
    "code": "HLD-U5",
    "title": "Messaging, Microservices & Distributed Patterns",
    "lectures": [
     {
      "id": "oUJbuFMyBDk",
      "title": "Message Queues",
      "duration": "9:59",
      "channel": "Gaurav Sen"
     },
     {
      "id": "-RDyEFvnTXI",
      "title": "Apache Kafka Fundamentals",
      "duration": "4:55",
      "channel": "ByteByteGo"
     },
     {
      "id": "DU8o-OTeoCc",
      "title": "Kafka Deep Dive",
      "duration": "43:31",
      "channel": "Hello Interview"
     },
     {
      "id": "V0c0qAP7sWk",
      "title": "Kafka Delivery Semantics: At-Most, At-Least and Exactly Once",
      "duration": "7:25",
      "channel": "Irtiza Hafiz"
     },
     {
      "id": "7IFJb-uLEaI",
      "title": "Monolith vs Microservices",
      "duration": "9:15",
      "channel": "Apna College"
     },
     {
      "id": "dkgxvnk8cWw",
      "title": "API Gateways",
      "duration": "23:18",
      "channel": "Concept && Coding - by Shrayansh"
     },
     {
      "id": "UC5xf8FbdJc",
      "title": "Back-of-the-Envelope Estimation",
      "duration": "8:32",
      "channel": "ByteByteGo"
     },
     {
      "id": "D3XhDu--uoI",
      "title": "Concurrency Control: Optimistic and Pessimistic Locking",
      "duration": "1:04:45",
      "channel": "Concept && Coding - by Shrayansh"
     },
     {
      "id": "qY4MfWv01pI",
      "title": "Distributed Locks with Redis",
      "duration": "10:24",
      "channel": "ByteMonk"
     },
     {
      "id": "XAccGbtl3Z8",
      "title": "Idempotency",
      "duration": "8:05",
      "channel": "Alex Hyett"
     },
     {
      "id": "DOFflggE_0Q",
      "title": "Distributed Transactions: Two-Phase Commit vs Saga",
      "duration": "14:46",
      "channel": "Hello Interview"
     },
     {
      "id": "T5pu0lH2Dwc",
      "title": "Transactional Outbox Pattern",
      "duration": "17:36",
      "channel": "Piyush Garg"
     },
     {
      "id": "5KN_feUhtTM",
      "title": "Change Data Capture (CDC)",
      "duration": "8:18",
      "channel": "Irtiza Hafiz"
     },
     {
      "id": "i2eVTk2Fb40",
      "title": "Event Sourcing and CQRS",
      "duration": "8:13",
      "channel": "A Dev' Story"
     },
     {
      "id": "dJI2saoM5_k",
      "title": "Circuit Breaker Pattern",
      "duration": "9:54",
      "channel": "ByteMonk"
     },
     {
      "id": "umm-MyCl3Q4",
      "title": "Observability: Logs, Metrics and Traces",
      "duration": "35:50",
      "channel": "System Design Lab"
     }
    ]
   },
   {
    "id": "hld-u6",
    "code": "HLD-U6",
    "title": "Specialised Data Structures & Interview Patterns",
    "lectures": [
     {
      "id": "IgyU0iFIoqM",
      "title": "Bloom Filters, Count-Min Sketch and HyperLogLog",
      "duration": "25:51",
      "channel": "Hello Interview"
     },
     {
      "id": "dQXdSxn7d1g",
      "title": "Proximity Search and Geospatial Indexes",
      "duration": "17:07",
      "channel": "Hello Interview"
     },
     {
      "id": "Fq73E8DQprc",
      "title": "Vector Databases",
      "duration": "24:34",
      "channel": "Hello Interview"
     },
     {
      "id": "Rd_2oviGqnA",
      "title": "Eight Common System Design Patterns",
      "duration": "12:26",
      "channel": "Hello Interview"
     }
    ]
   },
   {
    "id": "hld-u7",
    "code": "HLD-U7",
    "title": "Case Studies I: Core Services, Social & Commerce",
    "lectures": [
     {
      "id": "iUU4O1sWtJA",
      "title": "Design a URL Shortener (Bitly)",
      "duration": "59:30",
      "channel": "Hello Interview"
     },
     {
      "id": "j1CZ5vSU3CQ",
      "title": "Design Pastebin",
      "duration": "19:59",
      "channel": "TalkToMentors"
     },
     {
      "id": "MIJFyUPG4Z4",
      "title": "Design a Distributed Rate Limiter",
      "duration": "55:58",
      "channel": "Hello Interview"
     },
     {
      "id": "fhdPyoO6aXI",
      "title": "Design Ticketmaster",
      "duration": "58:39",
      "channel": "Hello Interview"
     },
     {
      "id": "uamf0wRMx5o",
      "title": "Design a Ticket Booking System (BookMyShow)",
      "duration": "46:29",
      "channel": "InterviewWithBunny"
     },
     {
      "id": "cr6p0n0N-VA",
      "title": "Design WhatsApp",
      "duration": "58:12",
      "channel": "Hello Interview"
     },
     {
      "id": "Qj4-GruzyDU",
      "title": "Design the Facebook News Feed",
      "duration": "26:12",
      "channel": "Hello Interview"
     },
     {
      "id": "Nfa-uUHuFHg",
      "title": "Design Twitter",
      "duration": "23:04",
      "channel": "Hello Interview"
     },
     {
      "id": "QmX2NPkJTKg",
      "title": "Design Instagram's News Feed",
      "duration": "24:29",
      "channel": "Gaurav Sen"
     },
     {
      "id": "us0qySiUsGU",
      "title": "Design Search Autocomplete (Typeahead)",
      "duration": "19:42",
      "channel": "Tushar Roy - Coding Made Simple"
     },
     {
      "id": "_UZ1ngy-kOI",
      "title": "Design Dropbox / Google Drive",
      "duration": "58:08",
      "channel": "Hello Interview"
     },
     {
      "id": "lsKU38RKQSo",
      "title": "Design Uber",
      "duration": "1:03:05",
      "channel": "Hello Interview"
     },
     {
      "id": "nHh3DnjnPig",
      "title": "Design a Food Delivery System (Zomato)",
      "duration": "25:41",
      "channel": "Gaurav Sen"
     },
     {
      "id": "CUwt9_l0DOg",
      "title": "Design a Notification Service",
      "duration": "20:32",
      "channel": "codeKarle"
     },
     {
      "id": "U2Acfwcah80",
      "title": "Design a Flash Sale System",
      "duration": "20:20",
      "channel": "TechPrep"
     },
     {
      "id": "EpASu_1dUdE",
      "title": "Design an E-Commerce Platform (Amazon / Flipkart)",
      "duration": "33:01",
      "channel": "codeKarle"
     },
     {
      "id": "m6DtqSb1BDM",
      "title": "Payments with Idempotency Keys",
      "duration": "16:36",
      "channel": "Arpit Bhayani"
     },
     {
      "id": "fqySz1Me2pI",
      "title": "Design UPI Payments",
      "duration": "25:25",
      "channel": "Piyush Garg"
     }
    ]
   },
   {
    "id": "hld-u8",
    "code": "HLD-U8",
    "title": "Case Studies II: Media, Search, Location & More",
    "lectures": [
     {
      "id": "IUrQ5_g3XKs",
      "title": "Design YouTube",
      "duration": "42:39",
      "channel": "Hello Interview"
     },
     {
      "id": "VvZf7lISfgs",
      "title": "Design Netflix",
      "duration": "27:50",
      "channel": "Aced (formerly Exponent)"
     },
     {
      "id": "yKgWAHqmAwk",
      "title": "Design Live Event Streaming (Hotstar)",
      "duration": "5:28",
      "channel": "Gaurav Sen"
     },
     {
      "id": "krsuaUp__pM",
      "title": "Design a Web Crawler",
      "duration": "1:05:04",
      "channel": "Hello Interview"
     },
     {
      "id": "y-tA2NW4LNY",
      "title": "Design a Top-K System",
      "duration": "1:31:38",
      "channel": "Hello Interview"
     },
     {
      "id": "LGOnP9Udffo",
      "title": "Counting Likes and Views at Scale",
      "duration": "8:16",
      "channel": "ByteMonk"
     },
     {
      "id": "yz1jtze4qr8",
      "title": "Design Yelp",
      "duration": "38:10",
      "channel": "Hello Interview"
     },
     {
      "id": "jk3yvVfNvds",
      "title": "Design Google Maps",
      "duration": "1:01:07",
      "channel": "codeKarle"
     },
     {
      "id": "YyOXt2MEkv4",
      "title": "Design Airbnb / Booking.com",
      "duration": "38:57",
      "channel": "codeKarle"
     },
     {
      "id": "1xHADtekTNg",
      "title": "Design LeetCode (Online Judge)",
      "duration": "1:03:34",
      "channel": "Hello Interview"
     },
     {
      "id": "ZmhGQNcnO9o",
      "title": "Design Splitwise",
      "duration": "29:15",
      "channel": "Sanket Singh"
     },
     {
      "id": "NtMvNh0WFVM",
      "title": "Design a Parking Garage",
      "duration": "29:59",
      "channel": "Aced (formerly Exponent)"
     },
     {
      "id": "18Fg5Akhkqw",
      "title": "Design Tinder",
      "duration": "1:13:22",
      "channel": "Hello Interview"
     },
     {
      "id": "_K-eupuDVEc",
      "title": "Design Spotify",
      "duration": "42:13",
      "channel": "IGotAnOffer: Engineering"
     },
     {
      "id": "07BVxmVFDGY",
      "title": "Design TikTok",
      "duration": "45:35",
      "channel": "Gaurav Sen"
     },
     {
      "id": "KYExYE_9nIY",
      "title": "Design Reddit",
      "duration": "41:31",
      "channel": "Aced (formerly Exponent)"
     },
     {
      "id": "WNIR7eiv0Hk",
      "title": "Design a Tagging Service",
      "duration": "1:09:46",
      "channel": "System Design Fight Club"
     },
     {
      "id": "c1fJ0kKRNe4",
      "title": "How Shazam Matches Audio in Real Time",
      "duration": "10:23",
      "channel": "Gaurav Sen"
     },
     {
      "id": "qo3Cq13aCa4",
      "title": "Design a Real-Time Price Feed",
      "duration": "33:07",
      "channel": "Justin"
     },
     {
      "id": "a5rABvMQ53U",
      "title": "Design a Stock Trading App",
      "duration": "53:02",
      "channel": "Sanket Singh"
     },
     {
      "id": "aria5gmElSc",
      "title": "Design an Email System: SMTP, IMAP and POP3",
      "duration": "15:40",
      "channel": "ByteMonk"
     },
     {
      "id": "6fOoXT1HYxk",
      "title": "Design a Key-Value Store",
      "duration": "36:30",
      "channel": "Aced (formerly Exponent)"
     },
     {
      "id": "iJLL-KPqBpM",
      "title": "Design a Distributed Message Queue",
      "duration": "26:28",
      "channel": "System Design Interview"
     },
     {
      "id": "pzDwYHRzEnk",
      "title": "Design a Distributed Job Scheduler",
      "duration": "30:28",
      "channel": "Jordan has no life"
     },
     {
      "id": "T-8DgGQ7wUo",
      "title": "Design a Metrics Monitoring and Alerting System",
      "duration": "21:02",
      "channel": "TechPrep"
     }
    ]
   }
  ]
 }
];
