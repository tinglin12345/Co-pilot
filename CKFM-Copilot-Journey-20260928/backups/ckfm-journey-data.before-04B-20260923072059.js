/* CKFM User Journey 数据文件：由页面保存生成，请勿手工改成非法 JSON。 */
window.CKFM_JOURNEY_DATA={
  "version": 4,
  "savedAt": "2026-09-23T04:58:55.406Z",
  "nodes": [
    {
      "id": "p01",
      "stage": "01",
      "lane": "主管",
      "title": "进入地图界面，在【关注站点列表】看到关注原因，或基于业务判断产生建站 / 迁站需求",
      "touch": "Co-pilot · 地图功能 · 关注站点列表",
      "next": "在地图上模拟建站 / 迁站",
      "detail": "主管从系统建议或业务判断进入规划。",
      "trigger": "",
      "output": "关注站点列表，标签显示原因",
      "confirm": "",
      "kind": "human",
      "seq": "01-01",
      "advice": "",
      "linkSystem": "p04",
      "linkNote": "",
      "tweak": ""
    },
    {
      "id": "p02",
      "stage": "01",
      "lane": "主管",
      "title": "在地图上点击【模拟建站 / 迁站】功能入口",
      "touch": "Co-pilot · 地图功能·模拟建站/模拟迁站面板",
      "next": "地图选址与参数设置",
      "detail": "了解在什么地方建站最合适",
      "trigger": "点击“模拟建站/模拟迁站”按钮",
      "output": "模拟建站/模拟迁站入口",
      "confirm": "",
      "kind": "human",
      "seq": "01-02",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "p03",
      "stage": "01",
      "lane": "主管",
      "title": "【模拟面板】内进行【地图选址与基础信息】输入",
      "touch": "Co-pilot · 地图功能· 模拟面板",
      "next": "查看模拟结果",
      "detail": "输入候选位置；设置租金、驻站人数、面积、户型；切换 3km / 5km / 10km 范围；查看附近不在保项目和工作组。",
      "trigger": "点击“模拟建站/模拟迁站”",
      "output": "根据输入地图进行模拟仿真",
      "confirm": "",
      "kind": "human",
      "seq": "01-03",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "p04",
      "stage": "01",
      "lane": "Co-pilot",
      "title": "监测项目密度、通勤成本与服务覆盖，识别潜在建站 / 迁站需求，把候选区域、原因和关键指标推送给主管。",
      "touch": "Co-pilot · 地图功能· 关注站点列表",
      "next": "",
      "detail": "系统持续分析区域指标，识别可能需要建站或迁站的区域。",
      "trigger": "",
      "output": "关注站点列表-关注原因",
      "confirm": "",
      "kind": "human",
      "seq": "01-04",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "p06",
      "stage": "01",
      "lane": "Co-pilot",
      "title": "生成并展示模拟方案",
      "touch": "Co-pilot · 地图功能",
      "next": "主管查看模拟结果",
      "detail": "根据主管设置的位置和参数，展示模拟前后关键指标变化。",
      "trigger": "",
      "output": "模拟结果",
      "confirm": "",
      "kind": "human",
      "seq": "01-05",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "p07",
      "stage": "01",
      "lane": "主管",
      "title": "是否在当前位置建站？",
      "touch": "Co-pilot · 地图功能",
      "next": "是→确认建站点；否→新增候选站点",
      "detail": "",
      "trigger": "",
      "output": "方案判断",
      "confirm": "",
      "kind": "decision",
      "seq": "01-06"
    },
    {
      "id": "p10",
      "stage": "01",
      "lane": "Co-pilot",
      "title": "生成方案 B 并更新对比结果",
      "touch": "Co-pilot · 地图功能",
      "next": "主管比较方案 A / B",
      "detail": "系统重新计算方案 B，并更新指标前后对比。",
      "trigger": "",
      "output": "方案对比",
      "confirm": "",
      "kind": "human",
      "seq": "01-07",
      "advice": "当前需要进一步讨论主管在评估建站、迁站、撤站方案时，最需要关注哪些前后对比信息。比如：\n 新建站点后，预计会有多少项目 / 设备归入该站点？\n 可能由哪些工作组负责？\n 项目归属到附近工作组后，对各工作组人机比会产生什么影响？\n 新建站点后会产生哪些重合项目？\n 这些项目为什么会产生重合？\n 项目到站的平均距离能够改善多少？\n 新建 / 迁站后带来的成本是多少，整体成本效率如何？",
      "tweak": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "p11",
      "stage": "01",
      "lane": "主管",
      "title": "选择一个方案",
      "touch": "Co-pilot · 地图&模拟面板",
      "next": "确认建站点",
      "detail": "",
      "trigger": "",
      "output": "方案选择",
      "confirm": "",
      "kind": "human",
      "seq": "01-08",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "p09",
      "stage": "01",
      "lane": "主管",
      "title": "新增候选站点，比较方案 A / B",
      "touch": "Co-pilot · 地图&模拟面板",
      "next": "选择一个方案",
      "detail": "主管需要多方案对比时新增候选站点。",
      "trigger": "",
      "output": "地图显示仿真站点，生成模拟方案，展示模拟前后关键指标变化",
      "confirm": "",
      "kind": "human",
      "seq": "01-09",
      "advice": "",
      "linkSystem": "p10",
      "linkNote": "",
      "tweak": ""
    },
    {
      "id": "p08",
      "stage": "01",
      "lane": "主管",
      "title": "确认建站点",
      "touch": "Co-pilot · 地图&模拟面板",
      "next": "进入 02 建站 / 迁站申请",
      "detail": "",
      "trigger": "",
      "output": "方案确认",
      "confirm": "",
      "kind": "human",
      "seq": "01-10",
      "advice": "",
      "linkSystem": "p06",
      "linkNote": "",
      "tweak": ""
    },
    {
      "id": "a01",
      "stage": "02",
      "lane": "主管",
      "title": "进入【站点管理】发起建站 / 迁站申请",
      "touch": "Co-pilot · 地图功能· 站点管理· 申请单",
      "next": "申请单页面",
      "detail": "选择单个站点，或从站点管理进入申请。",
      "trigger": "如果是在地图首页建站模拟入口模拟后进行建站申请的，跳转的时候自动带入已填写基础信息\n如果是直接点击站点管理-发起申请，默认初始信息",
      "output": "申请入口",
      "confirm": "业务需要确认主管还是文员发起申请",
      "kind": "human",
      "seq": "02-01",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "a02",
      "stage": "02",
      "lane": "主管",
      "title": "选择申请类型？",
      "touch": "CKFM Web",
      "next": "收费→收费申请；免费→免费申请",
      "detail": "填写初始申请信息后选择收费或免费站点类型。",
      "trigger": "",
      "output": "申请类型判断",
      "confirm": "",
      "kind": "decision",
      "seq": "02-02"
    },
    {
      "id": "a04",
      "stage": "02",
      "lane": "主管",
      "title": "收费申请： 保养站/值班室/仓库",
      "touch": "Co-pilot · 地图功能 · 申请单",
      "next": "进入提交判断",
      "detail": "免费申请路径。",
      "trigger": "",
      "output": "免费申请",
      "confirm": "",
      "kind": "human",
      "seq": "02-03",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790130559936-wmub7",
      "stage": "02",
      "lane": "主管",
      "title": "免费申请： 保养站/值班室/仓库/临时休息点",
      "touch": "Co-pilot · 地图功能 · 申请单",
      "next": "进入提交判断",
      "detail": "免费申请路径",
      "trigger": "点击收费类型",
      "output": "免费申请",
      "confirm": "",
      "kind": "human",
      "seq": "02-04",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "a05",
      "stage": "02",
      "lane": "主管",
      "title": "是否提交申请？",
      "touch": "CKFM Web",
      "next": "是→触发审批；否→保存草稿",
      "detail": "申请人选择提交申请或先保存草稿。",
      "trigger": "",
      "output": "申请提交判断",
      "confirm": "申请发起角色与权限需业务确认",
      "kind": "decision",
      "seq": "02-05"
    },
    {
      "id": "a06",
      "stage": "02",
      "lane": "工作台",
      "title": "保存草稿后进入到后台记录【申请站点】-【状态待办】，记录到工作台",
      "touch": "工作台",
      "next": "",
      "detail": "",
      "trigger": "",
      "output": "任务提醒",
      "confirm": "",
      "kind": "human",
      "seq": "02-06",
      "advice": "",
      "tweak": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "a07",
      "stage": "02",
      "lane": "主管",
      "title": "保存申请草稿",
      "touch": "Co-pilot · 地图功能 · 申请单",
      "next": "返回申请待办",
      "detail": "未提交时保留当前填写内容。",
      "trigger": "",
      "output": "申请草稿",
      "confirm": "",
      "kind": "human",
      "seq": "02-07",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790131657719-vc4hv",
      "stage": "02",
      "lane": "主管",
      "title": "不保存直接退出",
      "touch": "Co-pilot · 地图功能 · 申请单",
      "next": "返回上个页面",
      "detail": "不保存直接退出",
      "trigger": "",
      "output": "",
      "confirm": "",
      "kind": "human",
      "seq": "02-08",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "ap01",
      "stage": "03",
      "lane": "文员",
      "title": "配置申请角色与审批链",
      "touch": "CKFM审批角色",
      "next": "支持后续收费 / 免费及 KCC / GK 审批流转",
      "detail": "设置审批流角色\n收费场景\nKCC\n分公司保养经理\n-》分公司总经理\n-》区域维保总监\n-》区域总经理\n-》总部维保运营专员\n-》总部维保总监\n\nGK\n分公司保养经理\n-》分公司总经理\n-》区域运作总监\n-》总部维保运作主管\n-》总部维保工地支持经理\n-》总部维保总监\n\n免费场景：\nKCC\n分公司保养经理\n-》总部维保运营经理\n\n\nGK\n分公司保养经理\n-》总部维保支持主管\n-》总部维保支持经理",
      "trigger": "",
      "output": "审批基础配置",
      "confirm": "",
      "kind": "human",
      "seq": "03-01",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "ap02",
      "stage": "03",
      "lane": "WFT 审批",
      "title": "按收费 / 免费、KCC / GK 配置触发不同审批链",
      "touch": "审批系统",
      "next": "多角色审批人处理",
      "detail": "系统按申请类型和后台配置流转。",
      "trigger": "",
      "output": "审批流程",
      "confirm": "",
      "kind": "human",
      "seq": "03-02",
      "advice": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "ap03",
      "stage": "03",
      "lane": "审批",
      "title": "审批角色处理收费 / 免费站点审批链",
      "touch": "审批系统",
      "next": "审批是否通过？",
      "detail": "审批人处理申请并填写意见。",
      "trigger": "",
      "output": "审批意见",
      "confirm": "",
      "kind": "human",
      "seq": "03-03",
      "advice": "",
      "linkSystem": "ap02",
      "linkNote": "",
      "tweak": "",
      "extra": ""
    },
    {
      "id": "ap06",
      "stage": "03",
      "lane": "审批",
      "title": "审批是否通过？",
      "touch": "WFT 审批",
      "next": "是→同步通过结果；否→退回修改",
      "detail": "审批链完成后作出通过 / 拒绝判断。",
      "trigger": "",
      "output": "审批判断",
      "confirm": "",
      "kind": "decision",
      "seq": "03-04",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkSystem": "ap05",
      "linkNote": ""
    },
    {
      "id": "ap04",
      "stage": "03",
      "lane": "主管",
      "title": "查看审批状态，如果被拒绝需要重新发起申请",
      "touch": "Co-pilot · 地图功能 · 申请单",
      "next": "重新进入完整审批流",
      "detail": "任意节点拒绝后，申请人修改材料并重新提交。",
      "trigger": "审批拒绝",
      "output": "重新提交申请",
      "confirm": "",
      "kind": "human",
      "seq": "03-05",
      "advice": "",
      "tweak": "",
      "linkSystem": "ap05",
      "linkNote": "",
      "extra": ""
    },
    {
      "id": "custom-1790134714791-qckjo",
      "stage": "03",
      "lane": "主管",
      "title": "查看审批状态，如果已通过选择继续补充建站后资料",
      "touch": "Co-pilot · 地图功能 · 申请单",
      "next": "",
      "detail": "任意节点拒绝后，申请人修改材料并重新提交。",
      "trigger": "审批通过",
      "output": "重新提交申请",
      "confirm": "",
      "kind": "human",
      "advice": "",
      "tweak": "",
      "linkSystem": "ap05",
      "linkNote": "",
      "extra": "",
      "seq": "03-06"
    },
    {
      "id": "ap05",
      "stage": "03",
      "lane": "Co-pilot",
      "title": "同步审批结果与站点档案",
      "touch": "Co-pilot · 地图功能· 站点管理 · 站点档案",
      "next": "通过→创建站点；拒绝→等待修改",
      "detail": "将审批状态回写",
      "trigger": "",
      "output": "审批状态",
      "confirm": "",
      "kind": "human",
      "seq": "03-07",
      "advice": "",
      "tweak": "",
      "linkSystem": "",
      "linkNote": "",
      "extra": ""
    },
    {
      "id": "b01",
      "stage": "04",
      "lane": "Co-pilot",
      "title": "审批通过后自动创建站点编号与档案",
      "touch": "Co-pilot · 地图功能· 站点管理 · 站点档案",
      "next": "补充建站后资料",
      "detail": "审批通过后生成站点编号、站点状态和基础档案。",
      "trigger": "审批通过",
      "output": "站点编号与站点档案",
      "confirm": "",
      "kind": "system",
      "seq": "04-01",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "b02",
      "stage": "04",
      "lane": "文员",
      "title": "补充建站后资料",
      "touch": "Co-pilot · 地图功能 · 站点档案",
      "next": "保存并提交",
      "detail": "上传合同、合同起始日期、地址、房型 / 楼层、实际入住人员等。",
      "trigger": "",
      "output": "完善后的站点资料",
      "confirm": "",
      "kind": "human",
      "seq": "04-02",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "b03",
      "stage": "04",
      "lane": "主管",
      "title": "保存并提交建站后资料",
      "touch": "Co-pilot · 地图功能 · 申请单",
      "next": "项目是否确认？",
      "detail": "提交补充资料。",
      "trigger": "",
      "output": "站点档案",
      "confirm": "",
      "kind": "human",
      "seq": "04-03",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkSystem": "",
      "linkNote": ""
    },
    {
      "id": "b04",
      "stage": "04",
      "lane": "主管",
      "title": "收费站点发起 PO 流程",
      "touch": "CKFM Web / WFT 审批",
      "next": "触发 PO 审批",
      "detail": "填写供应商代码；PO 前可按权限修改租赁费用；金额高于提交金额时重新审批。",
      "trigger": "",
      "output": "PO 记录",
      "confirm": "PO 发起角色需业务确认",
      "kind": "human",
      "seq": "04-04"
    },
    {
      "id": "b05",
      "stage": "04",
      "lane": "WFT 审批",
      "title": "触发 PO 审批并回写状态",
      "touch": "WFT 审批",
      "next": "审批中→已下单",
      "detail": "收费站点 PO 进入审批系统。",
      "trigger": "",
      "output": "PO 审批结果",
      "confirm": "",
      "kind": "",
      "seq": "04-05"
    },
    {
      "id": "b06",
      "stage": "04",
      "lane": "CKFM Web",
      "title": "审批通过后自动生成首检工单",
      "touch": "CKFM Web",
      "next": "进入首检任务",
      "detail": "首检触发依据为建站审批通过，不以 PO 完成为前提。",
      "trigger": "建站审批通过",
      "output": "首检工单",
      "confirm": "",
      "kind": "system",
      "seq": "04-06"
    },
    {
      "id": "b07",
      "stage": "04",
      "lane": "主管",
      "title": "项目是否已确认？",
      "touch": "CKFM Web",
      "next": "是→确认项目与工作组编排；否→补充项目信息",
      "detail": "",
      "trigger": "",
      "output": "项目确认判断",
      "confirm": "",
      "kind": "decision",
      "seq": "04-07"
    },
    {
      "id": "b08",
      "stage": "04",
      "lane": "主管",
      "title": "确认项目与工作组编排",
      "touch": "CKFM Web",
      "next": "进入 PO / 工单处理",
      "detail": "主管确认项目、工作组和任务编排。",
      "trigger": "",
      "output": "项目编排确认",
      "confirm": "",
      "kind": "human",
      "seq": "04-08"
    },
    {
      "id": "b09",
      "stage": "04",
      "lane": "主管",
      "title": "补充项目与工作组信息",
      "touch": "CKFM Web",
      "next": "重新确认项目",
      "detail": "补充或修改项目、工作组和任务信息。",
      "trigger": "",
      "output": "待确认项目资料",
      "confirm": "",
      "kind": "human",
      "seq": "04-09"
    },
    {
      "id": "i00",
      "stage": "05",
      "lane": "检查",
      "title": "是否需要转派执行人？",
      "touch": "APP / KFPS",
      "next": "是→选择执行人；否→接收首检任务",
      "detail": "系统按站点类型带出默认检查人；离职、休假等场景可转派。",
      "trigger": "",
      "output": "执行人判断",
      "confirm": "",
      "kind": "decision",
      "seq": "05-01"
    },
    {
      "id": "i01",
      "stage": "05",
      "lane": "检查",
      "title": "选择 / 转派首检责任人",
      "touch": "APP / KFPS",
      "next": "进入待首检提醒",
      "detail": "保养站 / 值班室默认工地主管；仓库默认保养经理。",
      "trigger": "",
      "output": "首检执行人",
      "confirm": "",
      "kind": "human",
      "seq": "05-02"
    },
    {
      "id": "i02",
      "stage": "05",
      "lane": "工作台",
      "title": "提醒对应角色“待首检”",
      "touch": "工作台",
      "next": "进入 APP 首检任务",
      "detail": "按责任人聚合待首检、未完成、超时任务。",
      "trigger": "",
      "output": "待办提醒",
      "confirm": "",
      "kind": "",
      "seq": "05-03"
    },
    {
      "id": "i03",
      "stage": "05",
      "lane": "检查",
      "title": "线下检查并在 APP 提交首检",
      "touch": "APP / KFPS",
      "next": "更新首检工单状态",
      "detail": "按检查项执行，支持拍照 / 视频。",
      "trigger": "",
      "output": "首检结果",
      "confirm": "",
      "kind": "human",
      "seq": "05-04"
    },
    {
      "id": "i04",
      "stage": "05",
      "lane": "CKFM Web",
      "title": "更新首检任务状态",
      "touch": "CKFM Web",
      "next": "判断是否需要整改",
      "detail": "同步已完成、未完成、超时状态。",
      "trigger": "",
      "output": "首检状态",
      "confirm": "",
      "kind": "",
      "seq": "05-05"
    },
    {
      "id": "i05",
      "stage": "05",
      "lane": "CKFM Web",
      "title": "是否需要整改？",
      "touch": "CKFM Web",
      "next": "是→进入整改；否→记录完成结果",
      "detail": "根据首检不符合项判断是否进入整改闭环。",
      "trigger": "",
      "output": "整改判断",
      "confirm": "",
      "kind": "decision",
      "seq": "05-06"
    },
    {
      "id": "r01",
      "stage": "06",
      "lane": "站责",
      "title": "接收整改项并完成整改",
      "touch": "APP / KFPS",
      "next": "检查人复核",
      "detail": "整改照片必传。",
      "trigger": "首检存在不符合项",
      "output": "整改记录",
      "confirm": "",
      "kind": "human",
      "seq": "06-01"
    },
    {
      "id": "r02",
      "stage": "06",
      "lane": "检查",
      "title": "整改是否通过？",
      "touch": "APP / KFPS",
      "next": "是→关闭；否→再次整改",
      "detail": "检查人完成整改复核并作出通过 / 不通过判断。",
      "trigger": "",
      "output": "复核判断",
      "confirm": "",
      "kind": "decision",
      "seq": "06-02"
    },
    {
      "id": "r03",
      "stage": "06",
      "lane": "CKFM Web",
      "title": "记录整改与复核状态",
      "touch": "CKFM Web",
      "next": "发送首检结果 PDF",
      "detail": "沉淀检查、整改、复核记录。",
      "trigger": "",
      "output": "首检完成状态",
      "confirm": "",
      "kind": "",
      "seq": "06-03"
    },
    {
      "id": "r04",
      "stage": "06",
      "lane": "安全",
      "title": "接收首检结果 PDF",
      "touch": "Email / 通知",
      "next": "留档 / 关注",
      "detail": "收件人可配置。",
      "trigger": "",
      "output": "首检结果 PDF",
      "confirm": "",
      "kind": "",
      "seq": "06-04"
    },
    {
      "id": "m01",
      "stage": "07",
      "lane": "CKFM Web",
      "title": "创建月度检查 / 抽查任务",
      "touch": "CKFM Web",
      "next": "分配检查人",
      "detail": "授权用户选择站点和检查类型，系统带出站点负责人。",
      "trigger": "",
      "output": "月度 / 抽查工单",
      "confirm": "",
      "kind": "",
      "seq": "07-01"
    },
    {
      "id": "m02",
      "stage": "07",
      "lane": "检查",
      "title": "执行月度检查 / 抽查",
      "touch": "APP / KFPS",
      "next": "回写检查结果",
      "detail": "执行检查并记录异常整改。",
      "trigger": "",
      "output": "检查记录",
      "confirm": "",
      "kind": "human",
      "seq": "07-02"
    },
    {
      "id": "m03",
      "stage": "07",
      "lane": "工作台",
      "title": "汇总检查待办与异常",
      "touch": "工作台",
      "next": "进入对应检查任务",
      "detail": "按角色聚合任务。",
      "trigger": "",
      "output": "角色化任务入口",
      "confirm": "",
      "kind": "",
      "seq": "07-03"
    },
    {
      "id": "s01",
      "stage": "08",
      "lane": "主管",
      "title": "进入“站点管理”：查看 / 编辑站点",
      "touch": "CKFM Web",
      "next": "查看站点详情",
      "detail": "支持从左侧关注站点列表或地图站点图圈进入，作为查看和编辑站点的统一入口。",
      "trigger": "",
      "output": "详情入口",
      "confirm": "",
      "kind": "human",
      "seq": "08-01"
    },
    {
      "id": "s02",
      "stage": "08",
      "lane": "主管",
      "title": "按工作组查看站点数据",
      "touch": "CKFM Web",
      "next": "查看详情与 KPI",
      "detail": "支持切换特定工作组。",
      "trigger": "",
      "output": "工作组视图",
      "confirm": "",
      "kind": "human",
      "seq": "08-02"
    },
    {
      "id": "s03",
      "stage": "08",
      "lane": "CKFM Web",
      "title": "展示站点详情、核心 KPI 与附近项目",
      "touch": "CKFM Web",
      "next": "查看 / 编辑或进入合同管理",
      "detail": "包含站点类型、主管、驻站人数、合同到期日、月租金；5km 覆盖台数、3km 覆盖率、重合站点及附近不在保台数。",
      "trigger": "",
      "output": "站点详情",
      "confirm": "",
      "kind": "",
      "seq": "08-03"
    },
    {
      "id": "s04",
      "stage": "08",
      "lane": "主管",
      "title": "发现位置不准确并纠正坐标",
      "touch": "CKFM Web",
      "next": "保存站点档案",
      "detail": "主管调整站点地理位置。",
      "trigger": "",
      "output": "纠正后的坐标",
      "confirm": "",
      "kind": "human",
      "seq": "08-04"
    },
    {
      "id": "s05",
      "stage": "08",
      "lane": "站责",
      "title": "编辑站点基础信息",
      "touch": "CKFM Web",
      "next": "驻站人员增减",
      "detail": "修改所属区、站点类型、主管 ID、负责人、详细地址。",
      "trigger": "",
      "output": "基础信息",
      "confirm": "",
      "kind": "human",
      "seq": "08-05"
    },
    {
      "id": "s06",
      "stage": "08",
      "lane": "站责",
      "title": "调整驻站人员、覆盖项目与设备",
      "touch": "CKFM Web",
      "next": "判断是否已经下 PO",
      "detail": "按实际情况增删人员、调整覆盖项目、盘点灭火器 / 空调等设备。",
      "trigger": "",
      "output": "待保存变更",
      "confirm": "",
      "kind": "human",
      "seq": "08-06"
    },
    {
      "id": "s07",
      "stage": "08",
      "lane": "CKFM Web",
      "title": "已下 PO？",
      "touch": "CKFM Web",
      "next": "是→锁定信息；否→按权限修改",
      "detail": "判断 PO 状态并控制站点信息编辑权限。",
      "trigger": "",
      "output": "PO 编辑权限判断",
      "confirm": "PO 后编辑规则需业务确认",
      "kind": "decision",
      "seq": "08-07"
    },
    {
      "id": "s08",
      "stage": "08",
      "lane": "站责",
      "title": "保存站点档案",
      "touch": "CKFM Web",
      "next": "同步站点与合同信息",
      "detail": "保存修改后的档案。",
      "trigger": "",
      "output": "更新后的站点档案",
      "confirm": "",
      "kind": "human",
      "seq": "08-08"
    },
    {
      "id": "s09",
      "stage": "08",
      "lane": "CKFM Web",
      "title": "PO 后信息不可更改",
      "touch": "CKFM Web",
      "next": "同步站点与合同信息",
      "detail": "已下 PO 后，相关站点信息进入锁定状态。",
      "trigger": "",
      "output": "编辑限制",
      "confirm": "",
      "kind": "",
      "seq": "08-09"
    },
    {
      "id": "s10",
      "stage": "08",
      "lane": "CKFM Web",
      "title": "同步站点资料与合同信息",
      "touch": "CKFM Web",
      "next": "进入 09 合同管理",
      "detail": "将站点详情、合同到期日、月租金和 PO 状态同步给合同管理。",
      "trigger": "",
      "output": "合同管理入口",
      "confirm": "",
      "kind": "",
      "seq": "08-10"
    },
    {
      "id": "c01",
      "stage": "09",
      "lane": "Co-pilot",
      "title": "合同到期前 3 个月识别临期合同",
      "touch": "Co-pilot / CKFM Web",
      "next": "生成临期标签",
      "detail": "合同到期前 3 个月触发提醒。",
      "trigger": "合同临期",
      "output": "临期事件",
      "confirm": "",
      "kind": "",
      "seq": "09-01"
    },
    {
      "id": "c02",
      "stage": "09",
      "lane": "CKFM Web",
      "title": "生成“合同即将到期”标签",
      "touch": "CKFM Web",
      "next": "主管评估处理方式",
      "detail": "作为续约 / 取消入口提醒。",
      "trigger": "",
      "output": "临期标签",
      "confirm": "",
      "kind": "",
      "seq": "09-02"
    },
    {
      "id": "c03",
      "stage": "09",
      "lane": "主管",
      "title": "评估站点情况与处理方式",
      "touch": "CKFM Web / 工作台",
      "next": "续签或取消",
      "detail": "根据站点情况选择处理路径。",
      "trigger": "",
      "output": "处理决定",
      "confirm": "",
      "kind": "human",
      "seq": "09-03"
    },
    {
      "id": "c04",
      "stage": "09",
      "lane": "主管",
      "title": "发起续签流程",
      "touch": "CKFM Web / WFT 审批",
      "next": "最终确认",
      "detail": "续签路径。",
      "trigger": "",
      "output": "续签申请",
      "confirm": "",
      "kind": "human",
      "seq": "09-04"
    },
    {
      "id": "c05",
      "stage": "09",
      "lane": "主管",
      "title": "发起取消站点流程",
      "touch": "CKFM Web / WFT 审批",
      "next": "分公司保养经理确认",
      "detail": "取消路径。",
      "trigger": "",
      "output": "取消申请",
      "confirm": "",
      "kind": "human",
      "seq": "09-05"
    },
    {
      "id": "c06",
      "stage": "09",
      "lane": "经理",
      "title": "确认取消站点",
      "touch": "WFT 审批",
      "next": "判断是否需要修改材料",
      "detail": "分公司保养经理确认。",
      "trigger": "",
      "output": "确认结果",
      "confirm": "",
      "kind": "human",
      "seq": "09-06"
    },
    {
      "id": "c07",
      "stage": "09",
      "lane": "审批",
      "title": "判断是否需要修改材料",
      "touch": "WFT 审批",
      "next": "是→修改材料；否→最终确认",
      "detail": "取消站点流程中的条件判断。",
      "trigger": "",
      "output": "材料判断",
      "confirm": "判断规则与审批角色仍需确认",
      "kind": "decision",
      "seq": "09-07"
    },
    {
      "id": "c08",
      "stage": "09",
      "lane": "文员",
      "title": "KCC / GK 修改材料",
      "touch": "WFT 审批",
      "next": "最终确认",
      "detail": "当需要修改材料时，由维保工地效率专员 KCC / 总部维保运作支持主管 GK 修改。",
      "trigger": "",
      "output": "修改后的材料",
      "confirm": "",
      "kind": "human",
      "seq": "09-08"
    },
    {
      "id": "c09",
      "stage": "09",
      "lane": "审批",
      "title": "最终确认",
      "touch": "WFT 审批",
      "next": "续签 / 取消生效",
      "detail": "完成审批。",
      "trigger": "",
      "output": "审批结果",
      "confirm": "",
      "kind": "human",
      "seq": "09-09"
    },
    {
      "id": "w01",
      "stage": "10",
      "lane": "主管",
      "title": "评估撤站影响并提交撤站申请",
      "touch": "Co-pilot / CKFM Web",
      "next": "审批撤站申请",
      "detail": "查看受影响项目、人员和工单后确认申请。",
      "trigger": "",
      "output": "撤站申请",
      "confirm": "",
      "kind": "human",
      "seq": "10-01"
    },
    {
      "id": "w02",
      "stage": "10",
      "lane": "审批",
      "title": "审批撤站申请",
      "touch": "WFT 审批",
      "next": "通过→判断是否需要重新分配",
      "detail": "审批结果同步站点档案。",
      "trigger": "",
      "output": "撤站审批结果",
      "confirm": "",
      "kind": "human",
      "seq": "10-02"
    },
    {
      "id": "w03",
      "stage": "10",
      "lane": "Co-pilot",
      "title": "计算撤站影响并推荐项目分配",
      "touch": "Co-pilot",
      "next": "主管确认重新分配判断",
      "detail": "考虑站点分布、工作组负载、客户和技能约束。",
      "trigger": "",
      "output": "重分配建议",
      "confirm": "",
      "kind": "",
      "seq": "10-03"
    },
    {
      "id": "w04",
      "stage": "10",
      "lane": "主管",
      "title": "该站点是否需要重新分配？",
      "touch": "CKFM Web",
      "next": "是→确认待分配项目；否→不进行调整",
      "detail": "根据撤站影响评估判断是否需要重新分配项目和人员。",
      "trigger": "",
      "output": "重分配判断",
      "confirm": "",
      "kind": "decision",
      "seq": "10-04"
    },
    {
      "id": "w05",
      "stage": "10",
      "lane": "主管",
      "title": "不进行调整",
      "touch": "CKFM Web",
      "next": "结束撤站分配判断",
      "detail": "当前站点不需要重新分配。",
      "trigger": "",
      "output": "无需调整",
      "confirm": "",
      "kind": "human",
      "seq": "10-05"
    },
    {
      "id": "w06",
      "stage": "10",
      "lane": "主管",
      "title": "确认待分配项目与待调整人员",
      "touch": "CKFM Web",
      "next": "判断调整后负载是否合理",
      "detail": "确认需要重新分配的项目、人员和工作组。",
      "trigger": "",
      "output": "待调整清单",
      "confirm": "",
      "kind": "human",
      "seq": "10-06"
    },
    {
      "id": "w07",
      "stage": "10",
      "lane": "主管",
      "title": "调整后负载是否合理？",
      "touch": "Co-pilot / CKFM Web",
      "next": "是→确认分配方案；否→调整分配方案",
      "detail": "系统基于距离、负载、技能和客户约束重新评估。",
      "trigger": "",
      "output": "负载判断",
      "confirm": "",
      "kind": "decision",
      "seq": "10-07"
    },
    {
      "id": "w08",
      "stage": "10",
      "lane": "主管",
      "title": "调整项目分配方案",
      "touch": "CKFM Web",
      "next": "重新判断负载",
      "detail": "主管修改项目、人员和工作组分配。",
      "trigger": "",
      "output": "调整后的分配方案",
      "confirm": "",
      "kind": "human",
      "seq": "10-08"
    },
    {
      "id": "o01",
      "stage": "11",
      "lane": "经理",
      "title": "识别片区调整触发",
      "touch": "Co-pilot / CKFM Web",
      "next": "进入片区优化",
      "detail": "触发包括新建 / 迁站、丢保 / 未续签、跨组错位、员工变动、站点变化等。",
      "trigger": "",
      "output": "调整范围",
      "confirm": "",
      "kind": "human",
      "seq": "11-01"
    },
    {
      "id": "o02",
      "stage": "11",
      "lane": "主管",
      "title": "查看异常与受影响工作组",
      "touch": "工作台 / Co-pilot",
      "next": "选择手动调整或智能优化",
      "detail": "查看异常原因、受影响项目、人员和工作组。",
      "trigger": "",
      "output": "优化范围",
      "confirm": "",
      "kind": "human",
      "seq": "11-02"
    },
    {
      "id": "o03",
      "stage": "11",
      "lane": "Co-pilot",
      "title": "生成候选片区方案并对比前后指标",
      "touch": "Co-pilot",
      "next": "主管选择 / 调整",
      "detail": "考虑距离、人机比、负载、技能和客户约束；支持 2–3 个候选方案。",
      "trigger": "",
      "output": "候选优化方案",
      "confirm": "",
      "kind": "",
      "seq": "11-03"
    },
    {
      "id": "o04",
      "stage": "11",
      "lane": "CKFM Web",
      "title": "应用项目、人员与工作组关系调整",
      "touch": "CKFM Web",
      "next": "判断是否影响编排",
      "detail": "更新项目归属、人员关系、片区 / 站点关系。",
      "trigger": "",
      "output": "新的片区关系",
      "confirm": "",
      "kind": "",
      "seq": "11-04"
    },
    {
      "id": "g01",
      "stage": "12",
      "lane": "主管",
      "title": "查看未来 4 周任务与工作组负载",
      "touch": "CKFM Web / 工作台",
      "next": "进入智能编排",
      "detail": "片区或人员变化后检查编排影响。",
      "trigger": "",
      "output": "编排调整需求",
      "confirm": "",
      "kind": "human",
      "seq": "12-01"
    },
    {
      "id": "g02",
      "stage": "12",
      "lane": "Co-pilot",
      "title": "生成智能编排建议与冲突提示",
      "touch": "Co-pilot",
      "next": "主管确认发布",
      "detail": "给出任务、人员、时间建议；系统建议仅作预览 / 参考。",
      "trigger": "",
      "output": "编排方案",
      "confirm": "",
      "kind": "",
      "seq": "12-02"
    },
    {
      "id": "g03",
      "stage": "12",
      "lane": "主管",
      "title": "确认并发布编排方案",
      "touch": "CKFM Web",
      "next": "员工收到更新任务",
      "detail": "更新项目、人员与未来任务安排。",
      "trigger": "",
      "output": "发布后的计划",
      "confirm": "",
      "kind": "human",
      "seq": "12-03"
    },
    {
      "id": "t00",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "派单当天是否有两个以上任务？",
      "touch": "Co-pilot",
      "next": "是→工作组成员接收任务；否→进入无人接单处理",
      "detail": "系统根据当天任务数量判断是否需要进行多任务路径编排。",
      "trigger": "",
      "output": "任务数量判断",
      "confirm": "",
      "kind": "decision",
      "seq": "13-01"
    },
    {
      "id": "t01",
      "stage": "13",
      "lane": "员工",
      "title": "工作组成员接收任务并执行",
      "touch": "APP / KFPS",
      "next": "结合任务与位置优化当日路径",
      "detail": "走修实时接入，保养任务相对固定。",
      "trigger": "",
      "output": "实际执行数据",
      "confirm": "",
      "kind": "human",
      "seq": "13-02"
    },
    {
      "id": "t02",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "结合任务与位置优化当日路径",
      "touch": "Co-pilot",
      "next": "判断任务是否临时发生变化",
      "detail": "结合位置、剩余任务、负载和临时插单计算执行顺序。",
      "trigger": "",
      "output": "推荐路线",
      "confirm": "",
      "kind": "",
      "seq": "13-03"
    },
    {
      "id": "t03",
      "stage": "13",
      "lane": "主管",
      "title": "查看路线、完成时间与绕行情况",
      "touch": "CKFM Web",
      "next": "发现异常→诊断",
      "detail": "关注走修插单对当天计划的影响。",
      "trigger": "",
      "output": "运营监控",
      "confirm": "",
      "kind": "human",
      "seq": "13-04"
    },
    {
      "id": "t04",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "任务是否临时发生改变？",
      "touch": "Co-pilot",
      "next": "是→更新员工今日工作路线；否→查看执行情况",
      "detail": "接收临时插单、取消或任务变更事件后重新判断。",
      "trigger": "",
      "output": "临时变化判断",
      "confirm": "",
      "kind": "decision",
      "seq": "13-05"
    },
    {
      "id": "t05",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "更新员工今日工作路线",
      "touch": "Co-pilot",
      "next": "员工继续执行任务",
      "detail": "根据临时变化重新计算路线和任务顺序。",
      "trigger": "",
      "output": "更新后的路线",
      "confirm": "",
      "kind": "",
      "seq": "13-06"
    },
    {
      "id": "t06",
      "stage": "13",
      "lane": "主管",
      "title": "规定时间内无人接单，主管确认派单",
      "touch": "CKFM Web / 工作台",
      "next": "进入执行与路径监控",
      "detail": "超过规定时间无人接单时，由主管确认后续派单。",
      "trigger": "",
      "output": "人工确认派单",
      "confirm": "",
      "kind": "human",
      "seq": "13-07"
    },
    {
      "id": "d01",
      "stage": "14",
      "lane": "主管",
      "title": "查看异常员工 / 工作组并选择行动",
      "touch": "工作台 / Co-pilot",
      "next": "人员调整 / 片区优化 / 编排 / 路径优化",
      "detail": "例如连续两周通勤异常、负载异常等。",
      "trigger": "",
      "output": "优化行动",
      "confirm": "",
      "kind": "human",
      "seq": "14-01"
    },
    {
      "id": "d02",
      "stage": "14",
      "lane": "Co-pilot",
      "title": "分析历史轨迹与任务数据",
      "touch": "Co-pilot",
      "next": "生成异常原因与预计改善",
      "detail": "形成持续优化闭环。",
      "trigger": "",
      "output": "优化建议",
      "confirm": "",
      "kind": "",
      "seq": "14-02"
    },
    {
      "id": "d03",
      "stage": "14",
      "lane": "CKFM Web",
      "title": "沉淀站点、项目、人员、检查、合同、任务与路径数据",
      "touch": "CKFM Web",
      "next": "反馈至规划与优化",
      "detail": "作为后续判断与优化的数据基础。",
      "trigger": "",
      "output": "数据沉淀",
      "confirm": "",
      "kind": "",
      "seq": "14-03"
    },
    {
      "id": "d04",
      "stage": "14",
      "lane": "工作台",
      "title": "按角色汇总任务、提醒与异常",
      "touch": "工作台",
      "next": "进入对应业务模块",
      "detail": "工作台承担任务触达和入口，不替代具体业务模块。",
      "trigger": "",
      "output": "角色化任务入口",
      "confirm": "",
      "kind": "",
      "seq": "14-04"
    }
  ],
  "edges": [
    {
      "from": "p01",
      "to": "p02",
      "type": "human",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "p02",
      "to": "p03",
      "type": "human",
      "label": "",
      "toAnchor": "top",
      "toRatio": 0.5,
      "fromAnchor": "bottom",
      "fromRatio": 0.5
    },
    {
      "from": "p03",
      "to": "p07",
      "type": "human",
      "label": ""
    },
    {
      "from": "p07",
      "to": "p08",
      "type": "human",
      "label": "是"
    },
    {
      "from": "p07",
      "to": "p09",
      "type": "human",
      "label": "否"
    },
    {
      "from": "p11",
      "to": "p09",
      "fromAnchor": "top",
      "toAnchor": "bottom",
      "type": "human",
      "kind": "main",
      "label": "",
      "lineStyle": "solid",
      "strokeWidth": 2.5,
      "arrowStart": "arrow",
      "arrowEnd": "none",
      "arrowSize": 3
    },
    {
      "from": "a05",
      "to": "ap02",
      "type": "system",
      "label": "是",
      "fromAnchor": "right",
      "toAnchor": "top",
      "toRatio": 0.12
    },
    {
      "from": "a05",
      "to": "a07",
      "type": "human",
      "label": "否",
      "toAnchor": "top",
      "toRatio": 0.5,
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "segmentOffsets": {
        "1": -17
      }
    },
    {
      "from": "a07",
      "to": "a06",
      "type": "system",
      "label": ""
    },
    {
      "from": "ap03",
      "to": "ap06",
      "type": "human",
      "label": ""
    },
    {
      "from": "ap06",
      "to": "ap04",
      "type": "human",
      "label": "否",
      "toAnchor": "top",
      "toRatio": 0.5,
      "fromAnchor": "bottom",
      "fromRatio": 0.5
    },
    {
      "from": "b02",
      "to": "b03",
      "type": "human",
      "label": "",
      "toAnchor": "top",
      "toRatio": 0.5,
      "fromAnchor": "bottom",
      "fromRatio": 0.5
    },
    {
      "from": "b07",
      "to": "b08",
      "type": "human",
      "label": "是"
    },
    {
      "from": "b07",
      "to": "b09",
      "type": "human",
      "label": "否"
    },
    {
      "from": "b09",
      "to": "b07",
      "type": "loop",
      "label": ""
    },
    {
      "from": "b04",
      "to": "b05",
      "type": "system",
      "label": ""
    },
    {
      "from": "b06",
      "to": "i00",
      "type": "system",
      "label": ""
    },
    {
      "from": "i00",
      "to": "i01",
      "type": "human",
      "label": "是"
    },
    {
      "from": "i00",
      "to": "i02",
      "type": "system",
      "label": "否"
    },
    {
      "from": "i01",
      "to": "i02",
      "type": "system",
      "label": ""
    },
    {
      "from": "i02",
      "to": "i03",
      "type": "system",
      "label": ""
    },
    {
      "from": "i03",
      "to": "i04",
      "type": "system",
      "label": ""
    },
    {
      "from": "i04",
      "to": "i05",
      "type": "system",
      "label": ""
    },
    {
      "from": "i05",
      "to": "r01",
      "type": "human",
      "label": "是"
    },
    {
      "from": "i05",
      "to": "r03",
      "type": "system",
      "label": "否"
    },
    {
      "from": "r01",
      "to": "r02",
      "type": "human",
      "label": ""
    },
    {
      "from": "r02",
      "to": "r03",
      "type": "system",
      "label": "是"
    },
    {
      "from": "r02",
      "to": "r01",
      "type": "loop",
      "label": "否"
    },
    {
      "from": "r03",
      "to": "r04",
      "type": "system",
      "label": ""
    },
    {
      "from": "m01",
      "to": "m02",
      "type": "human",
      "label": ""
    },
    {
      "from": "m02",
      "to": "m03",
      "type": "system",
      "label": ""
    },
    {
      "from": "m03",
      "to": "s01",
      "type": "system",
      "label": ""
    },
    {
      "from": "s01",
      "to": "s03",
      "type": "system",
      "label": ""
    },
    {
      "from": "s02",
      "to": "s03",
      "type": "system",
      "label": ""
    },
    {
      "from": "s03",
      "to": "s04",
      "type": "human",
      "label": ""
    },
    {
      "from": "s03",
      "to": "s05",
      "type": "human",
      "label": ""
    },
    {
      "from": "s03",
      "to": "s10",
      "type": "system",
      "label": ""
    },
    {
      "from": "s04",
      "to": "s08",
      "type": "human",
      "label": ""
    },
    {
      "from": "s05",
      "to": "s06",
      "type": "human",
      "label": ""
    },
    {
      "from": "s06",
      "to": "s07",
      "type": "system",
      "label": ""
    },
    {
      "from": "s07",
      "to": "s09",
      "type": "human",
      "label": "是"
    },
    {
      "from": "s07",
      "to": "s06",
      "type": "human",
      "label": "否"
    },
    {
      "from": "s06",
      "to": "s08",
      "type": "human",
      "label": ""
    },
    {
      "from": "s08",
      "to": "s10",
      "type": "system",
      "label": ""
    },
    {
      "from": "s09",
      "to": "s10",
      "type": "system",
      "label": ""
    },
    {
      "from": "s10",
      "to": "c01",
      "type": "system",
      "label": ""
    },
    {
      "from": "c01",
      "to": "c02",
      "type": "system",
      "label": ""
    },
    {
      "from": "c02",
      "to": "c03",
      "type": "system",
      "label": ""
    },
    {
      "from": "c03",
      "to": "c04",
      "type": "human",
      "label": ""
    },
    {
      "from": "c03",
      "to": "c05",
      "type": "human",
      "label": ""
    },
    {
      "from": "c04",
      "to": "c09",
      "type": "system",
      "label": ""
    },
    {
      "from": "c05",
      "to": "c06",
      "type": "system",
      "label": ""
    },
    {
      "from": "c06",
      "to": "c07",
      "type": "human",
      "label": ""
    },
    {
      "from": "c07",
      "to": "c08",
      "type": "human",
      "label": "是"
    },
    {
      "from": "c07",
      "to": "c09",
      "type": "human",
      "label": "否"
    },
    {
      "from": "c08",
      "to": "c09",
      "type": "human",
      "label": ""
    },
    {
      "from": "c09",
      "to": "w01",
      "type": "system",
      "label": ""
    },
    {
      "from": "w01",
      "to": "w02",
      "type": "system",
      "label": ""
    },
    {
      "from": "w02",
      "to": "w03",
      "type": "system",
      "label": ""
    },
    {
      "from": "w03",
      "to": "w04",
      "type": "human",
      "label": ""
    },
    {
      "from": "w04",
      "to": "w06",
      "type": "human",
      "label": "是"
    },
    {
      "from": "w04",
      "to": "w05",
      "type": "human",
      "label": "否"
    },
    {
      "from": "w06",
      "to": "w07",
      "type": "system",
      "label": ""
    },
    {
      "from": "w07",
      "to": "o01",
      "type": "human",
      "label": "是"
    },
    {
      "from": "w07",
      "to": "w08",
      "type": "human",
      "label": "否"
    },
    {
      "from": "w08",
      "to": "w07",
      "type": "loop",
      "label": ""
    },
    {
      "from": "w03",
      "to": "o01",
      "type": "human",
      "label": ""
    },
    {
      "from": "o01",
      "to": "o02",
      "type": "human",
      "label": ""
    },
    {
      "from": "o02",
      "to": "o03",
      "type": "system",
      "label": ""
    },
    {
      "from": "o03",
      "to": "o04",
      "type": "system",
      "label": ""
    },
    {
      "from": "o04",
      "to": "g01",
      "type": "system",
      "label": ""
    },
    {
      "from": "g01",
      "to": "g02",
      "type": "system",
      "label": ""
    },
    {
      "from": "g02",
      "to": "g03",
      "type": "system",
      "label": ""
    },
    {
      "from": "g03",
      "to": "t00",
      "type": "system",
      "label": ""
    },
    {
      "from": "t00",
      "to": "t01",
      "type": "human",
      "label": "是"
    },
    {
      "from": "t00",
      "to": "t06",
      "type": "human",
      "label": "否"
    },
    {
      "from": "t01",
      "to": "t02",
      "type": "system",
      "label": ""
    },
    {
      "from": "t02",
      "to": "t04",
      "type": "system",
      "label": ""
    },
    {
      "from": "t04",
      "to": "t05",
      "type": "system",
      "label": "是"
    },
    {
      "from": "t04",
      "to": "t03",
      "type": "human",
      "label": "否"
    },
    {
      "from": "t05",
      "to": "t03",
      "type": "human",
      "label": ""
    },
    {
      "from": "t06",
      "to": "t03",
      "type": "human",
      "label": ""
    },
    {
      "from": "t03",
      "to": "d01",
      "type": "human",
      "label": ""
    },
    {
      "from": "d01",
      "to": "d02",
      "type": "system",
      "label": ""
    },
    {
      "from": "d02",
      "to": "o02",
      "type": "loop",
      "label": ""
    },
    {
      "from": "d02",
      "to": "g01",
      "type": "loop",
      "label": ""
    },
    {
      "from": "d03",
      "to": "d04",
      "type": "system",
      "label": ""
    },
    {
      "from": "p08",
      "to": "a01",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "top",
      "fromRatio": 0.28315275787965616,
      "toAnchor": "left",
      "toRatio": 0.7624890446976337,
      "segmentOffsets": {
        "1": 44,
        "2": -8
      }
    },
    {
      "from": "p01",
      "to": "a01",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "right",
      "fromRatio": 0.374250445135477,
      "toAnchor": "left",
      "toRatio": 0.3719863936087828
    },
    {
      "from": "a02",
      "to": "a04",
      "type": "human",
      "kind": "decision",
      "label": "收费",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.31695156695156695
    },
    {
      "from": "p11",
      "to": "p08",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "top",
      "fromRatio": 0.5,
      "toAnchor": "bottom",
      "toRatio": 0.3070541425557396,
      "segmentOffsets": {
        "1": 4
      }
    },
    {
      "from": "a01",
      "to": "a02",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "a02",
      "to": "custom-1790130559936-wmub7",
      "type": "human",
      "kind": "decision",
      "label": "免费",
      "fromAnchor": "right",
      "toAnchor": "top",
      "fromRatio": 0.5,
      "toRatio": 0.6529780982905983
    },
    {
      "from": "custom-1790130559936-wmub7",
      "to": "a05",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": 10
      }
    },
    {
      "from": "a04",
      "to": "a05",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": 10
      }
    },
    {
      "from": "a05",
      "to": "custom-1790131657719-vc4hv",
      "type": "human",
      "label": "否",
      "toAnchor": "top",
      "fromAnchor": "bottom",
      "segmentOffsets": {
        "1": -17
      }
    },
    {
      "from": "ap01",
      "to": "ap03",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "ap04",
      "to": "a01",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "right",
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": 8
      }
    },
    {
      "from": "ap06",
      "to": "custom-1790134714791-qckjo",
      "type": "human",
      "label": "是",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790134714791-qckjo",
      "to": "b01",
      "type": "system",
      "kind": "system",
      "label": "",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "left",
      "toRatio": 0.5
    },
    {
      "from": "b03",
      "to": "b04",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    }
  ],
  "stages": [
    [
      "01",
      "规划选址&模拟建站",
      "建设期"
    ],
    [
      "02",
      "建站 / 迁站申请",
      "建设期"
    ],
    [
      "03",
      "建站/迁站审批",
      "建设期"
    ],
    [
      "04",
      "建站配置 / PO",
      "建设期"
    ],
    [
      "05",
      "首检",
      "运营期"
    ],
    [
      "06",
      "整改与复核",
      "运营期"
    ],
    [
      "07",
      "月度检查 / 抽查",
      "运营期"
    ],
    [
      "08",
      "日常站点管理",
      "运营期"
    ],
    [
      "09",
      "合同管理",
      "运营期"
    ],
    [
      "10",
      "撤站",
      "变更期"
    ],
    [
      "11",
      "片区优化",
      "动态优化"
    ],
    [
      "12",
      "工作组编排",
      "动态优化"
    ],
    [
      "13",
      "任务路径优化",
      "动态优化"
    ],
    [
      "14",
      "异常诊断 / 持续优化",
      "动态优化"
    ]
  ],
  "headings": {
    "cornerTitle": "角色 / 系统",
    "cornerSub": "Grouped journey lanes"
  },
  "groups": []
};
