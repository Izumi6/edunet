// =========================================================
// EDUNET — CURATED ENGINEERING & AI CURRICULUM DATASET
// =========================================================

const COURSES = [
  {
    id: 'ai-ml-snn',
    title: 'Advanced Machine Learning & Spiking Neural Networks',
    category: 'ai',
    categoryName: 'AI & Machine Learning',
    level: 'Advanced',
    duration: '10 Weeks',
    lectures: '28 Modules',
    students: '1,420',
    rating: '4.9 ★',
    icon: '🧠',
    gradient: 'from-violet-500 to-indigo-600',
    desc: 'Master deep neural architectures, gradient descent dynamics, Transformer attention mechanisms, and biological Leaky Integrate-and-Fire neuromorphic computing.',
    syllabus: [
      'Mathematical Foundations: Convex Optimization & Gradient Proofs',
      'Deep Feedforward Networks & Backpropagation Implementation',
      'Attention Mechanisms & Transformer Architecture from Scratch',
      'LLM Memory Architectures & Future-Aware Context Management (FAMM)',
      'Neuromorphic Computing: Spiking Neural Networks (SNN) & Event-Driven Processing',
      'Production Model Quantization, ONNX Export & Edge Inference'
    ]
  },
  {
    id: 'cloud-security',
    title: 'Distributed Cloud Architecture & AES-256 Storage',
    category: 'cloud',
    categoryName: 'Cloud & Security',
    level: 'Intermediate',
    duration: '8 Weeks',
    lectures: '22 Modules',
    students: '1,180',
    rating: '4.8 ★',
    icon: '☁️',
    gradient: 'from-blue-500 to-cyan-500',
    desc: 'Architect fault-tolerant distributed file systems inspired by Hadoop HDFS, implement AES-256-CBC chunk-level encryption, and build Zero-Trust API gateways.',
    syllabus: [
      'Distributed Systems Principles & CAP Theorem Trade-offs',
      'HDFS Architecture: NameNode, DataNode & Block Chunking Strategy',
      'Applied Cryptography: AES-256-CBC, IV generation & HMAC signatures',
      'Round-Robin & Hash-Ring Node Allocation Strategies',
      'Zero-Trust Architecture & Role-Based Access Control (RBAC)',
      'Production Deployment with Docker, Kubernetes & Vercel Serverless'
    ]
  },
  {
    id: 'dsa-mastery',
    title: 'Data Structures, Graph Algorithms & Competitive Coding',
    category: 'dsa',
    categoryName: 'DSA & Algorithms',
    level: 'All Levels',
    duration: '12 Weeks',
    lectures: '36 Modules',
    students: '2,350',
    rating: '4.9 ★',
    icon: '⚡',
    gradient: 'from-emerald-500 to-teal-600',
    desc: 'Comprehensive algorithmic mastery from self-balancing AVL/Red-Black trees to dynamic programming, Dijkstra shortest paths, and network flows in C++ and Python.',
    syllabus: [
      'Asymptotic Analysis, Master Theorem & Recursion Trees',
      'Self-Balancing Trees: AVL Rotations & Red-Black Invariants',
      'Graph Traversal: BFS, DFS, Dijkstra, Bellman-Ford & A* Search',
      'Dynamic Programming: Memoization, Tabulation & Bitmask DP',
      'Disjoint Set Union (DSU) & Segment Trees with Lazy Propagation',
      'System Interview Coding Patterns: Sliding Window, 2-Pointers & Monotonic Stacks'
    ]
  },
  {
    id: 'os-linux-kernel',
    title: 'Operating Systems Architecture & Linux Kernel Internals',
    category: 'systems',
    categoryName: 'Core Systems & OS',
    level: 'Advanced',
    duration: '9 Weeks',
    lectures: '24 Modules',
    students: '980',
    rating: '4.8 ★',
    icon: '🖥️',
    gradient: 'from-amber-500 to-orange-600',
    desc: 'Deep exploration of process scheduling, virtual memory management, page tables, system calls, concurrency primitives, and ext4 filesystem drivers.',
    syllabus: [
      'Process Life Cycle, CPU Scheduling & Context Switching',
      'Concurrency: Mutexes, Semaphores, Condition Variables & Deadlock Proofs',
      'Virtual Memory Architecture, Multilevel Paging & TLB Caching',
      'Storage Subsystems: File Allocation Tables, Inodes & Journaling',
      'Linux Kernel Modules & POSIX System Call Interception',
      'Performance Profiling with eBPF, perf & Valgrind'
    ]
  },
  {
    id: 'iot-embedded-rfid',
    title: 'Embedded Systems & Smart RFID Hardware Security',
    category: 'embedded',
    categoryName: 'IoT & Embedded',
    level: 'Intermediate',
    duration: '6 Weeks',
    lectures: '18 Modules',
    students: '740',
    rating: '4.7 ★',
    icon: '🔌',
    gradient: 'from-rose-500 to-pink-600',
    desc: 'Bridge hardware and software by engineering microcontroller firmware, SPI/I2C communication protocols, and cryptographic RFID access control systems.',
    syllabus: [
      'Microcontroller Architecture: Registers, Timers & Interrupt Service Routines (ISR)',
      'Hardware Bus Protocols: SPI, I2C, UART & CAN Bus',
      'RFID & NFC Technology: 13.56MHz Protocols & MIFARE Encryption',
      'Multi-Factor Authentication on Hardware Targets',
      'Low-Power Sleep Modes & Energy Optimization in IoT',
      'PCB Design Basics & Embedded Firmware Testing in C++'
    ]
  },
  {
    id: 'dbms-architecture',
    title: 'Database Management Systems & High-Throughput SQL',
    category: 'systems',
    categoryName: 'Core Systems & OS',
    level: 'Intermediate',
    duration: '8 Weeks',
    lectures: '20 Modules',
    students: '1,290',
    rating: '4.8 ★',
    icon: '🗄️',
    gradient: 'from-indigo-500 to-purple-600',
    desc: 'Learn how relational engines execute queries: B+ Tree indexing, Write-Ahead Logging (WAL), ACID transaction isolation levels, and distributed sharding.',
    syllabus: [
      'Relational Algebra & Normalization (1NF through BCNF)',
      'Storage Engines: Row-oriented (PostgreSQL) vs Column-oriented',
      'B+ Tree Indexing & Query Execution Plan Optimization',
      'ACID Guarantees, Two-Phase Locking (2PL) & MVCC Architecture',
      'Write-Ahead Logging (WAL) & Crash Recovery Algorithms (ARIES)',
      'Distributed Databases: Consistent Hashing, Sharding & Replication'
    ]
  },
  {
    id: 'fullstack-saas',
    title: 'Full-Stack SaaS Architecture with Next.js & Node.js',
    category: 'cloud',
    categoryName: 'Cloud & Security',
    level: 'Intermediate',
    duration: '8 Weeks',
    lectures: '26 Modules',
    students: '1,890',
    rating: '4.9 ★',
    icon: '🌐',
    gradient: 'from-cyan-500 to-blue-600',
    desc: 'Build scalable production SaaS applications from ground up with React, Next.js App Router, JWT authentication, MongoDB aggregations, and edge caching.',
    syllabus: [
      'Next.js 14+ Server Components vs Client Hydration',
      'Secure Authentication Flows: JWT, Refresh Tokens & OAuth2',
      'REST API Design & High-Performance Data Validation',
      'MongoDB Aggregation Pipelines & Index Optimization',
      'Real-Time WebSockets & Server-Sent Events (SSE)',
      'CI/CD Pipelines, Edge Functions & Vercel Production Optimization'
    ]
  },
  {
    id: 'nlp-fake-news',
    title: 'Natural Language Processing & Text Classification',
    category: 'ai',
    categoryName: 'AI & Machine Learning',
    level: 'Intermediate',
    duration: '7 Weeks',
    lectures: '18 Modules',
    students: '910',
    rating: '4.8 ★',
    icon: '📰',
    gradient: 'from-emerald-500 to-cyan-500',
    desc: 'Build NLP pipelines from tokenization and TF-IDF to BERT embeddings for detecting disinformation, spam detection, and sentiment analysis.',
    syllabus: [
      'Text Preprocessing, Tokenization, Lemmatization & Stopwords',
      'Feature Extraction: TF-IDF, N-grams & Word2Vec Embeddings',
      'Supervised Text Classifiers: Multinomial Naive Bayes, SVM & Random Forest',
      'Recurrent Architectures: LSTM, Bi-LSTM & GRU for Sequences',
      'Pretrained Transformers: DistilBERT Fine-Tuning for Disinformation Detection',
      'Model Evaluation: Precision, Recall, F1-Score & ROC-AUC Curves'
    ]
  }
];

