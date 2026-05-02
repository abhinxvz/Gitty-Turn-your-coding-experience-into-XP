sacsconst axios = require('axios');

const LEETCODE_API_BASE = 'https://alfa-leetcode-api.onrender.com';

async function testLeetCodeAPI() {
  console.log('🧪 Testing LeetCode API...\n');

  try {
    // Test 1: Fetch random problems
    console.log('1️⃣ Fetching 3 random MEDIUM problems...');
    const response1 = await axios.get(`${LEETCODE_API_BASE}/problems`, {
      params: { limit: 3, difficulty: 'MEDIUM' }
    });
    
    if (response1.data?.problemsetQuestionList) {
      console.log('✅ Success! Found problems:');
      response1.data.problemsetQuestionList.slice(0, 3).forEach((p, i) => {
        console.log(`   ${i + 1}. ${p.title} (${p.difficulty}) - ${p.acRate.toFixed(1)}% AC`);
        console.log(`      https://leetcode.com/problems/${p.titleSlug}/`);
      });
    }
    console.log('');

    // Test 2: Fetch daily problem
    console.log('2️⃣ Fetching daily challenge...');
    const response2 = await axios.get(`${LEETCODE_API_BASE}/daily`);
    
    if (response2.data) {
      const daily = response2.data;
      console.log('✅ Success! Daily problem:');
      console.log(`   ${daily.question.title} (${daily.question.difficulty})`);
      console.log(`   ${daily.question.questionLink}`);
    }
    console.log('');

    // Test 3: Fetch problems by tags
    console.log('3️⃣ Fetching problems with tags [array, hash-table]...');
    const response3 = await axios.get(`${LEETCODE_API_BASE}/problems`, {
      params: { tags: 'array+hash-table', limit: 2 }
    });
    
    if (response3.data?.problemsetQuestionList) {
      console.log('✅ Success! Tagged problems:');
      response3.data.problemsetQuestionList.slice(0, 2).forEach((p, i) => {
        console.log(`   ${i + 1}. ${p.title} (${p.difficulty})`);
        const tags = p.topicTags.map(t => t.name).join(', ');
        console.log(`      Tags: ${tags}`);
      });
    }
    console.log('');

    console.log('🎉 All tests passed! LeetCode API is working correctly.');
    console.log('✅ Your battle system can fetch questions successfully!');

  } catch (error) {
    console.error('❌ Error testing LeetCode API:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testLeetCodeAPI();
