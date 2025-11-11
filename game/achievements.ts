import type { Achievement } from './types';

export const ACHIEVEMENTS: { [key: string]: Achievement } = {
  ENERGY_MASTER: {
    id: 'ENERGY_MASTER',
    title: 'Мастер энергосбережения',
    description: 'Решить проблему с энергией самым эффективным способом.',
  },
  DELIVERY_DIPLOMAT: {
    id: 'DELIVERY_DIPLOMAT',
    title: 'Дипломатичная доставка',
    description: 'Безопасно принять посылку, не впуская курьера в квартиру.',
  },
  PANIC_BUTTON: {
    id: 'PANIC_BUTTON',
    title: 'Паникёр',
    description: 'Отключить электричество во всей квартире, чтобы решить проблему.',
  },
  EFFICIENT_SHOPPER: {
    id: 'EFFICIENT_SHOPPER',
    title: 'Эффективный покупатель',
    description: 'Заказать продукты самым быстрым и оптимальным способом.',
  },
  CLIMATE_CONSCIOUS: {
    id: 'CLIMATE_CONSCIOUS',
    title: 'Климат-гений',
    description: 'Решить проблему с климатом, не потратив лишней энергии.',
  },
  PROBLEM_SOLVER: {
    id: 'PROBLEM_SOLVER',
    title: 'Решатель проблем',
    description: 'Успешно завершить все доступные сценарии.',
  },
};