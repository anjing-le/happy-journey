import type { Term } from './types';
export const git:Term[] = [
 {"id": "git", "title": "Git", "english": "git", "category": "Git", "part": "Git", "chapter": "vc-book-80", "claim": "Git保存本地版本历史以便比较与恢复", "example": "修改文件、暂存、提交，然后再推送", "boundary": "未提交改动不会自动进入版本历史", "sourcePractice": true},
 {"id": "commit", "title": "提交", "english": "Commit", "category": "Git", "part": "Git", "chapter": "vc-book-80", "claim": "提交把选定变更保存成一个本地快照", "example": "只暂存修复文件，写清这次修了什么", "boundary": "提交不等于推送，也不等于部署", "sourcePractice": true},
 {"id": "branch", "title": "分支", "english": "Branch", "category": "Git", "part": "Git", "chapter": "vc-book-80", "claim": "分支用可移动指针隔开不同工作线", "example": "从共同提交开分支，完成后再合并", "boundary": "分支名不是独立文件备份目录", "sourcePractice": true},
 {"id": "merge", "title": "合并", "english": "Merge", "category": "Git", "part": "Git", "chapter": "vc-book-80", "claim": "合并把两条历史的变更整合到一起", "example": "两条分支改不同文件后合成一个结果", "boundary": "同处冲突需要理解意图后人工解决", "sourcePractice": true},
 {"id": "pull", "title": "拉取", "english": "Pull", "category": "Git", "part": "Git", "chapter": "vc-book-80", "claim": "拉取获取远端历史并整合到当前分支", "example": "先取回远端提交，再按策略合并或变基", "boundary": "工作区有改动时要先核对冲突风险", "sourcePractice": true},
 {"id": "push", "title": "推送", "english": "Push", "category": "Git", "part": "Git", "chapter": "vc-book-81", "claim": "推送把本地提交更新到远端引用", "example": "本地已有C3，推送后远端才看见C3", "boundary": "推送成功不代表网站已经发布", "sourcePractice": true},
 {"id": "clone", "title": "克隆", "english": "Clone", "category": "Git", "part": "Git", "chapter": "vc-book-81", "claim": "克隆取得仓库历史并建立本地工作副本", "example": "从远端取回提交与文件后开始修改", "boundary": "不会自动安装依赖或生成服务密钥", "sourcePractice": true},
 {"id": "pull-request", "title": "合并请求", "english": "Pull Request", "category": "Git", "part": "Git", "chapter": "vc-book-81", "claim": "合并请求把分支差异交给审查与检查", "example": "审阅差异、跑检查，通过后再合并", "boundary": "创建请求不代表已经进入主分支", "sourcePractice": true},
 {"id": "worktree", "title": "工作树", "english": "Worktree", "category": "Git", "part": "Git", "chapter": "vc-book-81", "claim": "工作树让同仓库的不同分支拥有独立目录", "example": "一份目录修故障，另一份继续开发", "boundary": "共享仓库元数据不代表未提交文件会互通", "sourcePractice": true},
 {"id": "stash", "title": "贮藏", "english": "Stash", "category": "Git", "part": "Git", "chapter": "vc-book-81", "claim": "暂存箱临时收起未提交的工作区变更", "example": "收起改动后切任务，完成再恢复", "boundary": "不要把临时暂存当作长期备份", "sourcePractice": true},
 {"id": "gitignore", "title": "忽略文件", "english": ".gitignore", "category": "Git", "part": "Git", "chapter": "vc-book-82", "claim": "忽略规则控制未跟踪文件是否进入候选清单", "example": "把本机缓存排除在新增文件之外", "boundary": "已被跟踪的文件不会因规则自动消失", "sourcePractice": true},
 {"id": "diff", "title": "差异对比", "english": "Diff", "category": "Git", "part": "Git", "chapter": "vc-book-82", "claim": "差异展示两个状态之间增加和删除的内容", "example": "检查只修改了按钮文案而没动权限逻辑", "boundary": "差异合理还要验证运行结果", "sourcePractice": true},
 {"id": "merge-conflict", "title": "代码冲突", "english": "Merge Conflict", "category": "Git", "part": "Git", "chapter": "vc-book-82", "claim": "冲突表示工具无法自动决定重叠修改", "example": "两边都改标题，保留正确意图后移除标记", "boundary": "删除冲突标记不等于逻辑合并正确", "sourcePractice": true},
 {"id": "remote-repository", "title": "远程仓库", "english": "Remote Repository", "category": "Git", "part": "Git", "chapter": "vc-book-82", "claim": "远端仓库保存共享提交与引用", "example": "核对origin地址和目标分支后再推送", "boundary": "远端不一定是唯一副本或生产发布源", "sourcePractice": true},
 {"id": "reset-revert", "title": "重置与回退提交", "english": "Reset & Revert", "category": "Git", "part": "Git", "chapter": "vc-book-82", "claim": "重置移动历史位置，反向提交保留共享历史", "example": "已推送错误用反向提交抵消改动", "boundary": "重置可能丢本地工作，不可盲目套命令", "sourcePractice": true},
];
