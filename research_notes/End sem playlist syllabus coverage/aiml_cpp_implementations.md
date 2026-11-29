# AIML: from-scratch C++ implementation videos for each algorithm (theory first, then C++)

Method: I searched YouTube's own results page (scraped `ytInitialData`) for each algorithm, then checked every candidate with the oEmbed endpoint (`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ID`) and read its description on the watch page. All titles and channel names below are the exact oEmbed `title` and `author_name`. Durations and view counts come from the YouTube search page on 2026-11-29. GitHub repos were checked with the GitHub REST API (they exist, plus language and README). I did not watch any video in full. "Quality" judgements rest on the length, the description and the chapter list, not on viewing.

Context from `courses.js` (course `aiml`): the existing lectures are theory-only, in Hindi or English, from Gate Smashers, 5 Minutes Engineering, Tech Classes and Krish Naik Hindi. Algorithms in the lecture titles:
- U2: BFS, DFS, IDDFS, DLS, bidirectional search, best-first, 8-puzzle, hill climbing, A*, minimax, alpha-beta.
- U3: linear regression, logistic regression, KNN, decision tree, SVM (plus kernels), bagging, boosting, random forest, CV and metrics.
- U4: K-means, agglomerative/hierarchical clustering, PCA, elbow method and silhouette.
- U5: stationarity, ACF/PACF, AR/MA/ARMA/ARIMA, MAE/RMSE.
- U6: perceptron, feed-forward, backpropagation, activations, loss, gradient descent.

**Naive Bayes, DBSCAN and Apriori do not appear in any lecture title.** Treat them as optional, or confirm against the official syllabus.

## Which specific videos implement each algorithm in C++ from scratch, and how good are they?

### Takeaway
Good from-scratch C++ videos exist for linear regression, KNN, K-means, the MLP with backpropagation, the perceptron, A*, minimax/alpha-beta and BFS/DFS. The strongest single series is Gerard Taylor's "C++ Machine Learning Tutorial", which covers KNN, K-means and a deep NN in plain C++ on MNIST. Dave Miller's neural-net tutorial (re-uploaded on YouTube) is the classic plain-STL MLP. javidx9 is the classic A* video. Coverage is thin for logistic regression (short videos only), decision tree (a project showcase rather than a tutorial), DBSCAN and PCA (one each) and Naive Bayes. There is no real C++ video for random forest, SVM, hierarchical clustering, Apriori or time series.

### Cited Findings

