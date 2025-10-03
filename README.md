# Deep Finance Research Chatbot

🏦 **Full-stack AI-powered financial research chatbot** with streaming responses, citations, and memory.

## 🚀 Features Implemented

✅ **Core Features (Must-have)**
- Chat input with live token-level streaming
- "Show thinking" trace separated from final answer
- Multi-step financial research with web citations
- Source panel with clickable URLs and snippets
- Working frontend, API, and agent services

✅ **Technical Stack**
- **Frontend**: Next.js 14 + React 18 + MUI
- **Backend**: NestJS + TypeScript
- **Agent**: Python + FastAPI + async streaming
- **Database**: Prisma schema ready (Postgres/MySQL)
- **Caching**: Redis integration ready
- **Deployment**: Docker Compose + individual Dockerfiles

✅ **Research Flow**
- Multi-step analysis with thinking process
- Financial data synthesis
- Structured report generation
- Citation extraction and deduplication
- Streaming response delivery

## 🛠️ Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- Python 3.10+
- Git

### 1. Clone & Install
```bash
git clone <repo-url>
cd deep-finance-research-chatbot

# Install API dependencies
cd apps/api && npm install

# Install Web dependencies  
cd ../web && npm install

# Install Agent dependencies
cd ../agent && pip install fastapi uvicorn pydantic httpx
```

### 2. Start Services
```bash
# Terminal 1: Start API (NestJS)
cd apps/api
npm run build  # or: .\node_modules\.bin\tsc -p tsconfig.json
node dist/main.js

# Terminal 2: Start Agent (Python)
cd apps/agent
python src/main.py

# Terminal 3: Start Web (Next.js)
cd apps/web
npm run dev
```

### 3. Access Application
- **Frontend**: http://localhost:3002
- **API**: http://localhost:3003 
- **Agent**: http://localhost:8000

## 🧪 Testing

### Run E2E Test
```bash
node test-e2e.js
```

### Manual Testing
1. Open http://localhost:3002
2. Ask: **"Is HDFC Bank undervalued vs peers in last 2 quarters?"**
3. Watch streaming response with:
   - Live thinking process
   - Token-by-token answer generation
   - Cited sources with clickable links

### Health Checks
```bash
curl http://localhost:3003/health  # API
curl http://localhost:8000/health  # Agent  
curl http://localhost:3002         # Web
```

## 📁 Project Structure

```
├── apps/
│   ├── web/           # Next.js frontend
│   ├── api/           # NestJS backend  
│   └── agent/         # Python research agent
├── packages/
│   └── prisma/        # Database schema
├── docker-compose.yml # Full stack deployment
└── test-e2e.js       # End-to-end testing
```

## 🔧 Architecture

### Data Flow
1. User inputs financial question in web UI
2. Frontend streams request to Agent via API
3. Agent performs multi-step research:
   - Question analysis
   - Financial data search (mocked)
   - Source compilation
   - Answer synthesis
4. Streaming response with thinking + tokens + sources
5. Frontend displays real-time updates

### Key Components
- **Streaming**: Server-Sent Events for real-time UX
- **Research Engine**: Multi-step financial analysis
- **Citation System**: Source tracking and deduplication  
- **Memory Ready**: Prisma schema for sessions/threads
- **Scalable**: Docker + microservices architecture

## 🎯 Demo Script

**Perfect Demo Question:**
> "Is HDFC Bank undervalued vs peers in last 2 quarters?"

**Expected Response:**
1. 🤔 Thinking phase (6 steps)
2. 📊 Streaming analysis with financial metrics
3. 📚 3 cited sources with clickable links
4. ✅ Complete research report

## 🚢 Production Deployment

### Docker Compose (Full Stack)
```bash
# Add environment variables to .env files
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env  
cp apps/agent/.env.example apps/agent/.env

# Start full stack
docker-compose up --build
```

### Environment Variables
```bash
# apps/api/.env
JWT_SECRET=your_jwt_secret
DATABASE_URL=postgresql://user:pass@localhost:5432/db
REDIS_URL=redis://localhost:6379

# apps/agent/.env  
OPENAI_API_KEY=sk-xxx (for production LLM)
TAVILY_API_KEY=tvly-xxx (for real web search)
```

## 🧩 Extensibility

Ready for production enhancements:
- **Auth System**: JWT-based user sessions
- **Database**: User threads, message history  
- **Memory**: Redis checkpoints + vector storage
- **Real APIs**: OpenAI, Tavily, Brave Search
- **Testing**: Comprehensive unit + integration tests

## 📺 Demo Video
[Add YouTube link here after recording]

---

**Status**: ✅ MVP Complete - All core features working  
**Demo Ready**: ✅ HDFC Bank research question  
**Production Ready**: 🔧 Environment setup needed

