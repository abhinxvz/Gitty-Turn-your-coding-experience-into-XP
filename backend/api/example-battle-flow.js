const axios = require('axios');

const LEETCODE_API_BASE = 'https://alfa-leetcode-api.onrender.com';

// Simulate the battle creation flow
async function simulateBattleCreation() {
  console.log('🎮 SIMULATING BATTLE CREATION\n');
  console.log('═'.repeat(60));
  
  try {
    // Step 1: User creates a battle
    console.log('\n📝 Step 1: User creates a battle');
    console.log('   Request: POST /api/battles');
    console.log('   Body: { difficulty: "MEDIUM", questionCount: 3 }\n');

    // Fetch questions like the BattleModel.create() does
    const response = await axios.get(`${LEETCODE_API_BASE}/problems`, {
      params: { limit: 10, difficulty: 'MEDIUM' }
    });

    const freeProblems = response.data.problemsetQuestionList.filter(
      p => !p.isPaidOnly
    );

    // Randomly select 3 problems
    const shuffled = freeProblems.sort(() => 0.5 - Math.random());
    const selectedProblems = shuffled.slice(0, 3);

    const battleQuestions = selectedProblems.map(p => ({
      questionId: p.questionId,
      title: p.title,
      titleSlug: p.titleSlug,
      difficulty: p.difficulty,
      link: `https://leetcode.com/problems/${p.titleSlug}/`
    }));

    console.log('✅ Battle created with questions:\n');
    battleQuestions.forEach((q, i) => {
      console.log(`   ${i + 1}. ${q.title}`);
      console.log(`      Difficulty: ${q.difficulty}`);
      console.log(`      Link: ${q.link}`);
      console.log('');
    });

    // Step 2: Show battle response
    console.log('═'.repeat(60));
    console.log('\n📤 API Response:');
    const battleResponse = {
      id: 'battle_clx123abc',
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 3600000).toISOString(),
      status: 'PENDING',
      questions: battleQuestions,
      participants: [
        { userId: 'user_1', username: 'coder_alice' }
      ],
      scores: [
        { userId: 'user_1', score: 0 }
      ]
    };

    console.log(JSON.stringify(battleResponse, null, 2));

    // Step 3: Show how users would solve
    console.log('\n═'.repeat(60));
    console.log('\n🎯 Step 2: Users solve problems on LeetCode');
    console.log('\n   Players navigate to each problem link:');
    battleQuestions.forEach((q, i) => {
      console.log(`   ${i + 1}. ${q.link}`);
    });

    console.log('\n   As they solve problems, they update scores via:');
    console.log('   PUT /api/battles/battle_clx123abc/score');
    console.log('   Body: { score: 100 }');

    // Step 4: Battle completion
    console.log('\n═'.repeat(60));
    console.log('\n🏆 Step 3: Battle completes');
    console.log('   POST /api/battles/battle_clx123abc/complete');
    console.log('   Body: { winnerId: "user_1" }');

    console.log('\n✅ Battle flow complete!');
    console.log('\n💡 TIP: Check BATTLE_API.md for full API documentation');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

simulateBattleCreation();
