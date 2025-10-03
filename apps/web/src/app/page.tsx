'use client';

import { useState } from 'react';
import { Box, TextField, Button, Paper, Typography, Card, CardContent, Chip, CircularProgress } from '@mui/material';

export default function HomePage() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [sources, setSources] = useState([]);
  const [thinking, setThinking] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setResponse('');
    setSources([]);
    setThinking('');

    try {
      // Use streaming endpoint
      const res = await fetch('http://127.0.0.1:8000/research/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: message }),
      });

      if (!res.body) {
        throw new Error('No response body');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              
              if (data.type === 'thinking') {
                setThinking(data.data);
              } else if (data.type === 'assistant_token') {
                setResponse(prev => prev + data.data);
              } else if (data.type === 'sources') {
                setSources(data.data);
              } else if (data.type === 'finish') {
                setThinking('');
                setLoading(false);
              }
            } catch (e) {
              // Ignore JSON parse errors
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setResponse('Error: Could not get response from agent service.');
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        🏦 Deep Finance Research Chatbot
      </Typography>
      
      <Typography variant="h6" color="text.secondary" align="center" sx={{ mb: 4 }}>
        Ask financial questions and get research-backed answers with citations
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Ask a financial question (e.g., 'Is HDFC Bank undervalued vs peers in last 2 quarters?')"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button 
            type="submit" 
            variant="contained" 
            size="large"
            disabled={loading || !message.trim()}
            sx={{ minWidth: 120 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Research'}
          </Button>
        </form>
      </Paper>

      {thinking && (
        <Paper elevation={1} sx={{ p: 2, mb: 2, bgcolor: 'grey.50' }}>
          <Typography variant="body2" color="text.secondary">
            <strong>🤔 Thinking:</strong> {thinking}
          </Typography>
        </Paper>
      )}

      {response && (
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>📊 Research Results</Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
            {response}
          </Typography>
        </Paper>
      )}

      {sources.length > 0 && (
        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>📚 Sources</Typography>
          {sources.map((source: any, index: number) => (
            <Card key={index} sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="subtitle1" component="a" href={source.url} target="_blank" sx={{ textDecoration: 'none', color: 'primary.main' }}>
                  {source.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {source.snippet}
                </Typography>
                <Chip label={source.url} size="small" sx={{ mt: 1 }} />
              </CardContent>
            </Card>
          ))}
        </Paper>
      )}

      <Paper elevation={1} sx={{ p: 2, mt: 4, bgcolor: 'grey.50' }}>
        <Typography variant="caption" color="text.secondary">
          <strong>Demo Instructions:</strong> Try asking "Is HDFC Bank undervalued vs peers in last 2 quarters?" to see the full research capabilities.
        </Typography>
      </Paper>
    </Box>
  );
}