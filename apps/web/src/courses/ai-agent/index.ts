import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { AiAgentLab } from './AiAgentLab';
import { aiStage0_1 } from './stage0_1';
import { aiStage2_3 } from './stage2_3';
import { aiStage4_5 } from './stage4_5';
import { aiStage6_7 } from './stage6_7';

const modules: CourseModule[] = [
  ...aiStage0_1,
  ...aiStage2_3,
  ...aiStage4_5,
  ...aiStage6_7
];

const references: ReferenceItem[] = [
  {
    cat: 'LLM 기반',
    stage: 'Stage 0',
    year: '2017',
    authors: 'Ashish Vaswani et al.',
    title: 'Attention Is All You Need',
    venue: 'NeurIPS 2017',
    note: '현대 LLM의 근간인 Transformer와 Multi-Head Self-Attention 메커니즘을 제시한 기념비적 논문.'
  },
  {
    cat: '추론 프롬프트',
    stage: 'Stage 1',
    year: '2022',
    authors: 'Jason Wei et al.',
    title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models',
    venue: 'NeurIPS 2022',
    note: '최종 답 전에 단계적 중간 추론 토큰을 생성하게 해 복잡한 논리·산술 정확도를 획기적으로 높인 CoT 원조 논문.'
  },
  {
    cat: '추론 탐색',
    stage: 'Stage 1',
    year: '2023',
    authors: 'Shunyu Yao et al.',
    title: 'Tree of Thoughts: Deliberate Problem Solving with Large Language Models',
    venue: 'NeurIPS 2023',
    note: '단일 선형 추론을 넘어 다중 분기 생성·상태 평가·가지치기·백트래킹 탐색을 체계화한 논문.'
  },
  {
    cat: '에이전트 루프',
    stage: 'Stage 2',
    year: '2023',
    authors: 'Shunyu Yao et al.',
    title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    venue: 'ICLR 2023 / arXiv:2210.03629',
    note: 'Thought(추론)와 Action(도구 행동), Observation(관찰)을 교차 실행해 환각을 줄이는 현대 에이전트 루프의 원형.'
  },
  {
    cat: '도구 호출',
    stage: 'Stage 2',
    year: '2023',
    authors: 'Timo Schick et al.',
    title: 'Toolformer: Language Models Can Teach Themselves to Use Tools',
    venue: 'NeurIPS 2023',
    note: '언어 모델이 스스로 어떤 API/도구를 언제 어떤 인자로 호출해야 할지 학습할 수 있음을 보인 도구 호출 핵심 연구.'
  },
  {
    cat: '자가 회고',
    stage: 'Stage 2',
    year: '2023',
    authors: 'Noah Shinn et al.',
    title: 'Reflexion: Language Agents with Verbal Reinforcement Learning',
    venue: 'NeurIPS 2023',
    note: '가중치 업데이트 없이 실패 실행을 언어적 오답 노트(Self-Reflection)로 회고·저장해 다음 시도 성공률을 극대화한 프레임워크.'
  },
  {
    cat: 'ACI 설계',
    stage: 'Stage 2',
    year: '2024',
    authors: 'John Yang et al.',
    title: 'SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering',
    venue: 'NeurIPS 2024',
    note: '인간용 CLI 대신 에이전트에 최적화된 ACI(파일 뷰어·린터 가드레일·상태 피드백) 설계가 코딩 해결률을 크게 높임을 입증.'
  },
  {
    cat: 'RAG 기초',
    stage: 'Stage 3',
    year: '2020',
    authors: 'Patrick Lewis et al.',
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
    venue: 'NeurIPS 2020',
    note: '외부 지식 검색과 생성 모델을 결합해 최신성 확보와 환각 감소를 이룬 RAG 아키텍처의 시초 논문.'
  },
  {
    cat: '차세대 RAG',
    stage: 'Stage 3',
    year: '2024',
    authors: 'Akari Asai et al.',
    title: 'Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection',
    venue: 'ICLR 2024',
    note: '리플렉션 토큰으로 검색 필요성·문서 관련성·답변 충실도를 스스로 비평하는 적응형 Self-RAG 제시.'
  },
  {
    cat: '차세대 RAG',
    stage: 'Stage 3',
    year: '2024',
    authors: 'Darren Edge et al. (Microsoft Research)',
    title: 'From Local to Global: A Graph RAG Approach to Query-Focused Summarization',
    venue: 'arXiv:2404.16130',
    note: '문서 코퍼스에서 엔티티 지식 그래프와 커뮤니티 요약을 구축해 전역(Global) 요약 질문의 한계를 돌파한 GraphRAG.'
  },
  {
    cat: '메모리·컨텍스트',
    stage: 'Stage 4',
    year: '2024',
    authors: 'Nelson F. Liu et al.',
    title: 'Lost in the Middle: How Language Models Use Long Contexts',
    venue: 'TACL 2024',
    note: '긴 컨텍스트의 앞·뒤보다 중간에 위치한 정보를 모델이 놓치는 현상을 실증해 컨텍스트 압축·배치의 중요성을 밝힘.'
  },
  {
    cat: '메모리 아키텍처',
    stage: 'Stage 4',
    year: '2024',
    authors: 'Theodore Sumers et al.',
    title: 'Cognitive Architectures for Language Agents (CoALA)',
    venue: 'TMLR 2024',
    note: '에이전트 메모리를 Working · Semantic · Episodic · Procedural 계층으로 체계화한 인지 아키텍처 프레임워크.'
  },
  {
    cat: '표준 프로토콜',
    stage: 'Stage 5',
    year: '2024.11',
    authors: 'Anthropic & Open Community',
    title: 'Model Context Protocol (MCP) Specification',
    venue: 'modelcontextprotocol.io',
    note: 'M×N 커스텀 통합 문제를 M+N USB-C 규격으로 표준화한 JSON-RPC 2.0 기반 Tools · Resources · Prompts 개방형 표준.'
  },
  {
    cat: '멀티에이전트',
    stage: 'Stage 6',
    year: '2024',
    authors: 'Anthropic Engineering',
    title: 'Building Effective Agents',
    venue: 'Anthropic Engineering Guide',
    note: '단순 프롬프트·워크플로(Chaining, Routing)부터 Orchestrator-Workers, Evaluator-Optimizer까지 실무 설계의 정석 가이드.'
  },
  {
    cat: '평가 (Eval)',
    stage: 'Stage 7',
    year: '2023',
    authors: 'Lianmin Zheng et al.',
    title: 'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena',
    venue: 'NeurIPS 2023',
    note: '강력한 LLM을 자동 평가 심판으로 활용하는 LLM-as-a-Judge 기법과 위치·길이·자기 편향 보정법을 체계적으로 분석.'
  },
  {
    cat: '보안 표준',
    stage: 'Stage 7',
    year: '2025',
    authors: 'OWASP Foundation',
    title: 'OWASP Top 10 for Large Language Model & Generative AI Applications',
    venue: 'OWASP Standard',
    note: '프롬프트 인젝션(LLM01), 민감 정보 노출, 과도한 에이전트 권한(Excessive Agency) 등 프로덕션 AI 보안 10대 위협과 방어 기준.'
  }
];

export const aiAgentCourse: CoursePlugin = {
  manifest: getCourseManifest('ai-agent')!,
  modules,
  references,
  LabComponent: AiAgentLab
};
