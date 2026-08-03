const learnerStatusLabels = {
  reading: "正在阅读",
  paused: "稍后继续",
  completed: "已完成",
  notStarted: "未开始",
  needsReview: "需要回看"
};

const jobStatusLabels = {
  draft: "待处理",
  processing: "处理中",
  review: "待审核",
  approved: "已批准",
  published: "已发布",
  failed: "处理失败",
  archived: "已归档"
};

export function statusLabel(status) {
  return learnerStatusLabels[status] || "未开始";
}

export function jobStatusLabel(status) {
  return jobStatusLabels[status] || "未知状态";
}

export function statusClass(status) {
  return String(status || "unknown").replace(/[^a-z0-9_-]/gi, "-");
}

export function describeStatus(status, role = "learner") {
  return role === "admin" ? jobStatusLabel(status) : statusLabel(status);
}
