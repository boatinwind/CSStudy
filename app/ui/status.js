const learnerStatusLabels = {
  reading: "正在阅读",
  paused: "稍后继续",
  completed: "已完成",
  notStarted: "未开始",
  needsReview: "需要回看"
};

const jobStatusLabels = {
  draft: "待处理",
  processing: "正在生成",
  review: "待审核",
  approved: "已批准",
  published: "已发布",
  failed: "生成失败",
  archived: "已归档"
};

const jobErrorLabels = {
  "input-invalid": "输入文件无效",
  "generation-failed": "内容生成失败",
  "no-effective-content": "没有可用内容"
};

export function statusLabel(status) {
  return learnerStatusLabels[status] || "未开始";
}

export function jobStatusLabel(status) {
  return jobStatusLabels[status] || "未知状态";
}

export function jobErrorLabel(errorCode) {
  return jobErrorLabels[errorCode] || "生成结果异常";
}

export function statusClass(status) {
  return String(status || "unknown").replace(/[^a-z0-9_-]/gi, "-");
}

export function describeStatus(status, role = "learner") {
  return role === "admin" ? jobStatusLabel(status) : statusLabel(status);
}
