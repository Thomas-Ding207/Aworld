export interface DocumentEntities {
  persons: string[];
  organizations: string[];
  locations: string[];
  technologies: string[];
  vessels: string[];
}

export interface Document {
  id: number;
  category: string;
  title: string;
  secrecy_level: string | null;
  visibility: string;
  nature: string;
  events: string[];
  entities: DocumentEntities;
  dates: string[];
  coordinates: string[];
  content: string;
  content_length: number;
  line_count: number;
}

export interface DatabaseMetadata {
  total_documents: number;
  source: string;
  parse_date: string;
  categories: Record<string, number>;
  secrecy_levels: Record<string, number>;
  visibility_status: Record<string, number>;
  natures: Record<string, number>;
}

export interface Database {
  metadata: DatabaseMetadata;
  documents: Document[];
}

export interface SearchFilters {
  query: string;
  categories: string[];
  secrecy_levels: string[];
  visibilities: string[];
  natures: string[];
  events: string[];
  entities: string[];
  organizations: string[];
  locations: string[];
  technologies: string[];
  vessels: string[];
}

export type SecrecyLevel = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';

export const SECRECY_ORDER: Record<string, number> = {
  'I': 1,
  'II': 2,
  'III': 3,
  'IV': 4,
  'V': 5,
  'VI': 6,
};

export const SECRECY_COLORS: Record<string, { primary: string; accent: string; bg: string; border: string; glow: string }> = {
  'I': { primary: '#94a3b8', accent: '#cbd5e1', bg: 'rgba(148,163,184,0.05)', border: 'rgba(148,163,184,0.3)', glow: 'rgba(148,163,184,0.2)' },
  'II': { primary: '#60a5fa', accent: '#93c5fd', bg: 'rgba(96,165,250,0.05)', border: 'rgba(96,165,250,0.3)', glow: 'rgba(96,165,250,0.2)' },
  'III': { primary: '#f59e0b', accent: '#fbbf24', bg: 'rgba(245,158,11,0.05)', border: 'rgba(245,158,11,0.3)', glow: 'rgba(245,158,11,0.2)' },
  'IV': { primary: '#f97316', accent: '#fb923c', bg: 'rgba(249,115,22,0.05)', border: 'rgba(249,115,22,0.3)', glow: 'rgba(249,115,22,0.25)' },
  'V': { primary: '#ef4444', accent: '#f87171', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.4)', glow: 'rgba(239,68,68,0.3)' },
  'VI': { primary: '#dc2626', accent: '#ef4444', bg: 'rgba(220,38,38,0.1)', border: 'rgba(220,38,38,0.5)', glow: 'rgba(220,38,38,0.4)' },
};