const QUIZ_QUESTIONS = [
  {
    id: 1,
    topic: 'Machine Learning',
    question: 'Which optimization algorithm uses adaptive learning rates by tracking both the exponentially decaying average of past gradients and squared gradients?',
    options: [
      'Stochastic Gradient Descent (SGD)',
      'Adam (Adaptive Moment Estimation)',
      'AdaGrad',
      'Momentum SGD'
    ],
    answer: 1,
    explanation: 'Adam combines the benefits of AdaGrad and RMSProp by storing an exponentially decaying average of past gradients (first moment) and past squared gradients (second moment).'
  },
  {
    id: 2,
    topic: 'Cloud Security',
    question: 'Why is AES-256-CBC considered more secure for multi-block payloads compared to AES-256-ECB?',
    options: [
      'CBC uses 512-bit keys instead of 256-bit',
      'CBC XORs each plaintext block with the previous ciphertext block, preventing identical plaintext blocks from producing identical ciphertexts',
      'CBC does not require an initialization vector (IV)',
      'CBC executes 10x faster on CPU hardware'
    ],
    answer: 1,
    explanation: 'In ECB mode, identical plaintext blocks always result in identical ciphertexts, exposing structural patterns (e.g., the ECB Penguin). CBC introduces an IV and chaining to randomize identical blocks.'
  },
  {
    id: 3,
    topic: 'Algorithms & Complexity',
    question: 'What is the tightest upper-bound time complexity for searching an element in a balanced Binary Search Tree (AVL Tree) containing N nodes?',
    options: [
      'O(1)',
      'O(log N)',
      'O(N)',
      'O(N log N)'
    ],
    answer: 1,
    explanation: 'Because AVL trees maintain a strict height balance invariant (|h_left - h_right| <= 1), the maximum tree height is strictly bounded by ~1.44 * log2(N), guaranteeing O(log N) search time.'
  },
  {
    id: 4,
    topic: 'Operating Systems',
    question: 'Which of the following is NOT one of the four Coffman conditions necessary for a system Deadlock to occur?',
    options: [
      'Mutual Exclusion',
      'Hold and Wait',
      'Preemption of resources by kernel scheduler',
      'Circular Wait'
    ],
    answer: 2,
    explanation: 'The Coffman condition is "NO Preemption"—meaning resources cannot be forcibly confiscated from a process holding them until the process voluntarily releases them.'
  },
  {
    id: 5,
    topic: 'Distributed Systems',
    question: 'According to the CAP Theorem, when a network partition (P) occurs in a distributed cluster, what fundamental trade-off must be made?',
    options: [
      'Trade-off between Speed and Storage',
      'Trade-off between Consistency (C) and Availability (A)',
      'Trade-off between Encryption and Compression',
      'Trade-off between Throughput and Latency'
    ],
    answer: 1,
    explanation: 'When network partitions occur, a distributed system must choose between returning errors/stalling to guarantee strict consistency (CP) or continuing to serve stale reads to maintain availability (AP).'
  }
];

