import type { SampleResumeTemplate } from './types.ts';

const template: SampleResumeTemplate = {
  slug: 'embedded-engineer',
  category: 'embedded',
  templateId: 't8-ats',
  accent: '#475569',
  name: { zh: '嵌入式软件工程师简历模板', en: 'Embedded Software Engineer Resume Template' },
  role: { zh: '嵌入式软件工程师', en: 'Embedded Software Engineer' },
  summary: {
    zh: '面向嵌入式软件、固件与物联网设备岗位。突出 C/C++、RTOS、通信协议、低功耗与量产经验，示例以项目数量和多协议落地体现工程厚度。',
    en: 'For embedded software, firmware, and IoT device roles. Highlights C/C++, RTOS, communication protocols, low power, and mass-production experience, with a project-heavy structure.',
  },
  highlights: {
    zh: [
      '量产经验：主导 3 款设备固件从样机到量产，累计出货 120 万台，现场故障率低于 0.3%',
      '协议与低功耗：CAN/SPI/I2C/UART 多协议落地，休眠电流从 18mA 降到 3.2mA',
      '关键词完整：C/C++、FreeRTOS、STM32、ARM Cortex-M、CAN、低功耗与固件升级',
    ],
    en: [
      'Production depth: led firmware for three devices from prototype to mass production, 1.2M units shipped with under 0.3% field failure',
      'Protocols & power: shipped CAN/SPI/I2C/UART integrations and cut sleep current from 18mA to 3.2mA',
      'ATS coverage: C/C++, FreeRTOS, STM32, ARM Cortex-M, CAN, low power, and firmware update',
    ],
  },
  atsKeywords: [
    'C/C++',
    'FreeRTOS',
    'STM32',
    'ARM Cortex-M',
    'CAN',
    'UART',
    'SPI',
    'I2C',
    '低功耗设计',
    '硬件调试',
    '固件升级 (OTA)',
    '量产导入',
  ],
  seoTitle: {
    zh: '嵌入式软件工程师简历模板与范文（C/C++/RTOS）- MuiCV',
    en: 'Embedded Software Engineer Resume Template & Example - MuiCV',
  },
  seoDescription: {
    zh: '免费使用嵌入式软件工程师简历模板。包含 C/C++、FreeRTOS、STM32、CAN、低功耗与量产量化案例，中英双语预览、一键导出 A4 PDF。',
    en: 'Free embedded software engineer resume template with C/C++, FreeRTOS, STM32, CAN, low-power, and production metrics. Bilingual preview and PDF export.',
  },
  data: {
    schemaVersion: 1,
    name: { zh: '郑昊', en: 'Hao Zheng' },
    title: { zh: '嵌入式软件工程师', en: 'Embedded Software Engineer' },
    tagline: {
      zh: '3 款设备从样机到量产，休眠电流降到 3.2mA',
      en: 'Three devices from prototype to production, sleep current down to 3.2mA',
    },
    contact: {
      location: { zh: '苏州 · 工业园区', en: 'Suzhou, China' },
      email: 'hao.zheng@example.com',
      phone: '+86 138-0000-1109',
      github: 'github.com/hao-embedded',
    },
    summary: {
      zh: '7 年嵌入式软件开发经验，负责过工业网关、智能家居与车载控制器三类产品。熟悉 C/C++、FreeRTOS、STM32/ARM Cortex-M 与 CAN/SPI/I2C/UART 协议，主导 3 款设备从样机到量产，累计出货 120 万台，现场故障率低于 0.3%，休眠电流从 18mA 降到 3.2mA。',
      en: 'Seven years in embedded software across industrial gateways, smart home devices, and automotive controllers. Proficient in C/C++, FreeRTOS, STM32/ARM Cortex-M, and CAN/SPI/I2C/UART. Led three devices from prototype to mass production with 1.2M units shipped and under 0.3% field failure.',
    },
    experience: [
      {
        org: { zh: '某工业物联网公司', en: 'Industrial IoT Company' },
        role: { zh: '嵌入式软件工程师', en: 'Embedded Software Engineer' },
        period: '2020.05 – 至今',
        location: { zh: '苏州', en: 'Suzhou' },
        bullets: {
          zh: [
            '主导工业网关固件架构，基于 FreeRTOS 实现多任务调度与看门狗，设备连续运行稳定性从 720 小时提升到 4,000 小时。',
            '完成 CAN/Modbus 双协议栈接入，兼容 12 家现场设备，现场联调周期从 3 周缩短到 5 天。',
            '优化低功耗策略，休眠电流从 18mA 降到 3.2mA，电池续航从 6 个月延长到 18 个月。',
            '建立 OTA 升级与回滚机制，支持断点续传与双分区，升级成功率从 92% 提升到 99.6%。',
          ],
          en: [
            'Led industrial gateway firmware architecture with FreeRTOS multi-task scheduling and watchdog, extending continuous uptime from 720 to 4,000 hours.',
            'Integrated CAN and Modbus stacks compatible with 12 field devices, shortening on-site commissioning from three weeks to five days.',
            'Optimized low-power modes, cutting sleep current from 18mA to 3.2mA and extending battery life from six to 18 months.',
            'Built OTA update and rollback with resume and dual partitions, raising update success from 92% to 99.6%.',
          ],
        },
      },
      {
        org: { zh: '某智能家居公司', en: 'Smart Home Company' },
        role: { zh: '嵌入式开发工程师', en: 'Embedded Developer' },
        period: '2017.07 – 2020.04',
        location: { zh: '深圳', en: 'Shenzhen' },
        bullets: {
          zh: [
            '负责智能门锁主控固件，完成指纹、密码与蓝牙三条开锁链路，量产故障率低于 0.3%。',
            '用逻辑分析仪与示波器定位 SPI 时序问题，修复 5 个间歇性故障，产线返修率下降 42%。',
            '参与硬件选型与原理图评审，推动 2 处电源设计整改，降低整机待机功耗 30%。',
          ],
          en: [
            'Owned smart-lock firmware covering fingerprint, PIN, and Bluetooth unlock paths, with mass-production failure below 0.3%.',
            'Diagnosed SPI timing issues with logic analyzers and oscilloscopes, fixing five intermittent failures and cutting production rework by 42%.',
            'Contributed to hardware selection and schematic reviews, driving two power-design fixes that reduced standby power by 30%.',
          ],
        },
      },
    ],
    education: [
      {
        school: { zh: '南京理工大学', en: 'Nanjing University of Science and Technology' },
        degree: { zh: '电子信息工程 本科', en: 'B.Eng. in Electronic Information Engineering' },
        period: '2013.09 – 2017.06',
        detail: {
          zh: 'GPA 3.4/4.0；全国大学生电子设计竞赛省二等奖。',
          en: 'GPA 3.4/4.0; provincial second prize in the national electronics design contest.',
        },
      },
    ],
    projects: [
      {
        name: { zh: '工业网关多协议适配', en: 'Industrial Gateway Protocol Suite' },
        stack: 'C · FreeRTOS · STM32 · CAN/Modbus',
        period: '2021 – 2023',
        desc: {
          zh: '抽象设备驱动层与协议插件，适配 12 家厂商设备；新增协议接入周期从 2 周缩短到 3 天。',
          en: 'Abstracted device drivers and protocol plugins for 12 vendors, shortening new protocol onboarding from two weeks to three days.',
        },
      },
      {
        name: { zh: '低功耗电池设备固件', en: 'Low-Power Battery Firmware' },
        stack: 'C · ARM Cortex-M · BLE',
        period: '2022',
        desc: {
          zh: '设计休眠调度与事件唤醒机制，休眠电流从 18mA 降到 3.2mA，续航提升到 18 个月。',
          en: 'Designed sleep scheduling and event wakeups, reducing sleep current from 18mA to 3.2mA and extending battery life to 18 months.',
        },
      },
      {
        name: { zh: 'OTA 双分区升级方案', en: 'Dual-Partition OTA' },
        stack: 'C · Flash · 差分升级',
        period: '2020',
        desc: {
          zh: '实现断点续传、校验与自动回滚，升级成功率从 92% 提升到 99.6%，现场变砖率为 0。',
          en: 'Implemented resume, verification, and auto-rollback, raising update success from 92% to 99.6% with zero bricked devices.',
        },
      },
    ],
    skills: {
      groups: [
        {
          label: { zh: '语言与系统', en: 'Languages & Systems' },
          items: ['C/C++', 'FreeRTOS', 'ARM Cortex-M', 'STM32'],
        },
        { label: { zh: '协议', en: 'Protocols' }, items: ['CAN', 'Modbus', 'SPI', 'I2C', 'UART'] },
        { label: { zh: '工程', en: 'Engineering' }, items: ['低功耗设计', '硬件调试', 'OTA', '量产导入'] },
      ],
    },
    languages: [
      { name: { zh: '英语', en: 'English' }, level: { zh: 'CET-6 · 可读芯片手册', en: 'CET-6 · reads datasheets' } },
    ],
    awards: [{ year: '2022', title: { zh: '公司量产交付奖', en: 'Mass Production Delivery Award' } }],
  },
};

export default template;
