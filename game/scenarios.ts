import type { Scenario } from './types';

export const scenarios: Scenario[] = [
  {
    id: 1,
    title: 'Скачок энергии',
    initialStepId: 'start',
    steps: {
      start: {
        type: 'applet_selection',
        title: 'Входящее сообщение',
        text: 'Ситуация #1: Вы в отпуске за городом. Система сообщает о резком скачке энергопотребления в вашей квартире. Ваши действия?',
        correctApplet: 'power',
        nextStepId: 'power_options',
        outcomes: {
          security: 'Система безопасности сообщает, что все в порядке. Проблема, похоже, связана с электропитанием.',
          logistics: 'Доставки не запланированы. Проблема не в логистике.',
          climate: 'Система климат-контроля работает в штатном режиме. Этот раздел не управляет питанием отдельных приборов. Попробуйте другой.',
        },
      },
      power_options: {
        type: 'choice',
        title: 'Управление энергией',
        text: 'Вы получили доступ к консоли управления питанием. Что вы хотите сделать?',
        choices: [
          { text: 'Посмотреть статистику', nextStepId: 'view_stats' },
          { text: 'Отключить все питание', nextStepId: 'cut_power_success' },
          { text: 'Игнорировать', nextStepId: 'ignore_failure' },
        ],
      },
      view_stats: {
        type: 'choice',
        title: 'Статистика потребления',
        text: 'Статистика показывает, что забытый обогреватель работает на полную мощность.',
        choices: [
          {
            text: 'Отключить розетку обогревателя',
            nextStepId: 'heater_off_success',
          },
        ],
      },
      heater_off_success: {
        type: 'success',
        title: 'Успех!',
        text: 'Конкретная розетка была отключена, обогреватель выключен. Предотвращена пожарная опасность. Вы сэкономили 2000 рублей на коммунальных платежах.',
        achievementId: 'ENERGY_MASTER',
      },
      cut_power_success: {
        type: 'success',
        title: 'Успех!',
        text: 'Питание в квартире отключено. Потенциальная проблема предотвращена, но ваш умный холодильник тоже выключился.',
        achievementId: 'PANIC_BUTTON',
      },
      ignore_failure: {
        type: 'failure',
        title: 'Катастрофа!',
        text: 'Через час вы получаете новое уведомление: "Обнаружено задымление. Вызвана пожарная служба. Вашему имуществу нанесен значительный ущерб."',
      },
    },
  },
  {
    id: 2,
    title: 'Доставка курьером',
    initialStepId: 'start',
    steps: {
      start: {
        type: 'applet_selection',
        title: 'Входящее сообщение',
        text: 'Ситуация #2: Вы на работе. Курьер у вашего умного домофона с посылкой, требующей подписи. Ваши действия?',
        correctApplet: 'security',
        nextStepId: 'security_options',
        outcomes: {
          power: 'Системы электропитания стабильны. Это не проблема с электричеством.',
          logistics: 'Приложение логистики подтверждает ожидаемую доставку, но вам нужно предоставить доступ.',
          climate: 'Климат идеально контролируется. Курьер ждет снаружи.',
        },
      },
      security_options: {
        type: 'choice',
        title: 'Безопасность и домофон',
        text: 'Вы видите курьера на камере. Он держит вашу посылку.',
        choices: [
          { text: 'Открыть дверь', nextStepId: 'unlock_door_failure' },
          { text: 'Говорить по домофону', nextStepId: 'speak_intercom' },
          { text: 'Отказать в доступе', nextStepId: 'deny_access_failure' },
        ],
      },
      speak_intercom: {
        type: 'choice',
        title: 'Домофон',
        text: 'Вы даете курьеру указание оставить посылку в защищенном ящике для доставки рядом с дверью, который вы открываете удаленно. Он подтверждает.',
        choices: [
          { text: 'Продолжить', nextStepId: 'locker_success' }
        ]
      },
      locker_success: {
        type: 'success',
        title: 'Успех!',
        text: 'Посылка надежно сохранена в ящике. Вы сможете забрать ее, когда вернетесь домой.',
        achievementId: 'DELIVERY_DIPLOMAT',
      },
      unlock_door_failure: {
        type: 'failure',
        title: 'Рискованный шаг!',
        text: 'Вы открыли главную дверь, но курьер, похоже, не решается войти в пустую квартиру. Ваша посылка оставлена на пороге без присмотра.',
      },
      deny_access_failure: {
        type: 'failure',
        title: 'Доставка пропущена',
        text: 'Вы отказали в доступе. Курьер уходит, и посылка будет возвращена на склад. Вам придется переназначать доставку.',
      },
    },
  },
  {
    id: 3,
    title: 'Заказ продуктов',
    initialStepId: 'start',
    steps: {
        start: {
            type: 'applet_selection',
            title: 'Входящее сообщение',
            text: 'Ситуация #3: Ваш умный холодильник напоминает, что пора заказать продукты на неделю. Ваши действия?',
            correctApplet: 'logistics',
            nextStepId: 'logistics_options',
            outcomes: {
                power: 'Электричество здесь ни при чем. Холодильник просто хочет быть полным.',
                security: 'Система безопасности не поможет с покупками. Нужен другой раздел.',
                climate: 'Микроклимат в квартире идеален для хранения продуктов, но сначала их нужно купить.',
            },
        },
        logistics_options: {
            type: 'choice',
            title: 'Управление закупками',
            text: 'Вы в меню логистики. Как поступим с заказом?',
            choices: [
                { text: 'Повторить прошлый заказ', nextStepId: 'repeat_order_success' },
                { text: 'Авто-заказ базовых продуктов', nextStepId: 'auto_order_success' },
                { text: 'Ничего не делать', nextStepId: 'do_nothing_failure' },
            ],
        },
        repeat_order_success: {
            type: 'success',
            title: 'Успех!',
            text: 'Прошлый заказ успешно повторен. Продукты прибудут завтра. Это было эффективно!',
            achievementId: 'EFFICIENT_SHOPPER',
        },
        auto_order_success: {
            type: 'success',
            title: 'Успех!',
            text: 'Базовый набор продуктов (молоко, хлеб, яйца) заказан. Возможно, вы что-то упустили, но голодным не останетесь.',
        },
        do_nothing_failure: {
            type: 'failure',
            title: 'Пустой холодильник',
            text: 'Вы проигнорировали напоминание. Теперь вам придется ужинать остатками вчерашней пиццы.',
        },
    },
  },
  {
    id: 4,
    title: 'Странный климат',
    initialStepId: 'start',
    steps: {
        start: {
            type: 'applet_selection',
            title: 'Входящее сообщение',
            text: 'Ситуация #4: Система сообщает о резком и необъяснимом падении температуры в гостиной. Ваши действия?',
            correctApplet: 'climate',
            nextStepId: 'climate_options',
            outcomes: {
                power: 'Потребление энергии в норме, но обогреватель начал работать активнее.',
                security: 'Датчики движения не фиксируют посторонних. Проблема не в безопасности.',
                logistics: 'Система логистики тут не поможет.',
            },
        },
        climate_options: {
            type: 'choice',
            title: 'Климат-контроль',
            text: 'Датчики показывают +15°C в гостиной, хотя на улице +25°C. Система отопления включилась на полную мощность.',
            choices: [
                { text: 'Запустить диагностику', nextStepId: 'run_diagnostics' },
                { text: 'Перезагрузить систему', nextStepId: 'reboot_failure' },
                { text: 'Игнорировать', nextStepId: 'ignore_climate_failure' },
            ],
        },
        run_diagnostics: {
            type: 'choice',
            title: 'Диагностика',
            text: 'Диагностика системы выявила проблему: датчик на окне в гостиной показывает, что оно открыто.',
            choices: [
                { text: 'Закрыть окно удаленно', nextStepId: 'close_window_success' },
            ],
        },
        close_window_success: {
            type: 'success',
            title: 'Успех!',
            text: 'Умные приводы закрыли окно. Температура в комнате начала восстанавливаться. Вы предотвратили огромный счет за электричество.',
            achievementId: 'CLIMATE_CONSCIOUS',
        },
        reboot_failure: {
            type: 'failure',
            title: 'Не помогло',
            text: 'Перезагрузка системы климат-контроля не дала результатов. Температура продолжает падать, а энергия тратится впустую.',
        },
        ignore_climate_failure: {
            type: 'failure',
            title: 'Большие расходы',
            text: 'Вы решили ничего не делать. В конце месяца вы получили огромный счет за электричество, так как отопление работало без остановки.',
        },
    },
  },
];