export const CATEGORY_STYLES: Record<string, {
  name: string;
  icon: string;
  colors: { primary: string; accent: string; bg: string; border: string; text: string; glow: string };
  description: string;
}> = {
  '新闻记录': {
    name: '新闻记录',
    icon: '📡',
    colors: { primary: '#38bdf8', accent: '#7dd3fc', bg: '#0c1929', border: '#1e3a5f', text: '#e0f2fe', glow: 'rgba(56,189,248,0.3)' },
    description: '新闻终端 · 电视台快讯 · 电子报纸',
  },
  '内部文件': {
    name: '内部文件',
    icon: '📋',
    colors: { primary: '#84cc16', accent: '#a3e635', bg: '#0f1a0a', border: '#1a2f0e', text: '#ecfccb', glow: 'rgba(132,204,22,0.2)' },
    description: '政府数据库 · 行政终端 · 军方内部系统',
  },
  '实验报告': {
    name: '实验报告',
    icon: '🔬',
    colors: { primary: '#22d3ee', accent: '#67e8f9', bg: '#061216', border: '#0e2a33', text: '#cffafe', glow: 'rgba(34,211,238,0.3)' },
    description: '科研机构 · 高级实验室 · 机密研究设施',
  },
  '机密记录': {
    name: '机密记录',
    icon: '🔴',
    colors: { primary: '#ef4444', accent: '#f87171', bg: '#0f0505', border: '#2a0a0a', text: '#fecaca', glow: 'rgba(239,68,68,0.4)' },
    description: '最高级机密档案 · 封锁数据库 · 解密终端',
  },
  '机密文件': {
    name: '机密文件',
    icon: '⛔',
    colors: { primary: '#dc2626', accent: '#ef4444', bg: '#0a0303', border: '#1f0505', text: '#fca5a5', glow: 'rgba(220,38,38,0.5)' },
    description: '最高级机密档案 · 封锁数据库 · 解密终端',
  },
  '机密文档': {
    name: '机密文档',
    icon: '🔐',
    colors: { primary: '#dc2626', accent: '#ef4444', bg: '#0a0303', border: '#1f0505', text: '#fca5a5', glow: 'rgba(220,38,38,0.5)' },
    description: '最高级机密档案 · 封锁数据库 · 解密终端',
  },
  '社会资料': {
    name: '社会资料',
    icon: '💬',
    colors: { primary: '#a78bfa', accent: '#c4b5fd', bg: '#0e0b1a', border: '#1e1a33', text: '#ede9fe', glow: 'rgba(167,139,250,0.25)' },
    description: '民间互联网 · 社区论坛 · SNS页面',
  },
  '媒体记录': {
    name: '媒体记录',
    icon: '🎬',
    colors: { primary: '#f472b6', accent: '#f9a8d4', bg: '#140710', border: '#2a0f20', text: '#fce7f3', glow: 'rgba(244,114,182,0.25)' },
    description: '视频媒体库 · 采访频道 · 纪录片终端',
  },
  '邮件记录': {
    name: '邮件记录',
    icon: '📧',
    colors: { primary: '#fb923c', accent: '#fdba74', bg: '#140c05', border: '#2a180a', text: '#ffedd5', glow: 'rgba(251,146,60,0.2)' },
    description: '通信记录 · 邮件终端 · 讯息档案',
  },
  '证物': {
    name: '证物',
    icon: '🔍',
    colors: { primary: '#e2e8f0', accent: '#f1f5f9', bg: '#0c0c0f', border: '#1e1e24', text: '#f8fafc', glow: 'rgba(226,232,240,0.2)' },
    description: '调查证物 · 证据档案 · 案件资料',
  },
  '记录日志': {
    name: '记录日志',
    icon: '📊',
    colors: { primary: '#34d399', accent: '#6ee7b7', bg: '#06120c', border: '#0d261a', text: '#d1fae5', glow: 'rgba(52,211,153,0.2)' },
    description: '实验日志 · 观测记录 · 数据档案',
  },
  '章节': {
    name: '章节',
    icon: '📖',
    colors: { primary: '#fbbf24', accent: '#fcd34d', bg: '#141006', border: '#261f0a', text: '#fef3c7', glow: 'rgba(251,191,36,0.25)' },
    description: '档案章节 · 故事片段 · 资料汇编',
  },
  '档案': {
    name: '档案',
    icon: '📁',
    colors: { primary: '#94a3b8', accent: '#cbd5e1', bg: '#08090a', border: '#17181c', text: '#f1f5f9', glow: 'rgba(148,163,184,0.15)' },
    description: '官方档案 · 历史记录 · 数据库',
  },
  '市政记录': {
    name: '市政记录',
    icon: '🏛️',
    colors: { primary: '#c084fc', accent: '#d8b4fe', bg: '#0d0818', border: '#1c1130', text: '#f3e8ff', glow: 'rgba(192,132,252,0.2)' },
    description: '市政档案 · 政府记录 · 行政文件',
  },
};

export const SEAL_NAMES: Record<string, string> = {
  'I': 'RESTRICTED LEVEL I',
  'II': 'RESTRICTED LEVEL II',
  'III': 'CONFIDENTIAL LEVEL III',
  'IV': 'SECRET LEVEL IV',
  'V': 'TOP SECRET LEVEL V',
  'VI': 'CRITICAL SECRET LEVEL VI',
};
