export const roadmapData = [
  {
    id: "phase1",
    title: "Phase 1: Deep Learning & Tensor Operations",
    shortTitle: "Tensors & Core DL",
    duration: 35,
    description: "Fill the mathematical and structural gaps. Master multi-dimensional matrix operations, autograd computational graphs, and custom PyTorch backpropagation loops.",
    topics: [
      {
        id: "tensor_mechanics",
        title: "Tensor Operations & Autograd Graphs",
        duration: 15,
        description: "Deep dive into tensor manipulation, device orchestration (CPU vs CUDA), and automatic differentiation workflows.",
        tasks: [
          "Configure PyTorch tensors and practice dimension squeezing, unsqueezing, and transposition rules (2h)",
          "Implement a custom backward gradient hook using PyTorch autograd mechanics (2h)",
          "Compare computation velocities for Matrix multiplication on CPU vs CUDA devices (2h)",
          "Optimize custom DataLoader instances with pin_memory and high num_workers count (2h)",
          "Build and verify weight initialization strategies like Xavier and Kaiming normal methods (2h)",
          "Profile PyTorch GPU memory use and execute torch.cuda.empty_cache() checkpoints (2h)",
          "Implement a custom loss function matching categorical cross-entropy penalty metrics (3h)"
        ],
        resources: [
          { name: "PyTorch Autograd Tutorial", link: "https://pytorch.org/tutorials/beginner/blitz/autograd_tutorial.html" },
          { name: "Andrej Karpathy: Building Micrograd", link: "https://www.youtube.com/watch?v=VMj-3S1tku0" }
        ]
      },
      {
        id: "nn_optimization",
        title: "Neural Networks from Scratch & Custom Training Loops",
        duration: 20,
        description: "Code training and validation loops, manage gradient descent optimization parameters, and implement metrics tracking.",
        tasks: [
          "Code a neural network layer from scratch implementing manual backpropagation updates (2h)",
          "Configure learning rate scheduling filters like Cosine Annealing with Warm Restarts (2h)",
          "Fine-tune a pretrained ResNet/Vision Transformer backbone using Layer Freezing (2h)",
          "Implement a complete training loop with Gradient Clipping thresholds (2h)",
          "Write validation metrics tracking precision, recall, and F1 scores periodically (2h)",
          "Build a binary classification wrapper and calculate ROC-AUC boundary values (2h)",
          "Export PyTorch model checkpoints to disk and load them on dry-run CPUs (2h)",
          "Audit gradient updates for vanishing or exploding gradient behaviors (2h)",
          "Implement L2 regularization and dropout nodes inside custom nn.Module classes (2h)",
          "Build multi-GPU training execution mock setups using PyTorch DDP (2h)"
        ],
        resources: [
          { name: "Karpathy: Building Makemore from Scratch", link: "https://www.youtube.com/watch?v=PaCmhaTb86g" },
          { name: "PyTorch Optimization Algorithms Guide", link: "https://pytorch.org/docs/stable/optim.html" }
        ]
      }
    ]
  },
  {
    id: "phase2",
    title: "Phase 2: NLP & Large Language Models",
    shortTitle: "Transformers & LLMs",
    duration: 45,
    description: "Understand subword tokenizers, embedding spaces, the self-attention mechanism, Parameter-Efficient Fine-Tuning (PEFT), and quantization formats.",
    topics: [
      {
        id: "embedding_tokenizers",
        title: "Subword Tokenizers & Embedding Spaces",
        duration: 20,
        description: "Ingest text and prepare model-ready inputs. Code custom merges, padding sequences, and cosine similarity lookup queries.",
        tasks: [
          "Construct subword tokenizers using Byte-Pair Encoding (BPE) algorithms (2h)",
          "Calculate cosine similarities between localized embedding text clusters (2h)",
          "Deploy local embeddings using HuggingFace sentence-transformers models (2h)",
          "Assess dimensional degradation in embeddings using PCA visualization steps (2h)",
          "Configure specialized BPE token merges for financial/legal text corpuses (2h)",
          "Implement dynamic padding and attention masking on batch inputs (2h)",
          "Trace token length distributions and design truncating thresholds (2h)",
          "Build a semantic lookup query service utilizing raw NumPy dot products (2h)",
          "Deploy a lightweight embedding endpoint using FastAPI server wrappers (2h)",
          "Audit embeddings for bias and alignment using correlation metrics (2h)"
        ],
        resources: [
          { name: "HuggingFace NLP Course - Tokenizers", link: "https://huggingface.co/learn/nlp-course/chapter6/1" },
          { name: "Sentence Transformers Documentation", link: "https://www.sbert.net/" }
        ]
      },
      {
        id: "finetuning_quantization",
        title: "LLM Fine-Tuning & Quantization",
        duration: 25,
        description: "Fine-tune models locally or in cloud systems. Configure LoRA parameters, bitsandbytes quantization settings, and PEFT adapters.",
        tasks: [
          "Configure HuggingFace SFTTrainer wrappers for supervised fine-tuning loops (2h)",
          "Set up QLoRA training parameters targeting attention modules (2h)",
          "Implement 4-bit model quantization configs using bitsandbytes libraries (2h)",
          "Prepare custom instruction datasets in JSONL format with system tokens (2h)",
          "Optimize model training memory footprint using gradient checkpointing (2h)",
          "Compare fine-tuning loss outputs across rank configurations (r=8 vs r=64) (2h)",
          "Merge adapter weights back into standard Llama model base files (2h)",
          "Benchmark model inference throughput before and after quantization steps (2h)",
          "Audit fine-tuned models for catastrophic forgetting against base models (2h)",
          "Save PEFT model adapters directly to HuggingFace hub registry nodes (2h)",
          "Draft validation tests for safety prompt responses using toxic data inputs (2h)",
          "Execute model uploads to custom local model slots in Ollama (3h)"
        ],
        resources: [
          { name: "LoRA: Parameter-Efficient Fine-Tuning Paper", link: "https://arxiv.org/abs/2106.09685" },
          { name: "HuggingFace PEFT Library Quickstart", link: "https://huggingface.co/docs/peft/quicktour" }
        ]
      }
    ]
  },
  {
    id: "phase3",
    title: "Phase 3: Agentic Workflows & Advanced RAG",
    shortTitle: "Agents & Advanced RAG",
    duration: 50,
    description: "Design cognitive graph state architectures, tool function schemas, hybrid indexes, re-ranking pipelines, and automated evaluations.",
    topics: [
      {
        id: "advanced_rag_impl",
        title: "Advanced Retrieval-Augmented Generation",
        duration: 25,
        description: "Build robust retrieval indexes. Implement BM25 lexical combinations, cross-encoder re-rankers, and validation evaluations.",
        tasks: [
          "Implement a parent-document retriever with nested child chunks (2h)",
          "Integrate BM25 keyword search scores with dense vector lookups (2h)",
          "Configure cross-encoder re-ranking using BGE-Reranker backbones (2h)",
          "Build a self-correcting RAG loop using evaluation feedback steps (2h)",
          "Establish metadata payload filters on local database vector indices (2h)",
          "Design sliding window document parsers for legal contracts (2h)",
          "Implement prompt compression techniques to reduce token costs (2h)",
          "Build a query translation agent that reformulates raw searches (2h)",
          "Integrate a citation verification pipeline to check output citations (2h)",
          "Deploy hybrid retrieval pipelines on local Pinecone/Qdrant clusters (2h)",
          "Draft automated tests mapping response latency against document sizes (2h)",
          "Establish system logging for query chunk source details (3h)"
        ],
        resources: [
          { name: "Advanced RAG Techniques (LlamaIndex)", link: "https://docs.llamaindex.ai/en/stable/optimizing/production_rag.html" },
          { name: "Ragas Evaluation Framework Docs", link: "https://docs.ragas.io/en/stable/" }
        ]
      },
      {
        id: "multi_agent_systems",
        title: "Multi-Agent Graphs & Choreography",
        duration: 25,
        description: "Choreograph complex, cyclic execution loops. Bind tools to model structures, establish conversational histories, and verify safety controls.",
        tasks: [
          "Build cyclic graph execution flows using LangGraph state matrices (2h)",
          "Define schemas for tool function calling using Pydantic parameters (2h)",
          "Configure short-term conversational buffers with long-term memories (2h)",
          "Deploy CrewAI structures assigning specialized roles to agent pools (2h)",
          "Implement a Human-in-the-Loop review step for sensitive actions (2h)",
          "Build a custom LangChain tool that scrapes and cleans raw HTML text (2h)",
          "Code agent fallback prompts to handle tool failures gracefully (2h)",
          "Profile agent execution loops to debug token consumption logs (2h)",
          "Deploy agent configurations as scalable REST endpoints via LangServe (2h)",
          "Establish agent state checks and recover graphs from crash dumps (2h)",
          "Compare tool selection accuracy across LLM backends (GPT-4o vs Llama-3) (2h)",
          "Build a multi-turn negotiation sandbox for automated test scenarios (3h)"
        ],
        resources: [
          { name: "LangGraph Conception & Tutorials", link: "https://langchainai.github.io/langgraph/" },
          { name: "CrewAI Multi-Agent Systems Builder", link: "https://docs.crewai.com/" }
        ]
      }
    ]
  }
];
