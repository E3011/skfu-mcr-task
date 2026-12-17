interface IpifyResponse {
  ip: string;
}

export async function getIpApi(): Promise<string> {
  const response = await fetch('https://api.ipify.org?format=json');

  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  const data: IpifyResponse = await response.json();

  if (!data.ip) {
    throw new Error('Не удалось получить IP-адрес из ответа сервера');
  }

  return data.ip;
}