**U3: Linear regression (gradient descent)**
- "Linear Regression from Scratch in C++ (2020)", Deep Learning with Yacine, 14:58. The description says it codes linear regression with an MSE cost in C++ with "no library ... except for simple input/output". Code: github.com/yacineMahdid/Algorithms/tree/master/regression. This is the best beginner pick. — [YouTube hGZJtBUbnAk](https://www.youtube.com/watch?v=hGZJtBUbnAk)
- "Linear Regression in C++", Deep Learning with Yacine, 20:52. Chapters: Theory 0:30, Code 6:35, so it explains the math and then codes it. Code: yacineMahdid/artificial-intelligence-and-machine-learning/linear_regression_in_cpp. — [YouTube 3bFs3_NvvIs](https://www.youtube.com/watch?v=3bFs3_NvvIs)
- "Linear Regression From Scratch: Pure Math + C++ vs sklearn", Dev In Nutshell, 1:12:46. Described as "no machine learning libraries", step-by-step math, then C++, then a comparison with sklearn. Long, and has few views (74). — [YouTube -D7sEO0woeM](https://www.youtube.com/watch?v=-D7sEO0woeM)
- "Machine Learning C++ Tutorial: ETL + Linear Regression (Part I)", The Working Model, 37:37. **Uses Eigen** ("Machine Learning with C++ using Eigen Tutorial"). Repo: github.com/coding-ai/machine_learning_cpp. Use it only if matrix-form or normal-equation code is wanted. — [YouTube jKtbNvCT8Dc](https://www.youtube.com/watch?v=jKtbNvCT8Dc)
- "Linear Regression from Scratch in C++ | Deep Learning, All the Way Down #9", Kerem Kazan, 19:53. Builds on the author's own C++ tensor class from earlier episodes (batched matmul, MSE, backprop, GD). Not standalone. — [YouTube h3p_rkzDPys](https://www.youtube.com/watch?v=h3p_rkzDPys)

**U3: Linear regression (normal equation).** I found no dedicated C++ video.
- Written C++ reference: TheAlgorithms/C-Plus-Plus `machine_learning/ordinary_least_squares_regressor.cpp` (the repo has about 34.9k stars and is plain C++). — [GitHub folder listing](https://github.com/TheAlgorithms/C-Plus-Plus/tree/master/machine_learning)
- Non-C++ fallback: "Linear Regression From Scratch in Python (Mathematical, Closed-Form)", NeuralNine, 27:26, covering theory and then code. — [YouTube jMpNdxnDaXg](https://www.youtube.com/watch?v=jMpNdxnDaXg)

**U3: Logistic regression**
- "Implementing Logistic Regression in C++", Carter, 5:15. Short, and the description gives no code link or detail. — [YouTube tEF5zxjOxdQ](https://www.youtube.com/watch?v=tEF5zxjOxdQ)
- "Building a Machine Learning Library in C++ | Episode 5 | Logistic Regression", Nick G, 17:29, about 7 views. The repo greinermachine/Classical_ML_CPP is described as "from scratch in C++ **with Eigen**". — [YouTube sVv2zglUQTA](https://www.youtube.com/watch?v=sVv2zglUQTA); [GitHub](https://github.com/greinermachine/Classical_ML_CPP)
- Fallback (Python/NumPy): Patrick Loeber, "Logistic Regression in Python - Machine Learning From Scratch 03", 17:09 (found in search, not oEmbed-checked separately). It is covered inside the verified full course rLOyrWV8gmA. — [YouTube rLOyrWV8gmA](https://www.youtube.com/watch?v=rLOyrWV8gmA)
- Written C++: Analytics Vidhya, "Machine Learning using C++: A Beginner's Guide to Linear and Logistic Regression". — [Article](https://www.analyticsvidhya.com/blog/2020/04/machine-learning-using-c-linear-logistic-regression/)

**U3: K-nearest neighbours**
- "C++ Machine Learning Tutorial Part 2: K-Nearest Neighbors (KNN)", Gerard Taylor, 1:04:02. It plugs a hand-built data-container library (from Part 1) into KNN on MNIST, and "Bugs aren't edited out". Watch Part 1 (ETL, E1K9SZCm0fQ, 1:08:07) first. Repo: github.com/gtaylor5/mnist_ml, which is C++ with KNN, KMEANS and NEURAL_NETWORK folders. — [YouTube oCF8QwJ_1-A](https://www.youtube.com/watch?v=oCF8QwJ_1-A); [Part 1 E1K9SZCm0fQ](https://www.youtube.com/watch?v=E1K9SZCm0fQ); [GitHub](https://github.com/gtaylor5/mnist_ml)
- Written C++: TheAlgorithms `k_nearest_neighbors.cpp` (a Euclidean-distance Knn class). — [GitHub folder](https://github.com/TheAlgorithms/C-Plus-Plus/tree/master/machine_learning)

**U3: Naive Bayes (optional, not in lecture titles).** I found no good C++ video. The only C++ hit was "Naive Bayesian Implementation C++" by Roel Van de Paar, 3:01, an auto-generated Q&A-style channel, which I excluded.
- Fallback (Python): "How to implement Naive Bayes from scratch with Python", AssemblyAI, 14:37, lesson 6 of the AssemblyAI ML-from-scratch course. — [YouTube TLInuAorxqE](https://www.youtube.com/watch?v=TLInuAorxqE)
- Written C++: lrvine/Bayesian, a "Naive Bayes classifier and Bayesian network classifier C++ implementation" (28 stars, C++). — [GitHub](https://github.com/lrvine/Bayesian)

**U3: Decision tree (ID3/CART)**
- "CDTREE: Building a Decision Tree in C++", TehFingergunz, 18:57. A personal-project walkthrough based on Hal Daumé's CIML textbook. Repo: bcbabrich/CDTREE ("written entirely by me in C++"). It is a showcase rather than a line-by-line tutorial. — [YouTube M0sQdMnNoNQ](https://www.youtube.com/watch?v=M0sQdMnNoNQ); [GitHub](https://github.com/bcbabrich/CDTREE)
- Best fallback (pure Python, no libraries): "Let's Write a Decision Tree Classifier from Scratch - Machine Learning Recipes #8", Google for Developers, 9:53, covering Gini and information gain "in pure Python". It is short and easy to port to C++. — [YouTube LDRbO9a6XPU](https://www.youtube.com/watch?v=LDRbO9a6XPU)
- Second fallback: "How to implement Decision Trees from scratch with Python", AssemblyAI, 37:24. — [YouTube NxEHSAfFlK8](https://www.youtube.com/watch?v=NxEHSAfFlK8)
- Written C++: juliangaal/dtree, "Decision Tree implementation in C++ based on CART and Gini uncertainty". — [GitHub](https://github.com/juliangaal/dtree)

**U3: Random forest.** I found no C++ video. Searches returned only Python or theory.
- Fallback: "How to implement Random Forest from scratch with Python", AssemblyAI, 13:31. It reuses the decision-tree code from the previous lesson. — [YouTube kFwe2ZZU7yw](https://www.youtube.com/watch?v=kFwe2ZZU7yw)
- Written C++: ComePerin/RandomForest ("A C++ implementation of random forest method, from scratch", 0 stars, low signal). — [GitHub](https://github.com/ComePerin/RandomForest)

**U3: SVM.** I found no C++ from-scratch video. The C++ SVM hits were OpenCV tutorials (library) and a Packt promo.
- Fallback: "How to implement SVM (Support Vector Machine) from scratch with Python", AssemblyAI, 14:45. It uses a linear SVM trained by gradient descent on hinge loss, which ports cleanly to C++ with `std::vector`. — [YouTube T9UcK-TxQGw](https://www.youtube.com/watch?v=T9UcK-TxQGw)
- Written C++: koba-jon/svm_cpp, "Support Vector Machines Implementation from scratch in C++" (22 stars). The README lists Hard-Margin, Soft-Margin and Kernel SVM samples. — [GitHub](https://github.com/koba-jon/svm_cpp)

**U4: K-means**
- "C++ Machine Learning Tutorial Part 3: K-Means Clustering Unsupervised Learning", Gerard Taylor, 1:07:10. Same plain-C++ MNIST infrastructure as Part 2. — [YouTube knXGdIUExBY](https://www.youtube.com/watch?v=knXGdIUExBY)
- Fallback (Python): "How to implement K-Means from scratch with Python", AssemblyAI, 23:42. — [YouTube 6UF5Ysk_2gk](https://www.youtube.com/watch?v=6UF5Ysk_2gk)
- Written C++: "Implementing k-means clustering from scratch in C++" (Reasonable Deviations blog, 2019, code on GitHub). — [Blog](https://reasonabledeviations.com/2019/10/02/k-means-in-cpp/). Also aditya1601/kmeans-clustering-cpp (73 stars). — [GitHub](https://github.com/aditya1601/kmeans-clustering-cpp)

**U4: Hierarchical (agglomerative) clustering.** I found no C++ video.
- Fallback: "Agglomerative Hierarchical Clustering | Python Code Example", CampusX, 37:23. Its code repo is campusx-official, and it likely uses scipy/sklearn rather than pure scratch code (not confirmed). — [YouTube Ka5i9TVUT-E](https://www.youtube.com/watch?v=Ka5i9TVUT-E)
- Written C++: cdalitz/hclust-cpp (93 stars), a C++ wrapper of Müllner's fastcluster. It is a real C++ implementation, but optimised and not beginner-friendly. — [GitHub](https://github.com/cdalitz/hclust-cpp)

**U4: DBSCAN (optional, not in lecture titles)**
- "DBSCAN implementation in C++", Modern C++, 7:36. Uses templates, lambdas and `std::set_union`. — [YouTube 87ogbzhXUxo](https://www.youtube.com/watch?v=87ogbzhXUxo)
- Alternative in **C, not C++**: "Clustering in C (DBSCAN)", Tsoding Daily, 4:05:24 live stream (Day 1 learning DBSCAN, Day 2 image segmentation). — [YouTube VMatzTGT8NI](https://www.youtube.com/watch?v=VMatzTGT8NI)
- Written C++: james-yoo/DBSCAN (219 stars), implemented from the Wikipedia pseudocode and "not optimised", which makes it readable. — [GitHub](https://github.com/james-yoo/DBSCAN)

**U4: PCA**
- "Linear Algebra in C++ - Part 15 - Principal Component Analysis", QuantitativeBytes, 50:11. Implements PCA on the author's own from-scratch C++ linear-algebra library (qbLinAlg), so it needs earlier episodes for the eigenvector code. — [YouTube ifxUSa5r_Ls](https://www.youtube.com/watch?v=ifxUSa5r_Ls); [GitHub qbLinAlg](https://github.com/QuantitativeBytes/qbLinAlg)
- Fallback (Python/NumPy): "How to implement PCA (Principal Component Analysis) from scratch with Python", AssemblyAI, 12:16. — [YouTube Rjr62b_h7S4](https://www.youtube.com/watch?v=Rjr62b_h7S4)
- Written C++: Parikshit00/pca_mnist ("PCA ... from scratch in C++" with its own QR eigen-solver in `eigenQR.cpp`). **Its README lists OpenCV and matplotlib-cpp as dependencies**, which are not ML libraries but still flagged. — [GitHub](https://github.com/Parikshit00/pca_mnist)

**U4: Apriori (optional, not in lecture titles).** I found no C++ video. The Apriori query returned only theory and Python.
- Theory or Python fallback: "Apriori Algorithm and it's Implementation in Python | Association Rule Mining | ML 2023", Kazi Amit Hasan, 9:07. It may use a library (not confirmed), so treat it as weak. — [YouTube BKbsCvE7pJA](https://www.youtube.com/watch?v=BKbsCvE7pJA)
- Written C++: bowbowbow/Apriori ("C++ Implementation of Apriori Algorithm", compiles with `g++ -std=c++11 apriori.cpp`). — [GitHub](https://github.com/bowbowbow/Apriori)

**U6: Perceptron**
- "Coding a perceptron in C++", William Munsch, 25:54. Uses Visual Studio 2019 and the Iris dataset. Code: github.com/wmunsch/perceptron (a C++ repo). — [YouTube kiRf-mGCP-U](https://www.youtube.com/watch?v=kiRf-mGCP-U)
- "Neural Netwoks from scratch in cpp #1 create your first neuron ( perceptron ) from scratch in c++", REBWAR AI, 9:06. Short, and leads into #2 (an FNN for XOR, 42:22, fHuRMfQqvGY). — [YouTube 8WPGA-QdPyM](https://www.youtube.com/watch?v=8WPGA-QdPyM)

**U6: MLP with backpropagation**
- "Neural Net implementation in C++", CodeWode, 1:05:24, 73k views. The description says "This video belongs to Dave Miller" and gives the original source as millermattson.com/dave/?p=54 ("Make a Neural Net Simulator in C++"). **It is a re-upload.** It is the well-known plain-STL MLP (no libraries), so credit Dave Miller and link the original page too. — [YouTube sK9AbJ4P8ao](https://www.youtube.com/watch?v=sK9AbJ4P8ao); [Original blog](http://www.millermattson.com/dave/?p=54)
- "Artificial Neural Network From Scratch in C++", Coding Man (Itan), 1:20:40. "no 3rd party library or framework". Covers activation, feedforward and backprop using hand-written matrix code. Repo: hasinaxp/simple-neural-network. — [YouTube k_VdZVJeEyg](https://www.youtube.com/watch?v=k_VdZVJeEyg)
- "C++ Machine Learning Tutorial Part 6: Deep Neural Network Implementation and Testing", Gerard Taylor, 43:56. End-to-end NN, "key point ... the implementation of the backpropagation algorithm". Code: gtaylor5/mnist_ml/NEURAL_NETWORK. Parts 4 (tZp49wmFuOo) and 5 (XyYuzBdddYk) are the theory lead-ins. — [YouTube DVQRaG1l72A](https://www.youtube.com/watch?v=DVQRaG1l72A)
- "Implementing Multi Layer Perceptron In Pure C++ | Final Lecture", Gautam Sharma, 19:52. The last part of the "Build a machine learning library from scratch using only C++" series (Part 1 is I_pF7BuhYHA, 11:16). It is a micrograd-style neuron, layer and MLP build. — [YouTube kPBK_b6bqfU](https://www.youtube.com/watch?v=kPBK_b6bqfU); [Part 1](https://www.youtube.com/watch?v=I_pF7BuhYHA)
- Written C++: TheAlgorithms `neural_network.cpp`. — [GitHub folder](https://github.com/TheAlgorithms/C-Plus-Plus/tree/master/machine_learning)

**U5: Time series (moving average, exponential smoothing, AR/ARIMA).** I found no C++ videos at all. Every search result was Excel, Python (statsmodels) or theory.
- Theory with formulas: "Moving Average | Exponential Smoothing | Weighted Moving Average | Time Series Analysis | Part 10", Tech Classes, 13:30. It is the same channel and playlist as the existing U5 lectures and covers SMA, WMA, EMA and exponential smoothing. — [YouTube jqJVOECJUYQ](https://www.youtube.com/watch?v=jqJVOECJUYQ)
- AR fallback (Python): "Autoregressive Model For Time Series Analysis | Python Tutorial", Egor Howell, 13:46, with a notebook on GitHub (egorhowell/Youtube). It probably uses statsmodels (not confirmed). — [YouTube xDVOwL1fAZI](https://www.youtube.com/watch?v=xDVOwL1fAZI)
- Written reference (C, not C++, a full library rather than beginner code): rafat/ctsa, "A Univariate Time Series Analysis and ARIMA Modeling Package in ANSI C". — [GitHub](https://github.com/rafat/ctsa)

**U2: Search algorithms**
- A*: "Path Planning - A* (A-Star)", javidx9, 31:18, 173k views. A "tutorial implementation of the A* path finding algorithm, programmed in C++, running at the command prompt". Source: OneLoneCoder/Javidx9 `OneLoneCoder_PathFinding_AStar.cpp`. It uses his olcConsoleGameEngine for drawing, but the algorithm itself is plain STL. — [YouTube icZj67PTFhc](https://www.youtube.com/watch?v=icZj67PTFhc); [Source](https://github.com/OneLoneCoder/Javidx9/blob/master/ConsoleGameEngine/SmallerProjects/OneLoneCoder_PathFinding_AStar.cpp)
- BFS: "G-5. Breadth-First Search (BFS) | C++ and Java | Traversal Technique in Graphs", take U forward, 19:39, 1.1M views. — [YouTube -tgVpUgsQ5k](https://www.youtube.com/watch?v=-tgVpUgsQ5k)
- DFS: "G-6. Depth-First Search (DFS) | C++ and Java | Traversal Technique in Graphs", take U forward, 20:16. — [YouTube Qzf1a--rhp8](https://www.youtube.com/watch?v=Qzf1a--rhp8)
- Minimax: "C++/Game Tutorial 40: AI for Tic-Tac-Toe with Minimax Algorithm", MakingGamesWithBen, 22:54, 115k views. Recursive minimax, with template and finished code on Dropbox. — [YouTube CwziaVrM_vc](https://www.youtube.com/watch?v=CwziaVrM_vc)
- Minimax (newer): "How to build an UNBEATABLE AI for Tic-Tac-Toe in C++ | Minimax Algorithm", ByteClocker, 12:00. Repo: adUst0/Tic-Tac-Toe (minimax branch). — [YouTube StXYf5xO-kw](https://www.youtube.com/watch?v=StXYf5xO-kw)
- Alpha-beta in C++: "The Trick That Makes Minimax 5x Faster (Alpha-Beta Pruning)", ByteClocker, 4:55. A sequel to the above that adds "C++ Code & Game Tree Demo" (uses SFML for the UI). — [YouTube 4ig0c0b9AW4](https://www.youtube.com/watch?v=4ig0c0b9AW4)
- Alpha-beta concept and pseudocode (language-agnostic): "Algorithms Explained – minimax and alpha-beta pruning", Sebastian Lague, 11:01, 1.4M views. Pseudocode is on pastebin. — [YouTube l-hh51ncgDI](https://www.youtube.com/watch?v=l-hh51ncgDI)
- Hill climbing: no C++ video. The closest is **C, not C++**: "C Program to Implement N Queen Problem Using Hill Climbing || Hill Climbing Artificial Intelligence", Clarity Education, 8:43. — [YouTube sSymdU3jrGg](https://www.youtube.com/watch?v=sSymdU3jrGg)
- Written C++ for A*: TheAlgorithms `machine_learning/a_star_search.cpp`. — [GitHub folder](https://github.com/TheAlgorithms/C-Plus-Plus/tree/master/machine_learning)

**Cross-cutting Python fallback series** (all are "from scratch, NumPy only"):
- Patrick Loeber, "Machine Learning From Scratch In Python - Full Course With 12 Algorithms (5 HOURS)", 4:55:24. — [YouTube rLOyrWV8gmA](https://www.youtube.com/watch?v=rLOyrWV8gmA)
- AssemblyAI "Machine Learning from Scratch" course (KNN, linear and logistic regression, DT, RF, NB, PCA, perceptron, SVM, K-means), code at github.com/AssemblyAI-Examples/Machine-Learning-From-Scratch. — [YouTube T9UcK-TxQGw description](https://www.youtube.com/watch?v=T9UcK-TxQGw)

### Inferences
- For the app, Gerard Taylor's series gives the most consistent C++ thread (one codebase across KNN, K-means and NN), but the episodes are long (about 1 hour) and unedited. Yacine (linear regression) and Dave Miller (MLP) are shorter and easier to follow for beginners.
- Where only Python exists (NB, DT, RF, SVM, PCA, hierarchical, time series), the AssemblyAI lessons (10 to 40 minutes each, NumPy only) are the most consistent fallback. Each maps almost one-to-one onto `std::vector<double>` loops.
- Time series (MA, SES, AR via least squares on lagged values) is short enough that the app could ship its own C++ snippets rather than rely on a video.

### Gaps
- I did not watch the videos. Code completeness and math depth are inferred from descriptions, chapters and length.
- I found no C++ video for random forest, SVM, Naive Bayes (excluding an auto-generated channel), hierarchical clustering, Apriori, hill climbing (C only), moving average, exponential smoothing or ARIMA.
- No beginner-level from-scratch C++ written reference was found for hierarchical clustering or time series. hclust-cpp is optimised library code and ctsa is C.
- Whether the CampusX, Kazi Amit Hasan and Egor Howell fallbacks use libraries (scipy, mlxtend, statsmodels) is not confirmed.

## Which algorithms have no decent C++ video, and what is the best fallback?

### Takeaway
There is no decent C++ video for random forest, SVM, Naive Bayes, hierarchical clustering, Apriori, time-series models or hill climbing. Normal-equation regression and logistic regression only have weak or Eigen-based C++ videos. The best fallbacks are the AssemblyAI or Patrick Loeber NumPy-only lessons for ML, Tech Classes for time-series formulas, and Clarity Education's C program for hill climbing, each paired with a C++ GitHub repo.

### Cited Findings
- Random forest: AssemblyAI kFwe2ZZU7yw (Python), plus ComePerin/RandomForest in C++. — [YouTube](https://www.youtube.com/watch?v=kFwe2ZZU7yw); [GitHub](https://github.com/ComePerin/RandomForest)
- SVM: AssemblyAI T9UcK-TxQGw (Python), plus koba-jon/svm_cpp in C++ (hard, soft and kernel SVM). — [YouTube](https://www.youtube.com/watch?v=T9UcK-TxQGw); [GitHub](https://github.com/koba-jon/svm_cpp)
- Naive Bayes: AssemblyAI TLInuAorxqE (Python), plus lrvine/Bayesian in C++. — [YouTube](https://www.youtube.com/watch?v=TLInuAorxqE); [GitHub](https://github.com/lrvine/Bayesian)
- Hierarchical: CampusX Ka5i9TVUT-E (Python), plus cdalitz/hclust-cpp in C++ (advanced). — [YouTube](https://www.youtube.com/watch?v=Ka5i9TVUT-E); [GitHub](https://github.com/cdalitz/hclust-cpp)
- Apriori: Kazi Amit Hasan BKbsCvE7pJA (Python), plus bowbowbow/Apriori in C++. — [YouTube](https://www.youtube.com/watch?v=BKbsCvE7pJA); [GitHub](https://github.com/bowbowbow/Apriori)
- Time series: Tech Classes jqJVOECJUYQ (formulas) and Egor Howell xDVOwL1fAZI (AR in Python), plus rafat/ctsa (C). — [YouTube](https://www.youtube.com/watch?v=jqJVOECJUYQ); [YouTube](https://www.youtube.com/watch?v=xDVOwL1fAZI); [GitHub](https://github.com/rafat/ctsa)
- Normal equation: NeuralNine jMpNdxnDaXg (Python closed-form), plus TheAlgorithms `ordinary_least_squares_regressor.cpp`. The Working Model jKtbNvCT8Dc is C++ but **uses Eigen**. — [YouTube](https://www.youtube.com/watch?v=jMpNdxnDaXg); [GitHub](https://github.com/TheAlgorithms/C-Plus-Plus/tree/master/machine_learning); [YouTube](https://www.youtube.com/watch?v=jKtbNvCT8Dc)
- Hill climbing: Clarity Education sSymdU3jrGg (C, N-Queens). — [YouTube](https://www.youtube.com/watch?v=sSymdU3jrGg)
- Decision tree: the C++ video exists but is a project showcase (M0sQdMnNoNQ). Google LDRbO9a6XPU (pure Python, 9:53) is the better teaching video, with juliangaal/dtree as the C++ reference. — [YouTube](https://www.youtube.com/watch?v=LDRbO9a6XPU); [GitHub](https://github.com/juliangaal/dtree)

### Inferences
- The only Eigen dependencies found are The Working Model (linear regression) and Nick G / greinermachine (logistic regression). Plain-C++ alternatives exist for both (Yacine for linear regression, Carter or a port of AssemblyAI for logistic regression), so Eigen is never strictly required.

### Gaps
- The quality of the low-star C++ repos (ComePerin/RandomForest, wmunsch/perceptron) was not reviewed beyond their READMEs.

## Suggested learning order (theory, then C++ implementation) per AIML unit

### Takeaway
Within each unit, keep the existing theory lecture first, then add the matching C++ video (or its fallback), ordered from simplest code to most complex. Do U2 graph search first, because BFS/DFS/A* need only STL containers (`queue`, `stack`, `priority_queue`). Do U3 linear regression before logistic regression and the perceptron, since they share the gradient-descent code.

### Cited Findings (each pairing uses theory IDs from courses.js and implementation IDs verified above)
- **U2:** BFS theory qul0f79gxGs, then -tgVpUgsQ5k. DFS theory f8luGFRtshY, then Qzf1a--rhp8. Hill climbing 3SiWtAnUROs, then sSymdU3jrGg (C). A* tvAh0JZF2YE, then icZj67PTFhc. Minimax Ntu8nNBL28o, then CwziaVrM_vc or StXYf5xO-kw. Alpha-beta dEs_kbvu_0s, then l-hh51ncgDI (pseudocode), then 4ig0c0b9AW4 (C++). — [javidx9](https://www.youtube.com/watch?v=icZj67PTFhc); [take U forward BFS](https://www.youtube.com/watch?v=-tgVpUgsQ5k)
- **U3:** Linear regression lzGKRSvs5HM, then hGZJtBUbnAk / 3bFs3_NvvIs (GD), then jMpNdxnDaXg + the TheAlgorithms OLS file (normal equation). Logistic regression x74JPEneGA8, then tEF5zxjOxdQ (+ Patrick Loeber or AssemblyAI). KNN CJjSPCslxqQ, then E1K9SZCm0fQ (data loading), then oCF8QwJ_1-A. Decision tree RVuy1ezN_qA/ffZ0ShPi-wg, then LDRbO9a6XPU, then M0sQdMnNoNQ / juliangaal/dtree. Random forest WkFtIqWmX9o, then kFwe2ZZU7yw. SVM xLkk6MUrvrw/0MJTaPoHv-g, then T9UcK-TxQGw + koba-jon/svm_cpp. (Optional NB: TLInuAorxqE.) — [Yacine](https://www.youtube.com/watch?v=hGZJtBUbnAk); [Gerard Taylor KNN](https://www.youtube.com/watch?v=oCF8QwJ_1-A)
- **U4:** K-means CLKW6uWJtTc, then knXGdIUExBY. Hierarchical 7enWesSofhg/EFhcDnw7RGY, then Ka5i9TVUT-E. PCA 83x5X66uWK0/o0NNUeWNnL4, then Rjr62b_h7S4, then ifxUSa5r_Ls (C++). (Optional DBSCAN 87ogbzhXUxo. Optional Apriori: bowbowbow/Apriori.) — [Gerard Taylor K-means](https://www.youtube.com/watch?v=knXGdIUExBY)
- **U5:** zB4nuPKCRmI (AR/MA/ARIMA theory), then jqJVOECJUYQ (MA/ES formulas), then xDVOwL1fAZI (AR code, Python). Implement SMA, SES and AR(p) via least squares in C++ by hand. — [Tech Classes](https://www.youtube.com/watch?v=jqJVOECJUYQ)
- **U6:** Perceptron FKJeFvDgyTA, then kiRf-mGCP-U or 8WPGA-QdPyM. Forward and backprop 6B9kPHXlcQQ/83E3g9a4Psg/k3B8ZoxTpOk, then sK9AbJ4P8ao (Dave Miller), then k_VdZVJeEyg or DVQRaG1l72A. — [CodeWode / Dave Miller](https://www.youtube.com/watch?v=sK9AbJ4P8ao)

### Inferences
- Gerard Taylor Part 1 (ETL, 1:08:07) is a prerequisite for his KNN, K-means and NN episodes, so the app should insert it once, before the first Gerard Taylor lesson in U3.
- U1 (Fundamentals of AI) has no algorithm to implement, so no C++ pairing is needed.

### Gaps
- I did not check the official VIT Pune syllabus PDF, so whether NB, DBSCAN and Apriori are examinable is unknown.

---

### Machine-readable table

| algorithm | target_module_id | video_id | exact_title | channel | language | notes |
|---|---|---|---|---|---|---|
| BFS | aiml-u2 | -tgVpUgsQ5k | G-5. Breadth-First Search (BFS) \| C++ and Java \| Traversal Technique in Graphs | take U forward | C++ | 19:39; graph BFS with queue |
| DFS | aiml-u2 | Qzf1a--rhp8 | G-6. Depth-First Search (DFS) \| C++ and Java \| Traversal Technique in Graphs | take U forward | C++ | 20:16; recursive DFS |
| hill climbing | aiml-u2 | sSymdU3jrGg | C Program to Implement N Queen Problem Using Hill Climbing \|\| Hill Climbing Artificial Intelligence | Clarity Education | other (C) | 8:43; no C++ video found |
| A* | aiml-u2 | icZj67PTFhc | Path Planning - A* (A-Star) | javidx9 | C++ | 31:18; source on OneLoneCoder/Javidx9; console engine for drawing only |
| minimax | aiml-u2 | CwziaVrM_vc | C++/Game Tutorial 40: AI for Tic-Tac-Toe with Minimax Algorithm | MakingGamesWithBen | C++ | 22:54; tic-tac-toe; code on Dropbox |
| minimax | aiml-u2 | StXYf5xO-kw | How to build an UNBEATABLE AI for Tic-Tac-Toe in C++ \| Minimax Algorithm | ByteClocker | C++ | 12:00; repo adUst0/Tic-Tac-Toe |
| alpha-beta | aiml-u2 | 4ig0c0b9AW4 | The Trick That Makes Minimax 5x Faster (Alpha-Beta Pruning) | ByteClocker | C++ | 4:55; sequel to StXYf5xO-kw; SFML UI |
| alpha-beta | aiml-u2 | l-hh51ncgDI | Algorithms Explained – minimax and alpha-beta pruning | Sebastian Lague | other (pseudocode) | 11:01; concept + pastebin pseudocode |
| linear regression (GD) | aiml-u3 | hGZJtBUbnAk | Linear Regression from Scratch in C++ (2020) | Deep Learning with Yacine | C++ | 14:58; no libraries except I/O; best beginner pick |
| linear regression (GD) | aiml-u3 | 3bFs3_NvvIs | Linear Regression in C++ | Deep Learning with Yacine | C++ | 20:52; theory 0:30 then code 6:35 |
| linear regression (GD) | aiml-u3 | -D7sEO0woeM | Linear Regression From Scratch: Pure Math + C++ vs sklearn | Dev In Nutshell | C++ | 1:12:46; math + C++, compares with sklearn; long |
| linear regression (normal eq.) | aiml-u3 | jKtbNvCT8Dc | Machine Learning C++ Tutorial: ETL + Linear Regression (Part I) | The Working Model | C++ (Eigen) | 37:37; FLAG: uses Eigen |
| linear regression (normal eq.) | aiml-u3 | jMpNdxnDaXg | Linear Regression From Scratch in Python (Mathematical, Closed-Form) | NeuralNine | other (Python) | 27:26; pair with TheAlgorithms ordinary_least_squares_regressor.cpp |
| logistic regression | aiml-u3 | tEF5zxjOxdQ | Implementing Logistic Regression in C++ | Carter | C++ | 5:15; short, no code link |
| logistic regression | aiml-u3 | sVv2zglUQTA | Building a Machine Learning Library in C++ \| Episode 5 \| Logistic Regression | Nick G | C++ (Eigen) | 17:29; FLAG: repo uses Eigen; very low views |
| KNN | aiml-u3 | E1K9SZCm0fQ | C++ Machine Learning Tutorial Part 1 - Extract, Transform, Load (ETL) | Gerard Taylor | C++ | 1:08:07; prerequisite data loader (MNIST) |
| KNN | aiml-u3 | oCF8QwJ_1-A | C++ Machine Learning Tutorial Part 2: K-Nearest Neighbors (KNN) | Gerard Taylor | C++ | 1:04:02; plain C++; repo gtaylor5/mnist_ml |
| Naive Bayes | aiml-u3 | TLInuAorxqE | How to implement Naive Bayes from scratch with Python | AssemblyAI | other (Python) | 14:37; optional; C++ ref lrvine/Bayesian |
| decision tree | aiml-u3 | LDRbO9a6XPU | Let’s Write a Decision Tree Classifier from Scratch - Machine Learning Recipes #8 | Google for Developers | other (Python) | 9:53; pure Python CART/Gini; C++ ref juliangaal/dtree |
| decision tree | aiml-u3 | M0sQdMnNoNQ | CDTREE: Building a Decision Tree in C++ | TehFingergunz | C++ | 18:57; project walkthrough; repo bcbabrich/CDTREE |
| decision tree | aiml-u3 | NxEHSAfFlK8 | How to implement Decision Trees from scratch with Python | AssemblyAI | other (Python) | 37:24 |
| random forest | aiml-u3 | kFwe2ZZU7yw | How to implement Random Forest from scratch with Python | AssemblyAI | other (Python) | 13:31; no C++ video; C++ ref ComePerin/RandomForest |
| SVM | aiml-u3 | T9UcK-TxQGw | How to implement SVM (Support Vector Machine) from scratch with Python | AssemblyAI | other (Python) | 14:45; hinge-loss GD; C++ ref koba-jon/svm_cpp |
| all ML (fallback) | aiml-u3 | rLOyrWV8gmA | Machine Learning From Scratch In Python - Full Course With 12 Algorithms (5 HOURS) | Patrick Loeber | other (Python) | 4:55:24; NumPy only |
| K-means | aiml-u4 | knXGdIUExBY | C++ Machine Learning Tutorial Part 3: K-Means Clustering Unsupervised Learning | Gerard Taylor | C++ | 1:07:10; plain C++; same codebase as KNN |
| K-means | aiml-u4 | 6UF5Ysk_2gk | How to implement K-Means from scratch with Python | AssemblyAI | other (Python) | 23:42; C++ ref reasonabledeviations.com blog |
| hierarchical clustering | aiml-u4 | Ka5i9TVUT-E | Agglomerative Hierarchical Clustering \| Python Code Example | CampusX | other (Python) | 37:23; no C++ video; may use scipy/sklearn; C++ ref cdalitz/hclust-cpp (advanced) |
| DBSCAN | aiml-u4 | 87ogbzhXUxo | DBSCAN implementation in C++ | Modern C++ | C++ | 7:36; templates/lambdas/STL; optional topic |
| DBSCAN | aiml-u4 | VMatzTGT8NI | Clustering in C (DBSCAN) | Tsoding Daily | other (C) | 4:05:24 live stream; optional |
| PCA | aiml-u4 | ifxUSa5r_Ls | Linear Algebra in C++ - Part 15 - Principal Component Analysis | QuantitativeBytes | C++ | 50:11; uses author's own from-scratch linalg lib qbLinAlg |
| PCA | aiml-u4 | Rjr62b_h7S4 | How to implement PCA (Principal Component Analysis) from scratch with Python | AssemblyAI | other (Python) | 12:16 |
| Apriori | aiml-u4 | BKbsCvE7pJA | Apriori Algorithm and it's Implementation in Python \| Association Rule Mining \| ML 2023 | Kazi Amit Hasan | other (Python) | 9:07; optional; may use a library; C++ ref bowbowbow/Apriori |
| moving average / exp. smoothing | aiml-u5 | jqJVOECJUYQ | Moving Average \| Exponential Smoothing \| Weighted Moving Average \| Time Series Analysis \| Part 10 | Tech Classes | other (theory/Python) | 13:30; no C++ video exists; formulas for SMA/WMA/EMA/SES |
| AR / ARIMA basics | aiml-u5 | xDVOwL1fAZI | Autoregressive Model For Time Series Analysis \| Python Tutorial | Egor Howell | other (Python) | 13:46; likely statsmodels; C ref rafat/ctsa |
| perceptron | aiml-u6 | kiRf-mGCP-U | Coding a perceptron in C++ | William Munsch | C++ | 25:54; Iris; repo wmunsch/perceptron |
| perceptron | aiml-u6 | 8WPGA-QdPyM | Neural Netwoks from scratch in cpp #1 create your first neuron ( perceptron ) from scratch in c++ | REBWAR AI | C++ | 9:06; continues in fHuRMfQqvGY (XOR FNN, 42:22) |
| MLP + backprop | aiml-u6 | sK9AbJ4P8ao | Neural Net implementation in C++ | CodeWode | C++ | 1:05:24; RE-UPLOAD of Dave Miller's tutorial (millermattson.com/dave/?p=54); plain STL |
| MLP + backprop | aiml-u6 | k_VdZVJeEyg | Artificial Neural Network From Scratch in C++ | Coding Man (Itan) | C++ | 1:20:40; no 3rd-party libs; repo hasinaxp/simple-neural-network |
| MLP + backprop | aiml-u6 | DVQRaG1l72A | C++ Machine Learning Tutorial Part 6: Deep Neural Network Implementation and Testing | Gerard Taylor | C++ | 43:56; backprop focus; theory in Parts 4 (tZp49wmFuOo) & 5 (XyYuzBdddYk) |
| MLP + backprop | aiml-u6 | kPBK_b6bqfU | Implementing Multi Layer Perceptron In Pure C++ \| Final Lecture | Gautam Sharma | C++ | 19:52; end of series starting I_pF7BuhYHA |
