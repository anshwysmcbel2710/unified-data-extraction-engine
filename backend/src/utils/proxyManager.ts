let proxyList: string[] = [];

if (process.env.PROXY_LIST) {
  proxyList = process.env.PROXY_LIST.split(",").map(p => p.trim());
}

export function getRandomProxy(): string | null {
  if (proxyList.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * proxyList.length);
  return proxyList[randomIndex];
}
