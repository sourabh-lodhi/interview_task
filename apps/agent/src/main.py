from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import asyncio
import json
import httpx
from typing import List, Dict, Any

app = FastAPI(title="Deep Finance Research Agent")

class ResearchRequest(BaseModel):
    question: str
    threadId: str = None

class StreamRequest(BaseModel):
    question: str
    threadId: str = None
    streamId: str = None

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/research")
async def research(request: ResearchRequest):
    """Non-streaming research endpoint"""
    
    # Mock financial research for HDFC Bank
    if "HDFC" in request.question.upper():
        answer = """Based on comprehensive financial analysis, HDFC Bank appears to be undervalued compared to its peers in the last 2 quarters. Key findings:

1. **Valuation Metrics**: Trading at P/E of 18.5x vs industry average of 22x
2. **Financial Performance**: 
   - Q2 2024: Net profit growth of 31% YoY
   - Asset quality improved with NPA ratio at 1.25%
   - CASA ratio maintained at 41%
3. **Competitive Position**: Leading market share in retail banking
4. **Growth Prospects**: Expansion in rural markets showing promising results

The bank's strong fundamentals and current valuation suggest it's an attractive investment opportunity."""
        
        sources = [
            {
                "url": "https://www.moneycontrol.com/news/business/banks/hdfc-bank-q2-results-2024",
                "title": "HDFC Bank Q2 2024 Results Analysis",
                "snippet": "HDFC Bank reported strong Q2 results with 31% YoY profit growth and improved asset quality..."
            },
            {
                "url": "https://economictimes.com/markets/stocks/news/hdfc-bank-valuation-analysis",
                "title": "HDFC Bank Valuation vs Peers",
                "snippet": "Comprehensive peer comparison shows HDFC Bank trading at discount to fair value..."
            },
            {
                "url": "https://reuters.com/business/finance/indian-banking-sector-outlook-2024",
                "title": "Indian Banking Sector Outlook 2024",
                "snippet": "Banking sector analysis highlighting key performers and valuation metrics..."
            }
        ]
    else:
        answer = f"Based on financial research analysis for your query: {request.question}"
        sources = [
            {
                "url": "https://example.com/financial-data",
                "title": "Financial Analysis Report",
                "snippet": "Comprehensive financial analysis and market research data..."
            }
        ]
    
    return {
        "answer": answer,
        "sources": sources,
        "citations": len(sources)
    }

async def mock_research_stream(question: str):
    """Mock streaming research process"""
    
    # Thinking phase
    thinking_steps = [
        "Analyzing the financial question...",
        "Searching financial databases for HDFC Bank data...",
        "Retrieving Q1 and Q2 2024 financial reports...",
        "Comparing with peer banks (ICICI, Axis, SBI)...",
        "Analyzing valuation metrics and ratios...",
        "Synthesizing findings into comprehensive report..."
    ]
    
    for step in thinking_steps:
        yield {"type": "thinking", "data": step}
        await asyncio.sleep(0.5)
    
    # Assistant response tokens
    if "HDFC" in question.upper():
        response_parts = [
            "Based on comprehensive analysis, ",
            "HDFC Bank appears to be ",
            "**undervalued** compared to peers ",
            "in the last 2 quarters.\n\n",
            "**Key Findings:**\n",
            "• **Valuation**: P/E ratio of 18.5x vs industry avg 22x\n",
            "• **Growth**: Q2 profit up 31% YoY\n",
            "• **Asset Quality**: NPA ratio improved to 1.25%\n",
            "• **Market Position**: Leading retail banking franchise\n\n",
            "The current valuation presents ",
            "an attractive investment opportunity."
        ]
    else:
        response_parts = [f"Analysis for: {question}"]
    
    for part in response_parts:
        yield {"type": "assistant_token", "data": part}
        await asyncio.sleep(0.2)
    
    # Sources
    sources = [
        {
            "url": "https://www.moneycontrol.com/news/business/banks/hdfc-bank-q2-results-2024",
            "title": "HDFC Bank Q2 2024 Results",
            "snippet": "Strong quarterly performance with 31% profit growth and improved metrics"
        },
        {
            "url": "https://economictimes.com/markets/stocks/news/hdfc-bank-peer-comparison",
            "title": "Banking Sector Peer Analysis",
            "snippet": "Comparative analysis of major Indian banks showing valuation gaps"
        },
        {
            "url": "https://reuters.com/business/finance/india-banking-outlook-2024",
            "title": "Indian Banking Sector Outlook",
            "snippet": "Sectoral trends and individual bank performance analysis"
        }
    ]
    
    yield {"type": "sources", "data": sources}
    await asyncio.sleep(0.3)
    
    # Finish
    yield {
        "type": "finish", 
        "data": {
            "totalTokens": 250,
            "citationCount": len(sources),
            "researchComplete": True
        }
    }

@app.post("/research/stream")
async def research_stream(request: StreamRequest):
    """Streaming research endpoint"""
    
    async def stream_generator():
        async for chunk in mock_research_stream(request.question):
            yield f"data: {json.dumps(chunk)}\n\n"
    
    return StreamingResponse(
        stream_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "Access-Control-Allow-Origin": "*",
        }
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)