const http = require('http');

const data = JSON.stringify({
  question: "Is HDFC Bank undervalued vs peers in last 2 quarters?"
});

const options = {
  hostname: '127.0.0.1',
  port: 8000,
  path: '/research',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

console.log('Testing HDFC Bank research question...\n');

const req = http.request(options, (res) => {
  let responseData = '';

  res.on('data', chunk => {
    responseData += chunk;
  });

  res.on('end', () => {
    try {
      const result = JSON.parse(responseData);
      console.log('✅ Research Response:');
      console.log('\n📊 Answer:');
      console.log(result.answer.substring(0, 200) + '...\n');
      
      console.log('📚 Sources:');
      result.sources.forEach((source, i) => {
        console.log(`${i + 1}. ${source.title}`);
        console.log(`   URL: ${source.url}`);
        console.log(`   Snippet: ${source.snippet.substring(0, 80)}...\n`);
      });
      
      console.log(`🎯 Demo Success! Found ${result.sources.length} sources with comprehensive analysis.`);
    } catch (error) {
      console.error('❌ JSON Parse Error:', error.message);
      console.log('Raw response:', responseData);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Request Error:', error.message);
});

req.write(data);
req.end();
