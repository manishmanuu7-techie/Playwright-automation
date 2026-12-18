
export class Helpers {

  // Generate unique email
  static generateUniqueEmail(workerIndex: number): string {
    return `monali_${workerIndex}_${Date.now()}@gmail.com`;
  }

  // Generate unique username
  static generateUniqueName(workerIndex: number): string {
    return `Automation_User_${workerIndex}_${Date.now()}`;
  }

  // Wait utility
  static async wait(milliseconds: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, milliseconds));
  }
}
