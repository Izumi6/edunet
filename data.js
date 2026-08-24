// =========================================================
// EDUNET — DATASET & AI COPILOT KNOWLEDGE BASE
// =========================================================

const PLAYGROUND_TEMPLATES = {
  python: `# 🧠 Neuromorphic Leaky Integrate-and-Fire (LIF) Neuron Model
import numpy as np

def simulate_lif_neuron(timesteps=50, threshold=1.0, decay=0.9, input_current=0.3):
    voltage = 0.0
    spikes = []
    
    print("--- Simulating LIF SNN Neuron Dynamics ---")
    for t in range(timesteps):
        # Leaky decay + input integration
        voltage = voltage * decay + input_current
        if voltage >= threshold:
            spikes.append(t)
            voltage = 0.0 # Reset potential
            print(f"[t={t:02d}] ⚡ SPIKE FIRED! (V >= {threshold}) -> Reset to 0.0V")
        else:
            print(f"[t={t:02d}] Subthreshold potential: V = {voltage:.4f}")
            
    print(f"\\nTotal Spikes Generated: {len(spikes)} across {timesteps}ms")
    return spikes

simulate_lif_neuron()`,

  javascript: `// ⚡ AES-256 Block Chunking & Node Distribution Simulator
function simulateHDFSChunking(payloadSizeKB = 1024, blockSizeKB = 256, nodes = 3) {
  const totalBlocks = Math.ceil(payloadSizeKB / blockSizeKB);
  const cluster = {};
  for (let i = 1; i <= nodes; i++) cluster['DataNode_' + i] = [];

  console.log(\`--- Chunking \${payloadSizeKB}KB File into \${blockSizeKB}KB Blocks ---\`);
  for (let b = 0; b < totalBlocks; b++) {
    const assignedNode = 'DataNode_' + ((b % nodes) + 1);
    const blockId = \`block_\${b + 1}_aes256_enc\`;
    cluster[assignedNode].push(blockId);
    console.log(\`📦 Block \${b + 1} [\${blockSizeKB}KB] -> Encrypted with AES-256 -> \${assignedNode}\`);
  }

  console.log('\\n📊 Cluster Node Distribution:');
  console.table(cluster);
}

simulateHDFSChunking(1024, 256, 3);`,

  cpp: `// ⚙️ AVL Tree Self-Balancing Invariant Check in C++
#include <iostream>
#include <algorithm>
using namespace std;

struct Node {
    int key, height;
    Node *left = nullptr, *right = nullptr;
    Node(int k) : key(k), height(1) {}
};

int getHeight(Node* n) { return n ? n->height : 0; }
int getBalanceFactor(Node* n) { return n ? getHeight(n->left) - getHeight(n->right) : 0; }

int main() {
    cout << "=== AVL Tree Balance Invariant & Rotations ===" << endl;
    Node* root = new Node(30);
    root->left = new Node(20);
    root->left->left = new Node(10); // Left-Left (LL) imbalance

    int balance = getBalanceFactor(root);
    cout << "Root key: " << root->key << " | Balance Factor: " << balance << endl;
    if (balance > 1) {
        cout << "⚠️ LL Heavy detected -> Executing Right Rotation (Single Rotation)..." << endl;
        Node* newRoot = root->left;
        root->left = newRoot->right;
        newRoot->right = root;
        cout << "✅ Tree Balanced! New Root Key: " << newRoot->key << endl;
    }
    return 0;
}`
};