const VAULT_RESOURCES = [
  {
    title: 'Machine Learning & Deep Neural Network Cheat Sheet',
    category: 'AI / ML',
    pages: '12 Pages',
    tag: 'Formulas & Math',
    desc: 'Comprehensive summary of Loss functions (Cross-Entropy, MSE), Backpropagation chain rules, Activation derivatives, and Regularization (L1, L2, Dropout).'
  },
  {
    title: 'HDFS Distributed File System Architecture Blueprint',
    category: 'Cloud / Systems',
    pages: '8 Pages',
    tag: 'Architecture',
    desc: 'Visual flow diagrams of NameNode metadata management, DataNode heartbeats, Block report synchronization, and AES-256 chunk encryption pipelines.'
  },
  {
    title: 'Data Structures & Algorithmic Patterns Quick Reference',
    category: 'DSA',
    pages: '15 Pages',
    tag: 'Code Reference',
    desc: 'Cheat sheet covering 14 essential competitive programming patterns: Sliding Window, Fast/Slow Pointers, Top-K Heap elements, and Tree traversals in C++.'
  },
  {
    title: 'Linux Kernel System Calls & POSIX Thread Synchronization',
    category: 'Systems / OS',
    pages: '10 Pages',
    tag: 'Low-Level Systems',
    desc: 'POSIX pthread API reference, mutex lock implementations, futex primitives, memory fences, and virtual memory page replacement algorithms.'
  },
  {
    title: 'Database Indexing & B+ Tree Search Optimization Guide',
    category: 'Databases',
    pages: '9 Pages',
    tag: 'Database Internals',
    desc: 'Deep dive into B+ Tree page splits, clustered vs non-clustered indexes, Write-Ahead Log (WAL) structure, and multi-version concurrency control (MVCC).'
  },
  {
    title: 'Embedded C++ & RFID Protocol Security Handout',
    category: 'IoT / Embedded',
    pages: '6 Pages',
    tag: 'Hardware Security',
    desc: 'Timing diagrams for SPI/I2C communication, 13.56 MHz RFID tag challenge-response handshake, and interrupt handling best practices.'
  }
];
