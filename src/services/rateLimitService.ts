const DAILY_WORD_LIMIT = 80000;

interface UsageData {
  wordCount: number;
  date: string;
}

class RateLimitService {
  private usage: Map<string, UsageData> = new Map();

  canProcessWords(token: string, wordCount: number): boolean {
    const today = this.getTodayDate();
    const usageData = this.usage.get(token);

    if (!usageData || usageData.date !== today) {
      return wordCount <= DAILY_WORD_LIMIT;
    }

    return usageData.wordCount + wordCount <= DAILY_WORD_LIMIT;
  }

  addUsage(token: string, wordCount: number): void {
    const today = this.getTodayDate();
    const usageData = this.usage.get(token);

    if (!usageData || usageData.date !== today) {
      this.usage.set(token, {
        wordCount,
        date: today
      });
    } else {
      usageData.wordCount += wordCount;
    }
  }

  getRemainingWords(token: string): number {
    const today = this.getTodayDate();
    const usageData = this.usage.get(token);

    if (!usageData || usageData.date !== today) {
      return DAILY_WORD_LIMIT;
    }

    return Math.max(0, DAILY_WORD_LIMIT - usageData.wordCount);
  }

  getUsedWords(token: string): number {
    const today = this.getTodayDate();
    const usageData = this.usage.get(token);

    if (!usageData || usageData.date !== today) {
      return 0;
    }

    return usageData.wordCount;
  }

  private getTodayDate(): string {
    const now = new Date();
    return now.toISOString().split('T')[0];
  }

  resetUsage(token: string): void {
    this.usage.delete(token);
  }
}

export const rateLimitService = new RateLimitService();
export { DAILY_WORD_LIMIT };