const COPILOT_PRESETS = {
  'explain backpropagation': {
    title: '🧠 Backpropagation & Gradient Descent Mathematical Intuition',
    content: `
      <p><strong>Backpropagation</strong> is the algorithm used to calculate the partial derivatives (gradients) of the loss function $L$ with respect to every weight $w_{ij}$ in a neural network using the multivariable <strong>Chain Rule</strong> of calculus.</p>
      
      <h4>1. The Core Objective</h4>
      <p>We want to minimize the loss $L(\\hat{y}, y)$. To update weight $w$, we compute:</p>
      <pre>w = w - \\eta \\cdot \\frac{\\partial L}{\\partial w}</pre>
      
      <h4>2. The 3-Step Chain Rule</h4>
      <p>For an output layer neuron with activation $a = \\sigma(z)$ where $z = w \\cdot x + b$:</p>
      <pre>
\\frac{\\partial L}{\\partial w} = \\frac{\\partial L}{\\partial a} \\cdot \\frac{\\partial a}{\\partial z} \\cdot \\frac{\\partial z}{\\partial w}
= (a - y) \\cdot \\sigma'(z) \\cdot x
      </pre>
      
      <h4>3. Key Takeaway</h4>
      <p>Backpropagation propagates the error $\\delta$ backwards from output layer to input layer, avoiding redundant matrix multiplications by dynamic programming caching.</p>
    `
  },

  'cap theorem': {
    title: '☁️ CAP Theorem in Distributed Systems Architecture',
    content: `
      <p>The <strong>CAP Theorem (Brewer's Theorem)</strong> states that any distributed data store can simultaneously provide at most <strong>two out of the following three guarantees</strong>:</p>
      
      <h4>1. Consistency (C)</h4>
      <p>Every read operation receives the most recent write or an error. All nodes in the cluster see identical data at the same instant.</p>
      
      <h4>2. Availability (A)</h4>
      <p>Every non-failing node returns a successful response for every request—without guaranteeing it contains the latest write.</p>
      
      <h4>3. Partition Tolerance (P)</h4>
      <p>The system continues to function despite arbitrary message loss or network partitions between nodes. <em>In real networks, network partitions are inevitable!</em></p>
      
      <h4>The Reality</h4>
      <p>Because Partition Tolerance (P) is mandatory for physical networks, systems must choose between <strong>CP (Consistency + Partition Tolerance)</strong> like MongoDB/HBase or <strong>AP (Availability + Partition Tolerance)</strong> like Cassandra/DynamoDB.</p>
    `
  },

  'spiking neural networks': {
    title: '⚡ Spiking Neural Networks (SNN) & Neuromorphic Computing',
    content: `
      <p><strong>Spiking Neural Networks (SNNs)</strong> represent the 3rd generation of artificial neural networks. Unlike standard ANNs that pass continuous floating-point activations, SNNs communicate via discrete, sparse <strong>action potentials (spikes)</strong> over time.</p>
      
      <h4>Key Differences from ANNs:</h4>
      <ul>
        <li><strong>Event-Driven Processing:</strong> Neurons only compute when receiving a spike, consuming micro-joules of energy on neuromorphic chips (e.g. Intel Loihi, BrainScaleS).</li>
        <li><strong>Temporal Coding:</strong> Information is encoded in the exact timing between spikes rather than static scalar values.</li>
        <li><strong>LIF (Leaky Integrate-and-Fire) Dynamics:</strong> Membrane potential integrates incoming currents and leaks over time until hitting threshold $V_{th}$.</li>
      </ul>
    `
  },

  'aes-256': {
    title: '🔒 AES-256-CBC vs ECB Encryption Architecture',
    content: `
      <p><strong>Advanced Encryption Standard (AES)</strong> is a symmetric block cipher operating on 128-bit blocks with a 256-bit key through 14 rounds of substitution-permutation networks.</p>
      
      <h4>Why CBC Mode is Superior to ECB:</h4>
      <p><strong>ECB (Electronic Codebook):</strong> Encrypts each 16-byte block independently. Identical plaintext blocks always produce identical ciphertext blocks, leaking structural image patterns.</p>
      <p><strong>CBC (Cipher Block Chaining):</strong> XORs each plaintext block with the preceding ciphertext block before encryption, using a unique cryptographically random Initialization Vector (IV).</p>
      <pre>
C_0 = AES_Enc(P_0 \\oplus IV, Key)
C_i = AES_Enc(P_i \\oplus C_{i-1}, Key)
      </pre>
    `
  },

  'b+ trees': {
    title: '🗄️ B+ Tree Indexing in Relational Databases (PostgreSQL / MySQL)',
    content: `
      <p><strong>B+ Trees</strong> are self-balancing $N$-ary search trees optimized for block storage systems (SSDs and hard drives). They power primary indexes in relational databases.</p>
      
      <h4>Why B+ Trees Beat Binary Search Trees for DBs:</h4>
      <ul>
        <li><strong>High Fanout:</strong> Each node contains hundreds of keys, keeping tree height shallow ($h \\le 3-4$ even for billions of rows), reducing expensive disk I/O.</li>
        <li><strong>Linked Leaf Nodes:</strong> All data pointers reside in leaf nodes, connected via a doubly-linked list for ultra-fast $O(\\log N + K)$ range queries.</li>
      </ul>
    `
  },

  'deadlock': {
    title: '🖥️ The 4 Coffman Deadlock Conditions in Operating Systems',
    content: `
      <p>A <strong>Deadlock</strong> occurs when a set of concurrent processes are blocked because each process is holding a resource and waiting for another resource acquired by another process.</p>
      
      <h4>The 4 Coffman Conditions:</h4>
      <ol>
        <li><strong>Mutual Exclusion:</strong> At least one resource is held in a non-shareable mode.</li>
        <li><strong>Hold and Wait:</strong> A process holds at least one resource while waiting to acquire additional resources held by others.</li>
        <li><strong>No Preemption:</strong> Resources cannot be forcibly taken from a process holding them; they must be released voluntarily.</li>
        <li><strong>Circular Wait:</strong> A closed chain of processes exists: $P_0$ waits for $P_1$, $P_1$ waits for $P_2$, ..., $P_n$ waits for $P_0$.</li>
      </ol>
      <p>Breaking <em>any single one</em> of these four conditions guarantees freedom from deadlock.</p>
    `
  }
};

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
