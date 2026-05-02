import axios from 'axios';

const LEETCODE_API_BASE = 'https://alfa-leetcode-api.onrender.com';

export interface LeetCodeProblem {
  questionId: string;
  title: string;
  titleSlug: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  acRate: number;
  topicTags: Array<{ name: string; slug: string }>;
  isPaidOnly: boolean;
}

export interface BattleQuestion {
  questionId: string;
  title: string;
  titleSlug: string;
  difficulty: string;
  link: string;
}

export class LeetCodeService {
  /**
   * Fetch random problems for battle
   */
  static async getRandomProblems(
    count: number = 3,
    difficulty?: 'EASY' | 'MEDIUM' | 'HARD'
  ): Promise<BattleQuestion[]> {
    try {
      const params: any = { limit: count * 3 }; // Fetch more to filter out paid
      if (difficulty) {
        params.difficulty = difficulty;
      }

      const response = await axios.get(`${LEETCODE_API_BASE}/problems`, { params });
      
      if (!response.data?.problemsetQuestionList) {
        throw new Error('Invalid response from LeetCode API');
      }

      // Filter out paid problems and get random selection
      const freeProblems = response.data.problemsetQuestionList.filter(
        (p: LeetCodeProblem) => !p.isPaidOnly
      );

      const shuffled = freeProblems.sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, count);

      return selected.map((problem: LeetCodeProblem) => ({
        questionId: problem.questionId,
        title: problem.title,
        titleSlug: problem.titleSlug,
        difficulty: problem.difficulty,
        link: `https://leetcode.com/problems/${problem.titleSlug}/`
      }));
    } catch (error) {
      console.error('Error fetching LeetCode problems:', error);
      throw new Error('Failed to fetch LeetCode problems');
    }
  }

  /**
   * Get daily challenge problem
   */
  static async getDailyProblem(): Promise<BattleQuestion> {
    try {
      const response = await axios.get(`${LEETCODE_API_BASE}/daily`);
      
      if (!response.data) {
        throw new Error('Invalid response from LeetCode API');
      }

      const problem = response.data;
      return {
        questionId: problem.questionId,
        title: problem.question.title,
        titleSlug: problem.question.titleSlug,
        difficulty: problem.question.difficulty,
        link: problem.question.questionLink
      };
    } catch (error) {
      console.error('Error fetching daily problem:', error);
      throw new Error('Failed to fetch daily problem');
    }
  }

  /**
   * Get specific problem by titleSlug
   */
  static async getProblemBySlug(titleSlug: string): Promise<any> {
    try {
      const response = await axios.get(`${LEETCODE_API_BASE}/select`, {
        params: { titleSlug }
      });
      
      return response.data;
    } catch (error) {
      console.error('Error fetching problem details:', error);
      throw new Error('Failed to fetch problem details');
    }
  }

  /**
   * Get problems by tags for themed battles
   */
  static async getProblemsByTags(
    tags: string[],
    count: number = 3,
    difficulty?: 'EASY' | 'MEDIUM' | 'HARD'
  ): Promise<BattleQuestion[]> {
    try {
      const params: any = {
        tags: tags.join('+'),
        limit: count * 2
      };
      
      if (difficulty) {
        params.difficulty = difficulty;
      }

      const response = await axios.get(`${LEETCODE_API_BASE}/problems`, { params });
      
      if (!response.data?.problemsetQuestionList) {
        throw new Error('Invalid response from LeetCode API');
      }

      const freeProblems = response.data.problemsetQuestionList.filter(
        (p: LeetCodeProblem) => !p.isPaidOnly
      );

      const selected = freeProblems.slice(0, count);

      return selected.map((problem: LeetCodeProblem) => ({
        questionId: problem.questionId,
        title: problem.title,
        titleSlug: problem.titleSlug,
        difficulty: problem.difficulty,
        link: `https://leetcode.com/problems/${problem.titleSlug}/`
      }));
    } catch (error) {
      console.error('Error fetching problems by tags:', error);
      throw new Error('Failed to fetch problems by tags');
    }
  }
}

export default LeetCodeService;
