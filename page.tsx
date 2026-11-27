'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Avatar from '@/components/Avatar';
import Tag from '@/components/Tag';
import { currentUser, punishments, donateItems } from '@/lib/mock-data';

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

const punishmentTone: Record<string, 'warning' | 'info' | 'accent' | 'danger'> = {
  warn: 'warning',
  mute: 'info',
  jail: 'accent',
  ban: 'danger',
};

const punishmentLabel: Record<string, string> = {
  warn: 'Варн',
  mute: 'Мут',
  jail: 'Деморган',
  ban: 'Бан',
};

export default function ProfilePage() {
  const [nick, setNick] = useState('');
  const [linked, setLinked] = useState<string | null>('Vovan_777');
  const [nickError, setNickError] = useState('');
  const [bought, setBought] = useState<number | null>(null);

  const bindNick = () => {
    const value = nick.trim();
    if (value.length < 3) {
      setNickError('Ник должен быть не короче 3 символов.');
      return;
    }
    if (!/^[A-Za-z0-9_]+$/.test(value)) {
      setNickError('Только латиница, цифры и знак подчёркивания.');
      return;
    }
    setNickError('');
    setLinked(value);
    setNick('');
  };

  return (
    <main className="bg-noise min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* Шапка профиля */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="glass flex flex-col items-center gap-4 rounded-xl p-6 shadow-panel sm:flex-row"
        >
          <Avatar name={currentUser.nick} size={72} online />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="font-display text-display-md">{currentUser.nick}</h1>
            <p className="mt-1 text-caption text-text-secondary">
              {currentUser.fraction} · {currentUser.rank}
            </p>
          </div>
          <div className="text-center">
            <p className="font-display text-display-md text-accent">{currentUser.money.toLocaleString('ru-RU')}</p>
            <p className="text-micro uppercase tracking-wider text-text-muted">вирт на счету</p>
          </div>
        </motion.div>

        {/* Статистика */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            { label: 'Уровень', value: currentUser.level },
            { label: 'Часов в игре', value: currentUser.hours },
            { label: 'Деньги', value: `${(currentUser.money / 1_000_000).toFixed(1)} млн` },
            { label: 'Варнов активно', value: punishments.filter((p) => p.active).length },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-line-subtle bg-bg-elev-1 p-4 text-center transition-colors hover:border-line-strong">
              <p className="font-display text-display-md text-text-primary">{s.value}</p>
              <p className="mt-1 text-micro uppercase tracking-wider text-text-muted">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Привязка ника */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-lg border border-line-subtle bg-bg-elev-1 p-5"
        >
          <h2 className="font-display text-display-sm">Игровой ник</h2>
          <p className="mt-1 text-caption text-text-secondary">
            Привяжи ник, чтобы форум, чат и статистика подтягивались из игры автоматически.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              value={nick}
              onChange={(e) => setNick(e.target.value)}
              placeholder={linked ? `Сейчас привязан: ${linked}` : 'Введи игровой ник, например Vovan_777'}
              className="flex-1 rounded-md border border-line bg-bg-inset px-3 py-2.5 text-body outline-none transition-colors placeholder:text-text-muted focus:border-accent"
            />
            <button
              onClick={bindNick}
              className="rounded-md bg-accent px-5 py-2.5 text-caption font-semibold text-text-inverse shadow-accent transition-colors hover:bg-accent-hover"
            >
              {linked ? 'Изменить' : 'Привязать'}
            </button>
          </div>
          {nickError && <p className="mt-2 text-caption text-status-danger">{nickError}</p>}
          <AnimatePresence>
            {!nickError && (
              <motion.p
                key={linked ?? 'none'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`mt-2 text-caption ${linked ? 'text-status-success' : 'text-text-muted'}`}
              >
                {linked ? `Ник «${linked}» привязан к аккаунту` : 'Ник пока не привязан'}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.section>

        {/* История наказаний */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 rounded-lg border border-line-subtle bg-bg-elev-1 p-5"
        >
          <h2 className="mb-4 font-display text-display-sm">История наказаний</h2>
          {punishments.length === 0 ? (
            <p className="text-caption text-text-muted">Чистая история — так держать.</p>
          ) : (
            <ul className="space-y-2">
              {punishments.map((p) => (
                <li
                  key={p.id}
                  className="flex flex-wrap items-center gap-2 rounded-md border border-line-subtle bg-bg-elev-2 px-3 py-2.5"
                >
                  <Tag label={punishmentLabel[p.type]} tone={punishmentTone[p.type]} />
                  <span className="min-w-0 flex-1 truncate text-body">{p.reason}</span>
                  <span className="text-micro text-text-muted">{p.admin} · {p.date}</span>
                  <Tag label={p.active ? 'активно' : 'истекло'} tone={p.active ? 'danger' : 'muted'} />
                </li>
              ))}
            </ul>
          )}
        </motion.section>

        {/* Донат-магазин */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4"
        >
          <h2 className="mb-4 font-display text-display-sm">Донат-магазин</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {donateItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col rounded-lg border border-line-subtle bg-bg-elev-1 p-4 transition-all hover:border-line-strong neon-ring-hover"
              >
                <h3 className="font-display text-body-lg">{item.title}</h3>
                <p className="mt-1.5 flex-1 text-caption text-text-secondary">{item.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-body-lg text-accent">
                    {item.price} {item.unit}
                  </span>
                  <button
                    onClick={() => {
                      setBought(item.id);
                      setTimeout(() => setBought(null), 2500);
                    }}
                    className="relative rounded-md border border-line-strong px-3 py-2 text-caption font-medium transition-all hover:border-accent hover:text-accent"
                  >
                    Купить
                    <AnimatePresence>
                      {bought === item.id && (
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-bg-elev-2 px-2.5 py-1 text-micro text-status-success neon-ring"
                        >
                          Заявка создана
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-micro text-text-muted">
            После оплаты товар выдаётся на сервер в течение 5 минут. Вопросы по донату — в канале «помощь-новичкам».
          </p>
        </motion.section>
      </div>
    </main>
  );
}
