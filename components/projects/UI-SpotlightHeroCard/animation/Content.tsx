import React, {createContext,useContext} from 'react';
export type SpotlightItem={name:string;slug?:string;image?:string;imageFit?:'contain'|'cover';category:string;copy:string;tags:string[]};
export const DEFAULT_SPOTLIGHT_ITEMS:SpotlightItem[]=[
 {name:'ChatGPT',slug:'chatgpt',category:'通用助手',copy:'对话、写作与日常任务',tags:['对话','写作']},
 {name:'Gemini',slug:'gemini',category:'多模态',copy:'文字、图片与信息整合',tags:['多模态','搜索']},
 {name:'DeepSeek',slug:'deepseek',category:'推理与编程',copy:'拆解问题，辅助分析',tags:['推理','代码']},
 {name:'Cursor',slug:'cursor',category:'代码编辑器',copy:'在编辑器中协作写代码',tags:['开发','代码']},
 {name:'Claude',slug:'claude',category:'阅读与写作',copy:'读长文 · 理思路 · 改稿',tags:['理解','写作']},
 {name:'NotebookLM',slug:'notebooklm',category:'资料笔记',copy:'围绕已有资料提问整理',tags:['资料','笔记']},
 {name:'Perplexity',slug:'perplexity',category:'信息检索',copy:'查找信息，查看来源',tags:['检索','来源']},
 {name:'Midjourney',slug:'midjourney',category:'图像创作',copy:'从想法探索视觉表达',tags:['图像','创作']},
 {name:'Canva',slug:'canva',category:'视觉设计',copy:'排版、演示与内容设计',tags:['排版','设计']},
];
export type SpotlightContent={
 items:SpotlightItem[];introText:string;pageTitle:string;pageSubtitle:string;pageMeta:string;
 noteLead:string;noteTitle:string;noteDetail:string;
};
export const DEFAULT_CONTENT:SpotlightContent={
 items:DEFAULT_SPOTLIGHT_ITEMS,introText:'这么多 AI 工具',pageTitle:'AI 工具箱',
 pageSubtitle:'让工具各司其职',pageMeta:'阅读 / 写作 / 搜索 / 创作',
 noteLead:'先看',noteTitle:'Claude',noteDetail:'读长文 · 理思路 · 改稿',
};
export const Content=createContext<SpotlightContent>(DEFAULT_CONTENT);
export const useContent=()=>useContext(Content);
