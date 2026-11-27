import { NextResponse } from 'next/server';

// Заглушка под плагин игрового сервера: пока онлайн считается локально.
// Когда появится интеграция (docs/crmp-plugin.md), этот роут будет читать
// актуальные данные из Redis, куда пишет плагин.
export const dynamic = 'force-dynamic';

export async function GET() {
  const now = new Date();
  const hour = now.getHours();

  // Простая модель онлайна: вечер — пик, ночь — минимум
  let base: number;
  if (hour >= 18 && hour < 24) base = 170;
  else if (hour >= 12 && hour < 18) base = 120;
  else base = 55;

  const online = base + Math.floor(Math.random() * 40);

  return NextResponse.json({
    online,
    slots: 500,
    uptime: '14ч 22м',
    restart: '05:00 МСК',
    updatedAt: now.toISOString(),
  });
}
