export function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function cleanText(text?: string | null): string {
  return text?.trim() ?? "";
}

export async function safeEval(
  page: any,
  selector: string
): Promise<string | null> {
  try {
    return await page.$eval(
      selector,
      (el: HTMLElement) => el.textContent?.trim() || ""
    );
  } catch {
    return null;
  }
}
