import { Controller, Post, Body, Sse } from '@nestjs/common';
import { Observable } from 'rxjs';

@Controller('chat')
export class ChatController {
  @Post('stream')
  @Sse()
  streamChat(@Body() body: { message: string }): Observable<any> {
    return new Observable(observer => {
      (async () => {
        try {
          // Mock streaming response
          const responses = [
            { type: 'thinking', data: 'Analyzing the question about HDFC Bank...' },
            { type: 'thinking', data: 'Searching for recent financial data...' },
            { type: 'assistant_token', data: 'Based on my research, ' },
            { type: 'assistant_token', data: 'HDFC Bank appears to be ' },
            { type: 'assistant_token', data: 'undervalued compared to peers in the last 2 quarters. ' },
            { type: 'assistant_token', data: 'The bank has shown strong fundamentals with ' },
            { type: 'assistant_token', data: 'improved asset quality and consistent growth.' },
            { type: 'sources', data: [
              { url: 'https://example.com/hdfc-q2-2024', title: 'HDFC Bank Q2 2024 Results', snippet: 'Strong performance with 15% growth in deposits...' },
              { url: 'https://example.com/banking-sector-analysis', title: 'Banking Sector Analysis Q2 2024', snippet: 'HDFC Bank maintains competitive advantage...' }
            ]},
            { type: 'finish', data: { totalTokens: 150 } },
          ];

          for (const chunk of responses) {
            observer.next({ data: JSON.stringify(chunk) });
            await new Promise(resolve => setTimeout(resolve, 300));
          }
          observer.complete();
        } catch (error) {
          observer.error(error);
        }
      })();
    });
  }

  @Post('ask')
  async askQuestion(@Body() body: { message: string }) {
    // Simple non-streaming endpoint
    return {
      answer: `Mock answer for: ${body.message}. HDFC Bank shows strong fundamentals and appears undervalued relative to peers.`,
      sources: [
        { url: 'https://example.com/hdfc-analysis', title: 'HDFC Bank Analysis', snippet: 'Comprehensive financial analysis...' }
      ]
    };
  }
}
