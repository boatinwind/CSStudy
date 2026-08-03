# Browser collaboration protocol

## Purpose and evidence priority

Use the in-app browser as a second-pass reasoning and organization channel. The supplied PDF/book and verified web sources remain primary evidence. ChatGPT responses are `supplemental_synthesis`: useful for structure, examples, comparisons, and question review, but not authority for unsupported facts.

Priority order:

1. User-supplied permitted source and its verified anchors.
2. Directly verified public web sources, when web supplementation is allowed.
3. Browser ChatGPT synthesis, clearly labeled and traceable to the prompt stage.

When sources disagree, preserve both claims, identify the conflict, and set the affected content to `pending_review`.

## Browser preflight

1. Use `browser:control-in-app-browser` and inspect only visible tabs and page state.
2. Prefer an existing signed-in `chatgpt.com` tab. If none exists, open `https://chatgpt.com/` in the in-app browser.
3. Confirm the visible conversation is the intended collaboration thread before sending content. Do not inspect cookies, local storage, passwords, or session files.
4. If sign-in or a user decision is required, stop the browser stage and record `blocked` rather than bypassing authentication or switching to an unrelated source.

## Staged prompt packet

Send one packet at a time and wait for a complete response. Replace placeholders with the minimum permitted data needed for that stage.

### Stage 0 · collaboration brief

```text
你是 CyberStudy 的课程协作模型。你的输出只作为补充综合，不能覆盖用户提供的原始书籍、PDF 或已核验网页事实，也不能声称是官方考试题。

项目目标：{course_goal}
学习者：{audience}
领域配置：{profile_id}
主来源清单：{source_manifest}
本轮允许使用的摘录和来源锚点：{approved_excerpts}

请确认你会：1）只基于给定材料和明确标注的补充知识；2）保留不确定性；3）输出结构化、可复核的结果；4）把新增内容标为 supplemental_synthesis。先返回处理计划和需要澄清的风险，不要生成整本课程。
```

### Stage 1 · source map and gaps

```text
基于协作简报和给定摘录，建立课程章节/小节地图。每个小节返回：id、标题、学习目标、核心主张、机制/因果链、例子、边界、待核验事项和 sourceRefs。

不要补写没有证据的事实，不要复制长段原文。将“主来源事实”“补充综合”“待核验”分开返回 JSON。
```

### Stage 2 · section teaching draft

```text
针对以下小节生成学习者可读的教学草稿：{section_map}

只补充能够帮助理解的定义、机制、例子、比较和适用边界。输出兼容 CyberStudy 的 blocks：paragraph、definition、mechanism、keypoints、example、comparison、boundary、misconception。每个补充 block 标 origin=supplemental_synthesis，并绑定 sourceRefs。不要写生成过程说明或“这是无选项理解检查题”等元话语。
```

### Stage 3 · original practice questions

```text
根据已审阅的小节草稿生成原创练习题：{section_draft}

优先测试判断、机制和应用，而不是复述术语。选择题提供可信干扰项、唯一可辩护答案、解释和 sourceRefs；开放题提供 referencePoints 或 reference judgment。所有题目标 manualReviewRequired=true、origin=supplemental_synthesis，并明确不是官方或泄露试题。
```

### Stage 4 · editorial review

```text
审阅以下课程小节和题目：{draft_and_questions}

按 stable id 报告：unsupported claim、missing source reference、shallow explanation、ambiguous answer、weak distractor、duplicate concept、missing reflection guidance、copyright risk、source conflict 和 generic meta-copy。只提出最小修正建议，不要悄悄改写原始事实。返回 JSON，并区分 blocking 与 non-blocking 问题。
```

## Capture and provenance

Do not store a full browser transcript in the repository. Convert accepted results into course blocks/questions and retain a compact manifest:

```json
{
  "sourceId": "chatgpt-browser-supplement-2026-08-03",
  "sourceType": "chatgpt_browser_supplement",
  "origin": "supplemental_synthesis",
  "threadUrl": "https://chatgpt.com/c/...",
  "retrievedAt": "2026-08-03T00:00:00Z",
  "stage": "section-teaching-draft",
  "verification": "browser_response_captured"
}
```

Record the collaboration manifest at the artifact root as `browserCollaboration`. Record one matching `sourceRefs` entry on every derived block or question. Do not use a browser response as a citation for an exact page number, official exam weight, or current rule unless independently verified.

## Failure and fallback

- `captured`: all required stages returned usable responses and provenance was recorded.
- `partial`: some stages returned usable responses; unresolved stages remain review blockers.
- `blocked`: browser unavailable or authentication prevented the requested collaboration.
- `failed`: the browser or ChatGPT returned an unusable response after one recovery attempt.
- `skipped_by_user`: only when the user explicitly disables browser collaboration.

If the primary source is sufficient, continue producing a draft with the non-captured status. Never invent missing ChatGPT output, silently substitute a web search, or publish as fully supplemented.
