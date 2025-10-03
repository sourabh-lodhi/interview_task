// E2E Test: Full workflow test
const http = require('http');

async function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data: body }));
    });
    req.on('error', reject);
    if (data) {
      req.write(data);
    }
    req.end();
  });
}

async function runE2ETest() {
  console.log('🚀 Starting E2E Test...');
  
  try {
    // Test 1: API Health
    console.log('Testing API health...');
    const apiHealth = await makeRequest({ 
      hostname: 'localhost', 
      port: 3003, 
      path: '/health' 
    });
    console.log(`✅ API Health: ${apiHealth.status === 200 ? 'PASS' : 'FAIL'}`);
    
    // Test 2: Agent Health
    console.log('Testing Agent health...');
    const agentHealth = await makeRequest({ 
      hostname: '127.0.0.1', 
      port: 8000, 
      path: '/health' 
    });
    console.log(`✅ Agent Health: ${agentHealth.status === 200 ? 'PASS' : 'FAIL'}`);
    
    // Test 3: Agent Research
    console.log('Testing Agent research...');
    const researchRes = await makeRequest({ 
      hostname: '127.0.0.1', 
      port: 8000, 
      path: '/research',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, JSON.stringify({ question: 'Is HDFC Bank undervalued vs peers in last 2 quarters?' }));
    
    const researchData = JSON.parse(researchRes.data);
    const hasAnswer = researchData.answer && researchData.answer.includes('undervalued');
    const hasSources = researchData.sources && researchData.sources.length > 0;
    console.log(`✅ Agent Research: ${hasAnswer && hasSources ? 'PASS' : 'FAIL'}`);
    
    // Test 4: Frontend
    console.log('Testing Frontend...');
    const frontendRes = await makeRequest({ 
      hostname: 'localhost', 
      port: 3002, 
      path: '/' 
    });
    const hasUI = frontendRes.data.includes('Deep Finance Research Chatbot');
    console.log(`✅ Frontend: ${hasUI ? 'PASS' : 'FAIL'}`);
    
    console.log('\n🎉 E2E Test Complete!');
    console.log('\n📋 Demo Script:');
    console.log('1. Open http://localhost:3002 in your browser');
    console.log('2. Ask: "Is HDFC Bank undervalued vs peers in last 2 quarters?"');
    console.log('3. Watch live streaming response with thinking process');
    console.log('4. See cited sources below the answer');
    
  } catch (error) {
    console.error('❌ E2E Test Failed:', error.message);
  }
}

runE2ETest();
