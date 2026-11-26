/* CKFM User Journey 数据文件：由页面保存生成，请勿手工改成非法 JSON。 */
window.CKFM_JOURNEY_DATA={
  "version": 6,
  "savedAt": "2026-10-09T08:41:44.238Z",
  "nodes": [
    {
      "id": "t01",
      "stage": "12",
      "lane": "员工",
      "title": "工作组成员接收任务并执行",
      "touch": "APP / KFPS",
      "next": "结合任务与位置优化当日路径",
      "detail": "走修实时接入，保养任务相对固定。",
      "trigger": "",
      "output": "实际执行数据",
      "confirm": "",
      "kind": "human",
      "seq": "12-01",
      "linkSystems": []
    },
    {
      "id": "o10",
      "stage": "12",
      "lane": "Co-pilot",
      "title": "重算人机比与覆盖，识别受影响的编排",
      "touch": "Co-pilot",
      "next": "提示进行智能编排",
      "detail": "重算人机比与覆盖范围，识别受影响的排班是否已有编排，并提示进行智能编排。",
      "trigger": "",
      "output": "指标与编排影响",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "12-02",
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "smart": true,
      "revised": true
    },
    {
      "id": "t08",
      "stage": "12",
      "lane": "Co-pilot",
      "title": "智能编排：保养任务就近安排、同一天任务安排合理",
      "touch": "Co-pilot",
      "next": "主管选择并应用编排",
      "detail": "优化员工的保养任务（就近安排、同一天的任务安排合理），也可据此做人员调整。",
      "trigger": "",
      "output": "智能编排方案",
      "confirm": "",
      "kind": "human",
      "seq": "12-03",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "smart": true,
      "revised": true,
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "t05",
      "stage": "12",
      "lane": "Co-pilot",
      "title": "提示员工员工保养编排已更新调整",
      "touch": "APP",
      "next": "员工继续执行任务",
      "detail": "根据临时变化重新计算路线和任务顺序。",
      "trigger": "",
      "output": "更新后的路线",
      "confirm": "",
      "kind": "human",
      "seq": "12-04",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790234358451-kru1i",
      "stage": "09",
      "lane": "站责",
      "title": "站点继续运营",
      "touch": "Co-pilot",
      "next": "重新判断负载",
      "detail": "主管修改项目、人员和工作组分配。",
      "trigger": "",
      "output": "调整后的分配方案",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "09-01"
    },
    {
      "id": "m01",
      "stage": "07",
      "lane": "文员",
      "title": "创建月度检查 / 抽查任务",
      "touch": "CKFM Web·首检工单管理",
      "next": "分配检查人",
      "detail": "授权用户选择站点和检查类型，系统带出站点负责人。",
      "trigger": "",
      "output": "月度 / 抽查工单",
      "confirm": "",
      "kind": "human",
      "seq": "07-01",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790152877566-r6dqw",
      "stage": "06",
      "lane": "默认分配角色上级",
      "title": "查看首检工单",
      "touch": "CKFM Web·首检工单",
      "next": "支持后续收费 / 免费及 KCC / GK 审批流转",
      "detail": "首检人员配置：\n根据站点类型自动指定执行人：\n保养站 / 值班室 → 负责工地主管\n仓库 → 保养经理",
      "trigger": "",
      "output": "",
      "confirm": "",
      "kind": "human",
      "advice": "",
      "linkNote": "",
      "linkSystems": [
        "r03"
      ],
      "tweak": "",
      "extra": "",
      "seq": "06-01"
    },
    {
      "id": "i05",
      "stage": "06",
      "lane": "主管",
      "title": "是否需要整改？",
      "touch": "CKFM Web",
      "next": "是→进入整改；否→记录完成结果",
      "detail": "根据首检不符合项判断是否进入整改闭环。",
      "trigger": "",
      "output": "整改判断",
      "confirm": "",
      "kind": "decision",
      "seq": "06-02",
      "linkSystems": []
    },
    {
      "id": "r01",
      "stage": "06",
      "lane": "检查",
      "title": "接收整改项并完成整改",
      "touch": "APP & 工作台",
      "next": "检查人复核",
      "detail": "按要求完成整改；上传整改照片（必填）",
      "trigger": "首检存在不符合项",
      "output": "整改记录",
      "confirm": "",
      "kind": "human",
      "seq": "06-03",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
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
      "seq": "06-04",
      "linkSystems": []
    },
    {
      "id": "custom-1790152030616-qxrmd",
      "stage": "05",
      "lane": "文员",
      "title": "配置首检默认角色&首检工单任务项",
      "touch": "CKFM Web·首检工单管理",
      "next": "支持后续收费 / 免费及 KCC / GK 审批流转",
      "detail": "首检人员配置：\n根据站点类型自动指定执行人：\n保养站 / 值班室 → 负责工地主管\n仓库 → 保养经理",
      "trigger": "",
      "output": "审批基础配置",
      "confirm": "",
      "kind": "human",
      "advice": "",
      "linkNote": "",
      "linkSystems": [],
      "seq": "05-01",
      "tweak": "",
      "extra": ""
    },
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
      "linkNote": "",
      "tweak": "",
      "linkSystems": [
        "p04"
      ]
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": true,
      "tweak": "",
      "extra": ""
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
      "linkNote": "",
      "linkSystems": [],
      "nextHidden": false,
      "smart": true,
      "revised": false,
      "tweak": "",
      "extra": ""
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
      "seq": "01-06",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": true,
      "extra": ""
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "tweak": "",
      "linkSystems": [
        "p10"
      ]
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
      "linkNote": "",
      "tweak": "",
      "linkSystems": [
        "p06"
      ]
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
      "linkNote": "",
      "linkSystems": []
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
      "seq": "02-02",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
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
      "seq": "02-05",
      "linkSystems": []
    },
    {
      "id": "a06",
      "stage": "02",
      "lane": "工作台",
      "title": "保存草稿后进入到后台记录【申请站点】-【待提交】，记录到工作台",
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
      "linkNote": "",
      "linkSystems": [],
      "extra": "",
      "nextHidden": false,
      "smart": false,
      "revised": true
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
    },
    {
      "id": "ap02",
      "stage": "03",
      "lane": "Email / 通知",
      "title": "按收费 / 免费、KCC / GK 配置触发不同审批链",
      "touch": "审批系统",
      "next": "多角色审批人处理",
      "detail": "系统按申请类型和后台配置流转。",
      "trigger": "",
      "output": "审批流程",
      "confirm": "业务审批流中的其他角色如何获取通知？",
      "kind": "human",
      "seq": "03-02",
      "advice": "",
      "linkNote": "",
      "linkSystems": [],
      "tweak": "",
      "extra": "",
      "nextHidden": false,
      "smart": false,
      "revised": false
    },
    {
      "id": "ap03",
      "stage": "03",
      "lane": "多角色审批流",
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
      "linkNote": "",
      "tweak": "",
      "extra": "",
      "linkSystems": [
        "ap02"
      ],
      "nextHidden": true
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
      "linkNote": "",
      "linkSystems": [
        "ap05"
      ]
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
      "linkNote": "",
      "extra": "",
      "linkSystems": [
        "ap05"
      ]
    },
    {
      "id": "custom-1790134714791-qckjo",
      "stage": "03",
      "lane": "主管",
      "title": "查看审批状态【审批通过】",
      "touch": "Co-pilot · 地图功能 · 申请单",
      "next": "",
      "detail": "",
      "trigger": "审批通过",
      "output": "重新提交申请",
      "confirm": "业务审批流通过后是否会自动触发：\n1.站点编号的生成\n2.生成首检工单",
      "kind": "human",
      "advice": "",
      "tweak": "",
      "linkNote": "",
      "extra": "",
      "seq": "03-06",
      "linkSystems": [
        "ap05",
        "b01",
        "b06"
      ]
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
      "linkNote": "",
      "extra": "",
      "linkSystems": []
    },
    {
      "id": "b01",
      "stage": "03",
      "lane": "Co-pilot",
      "title": "审批通过后自动创建站点编号与档案",
      "touch": "Co-pilot · 地图功能· 站点管理 · 站点档案",
      "next": "补充建站后资料",
      "detail": "审批通过后生成站点编号、站点状态和基础档案。",
      "trigger": "审批通过",
      "output": "站点编号与站点档案",
      "confirm": "审批通过后是否直接创建站点编号？",
      "kind": "system",
      "seq": "03-08",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": false
    },
    {
      "id": "b06",
      "stage": "03",
      "lane": "CKFM Web",
      "title": "审批通过后自动生成首检工单",
      "touch": "CKFM Web·首检工单",
      "next": "查看待首检工单",
      "detail": "首检触发依据为建站审批通过，不以 PO 完成为前提。",
      "trigger": "建站审批通过",
      "output": "首检工单",
      "confirm": "首检工单是否自动触发生成？是否需要等到建站完成后才触发首检，这个期间状态是否需要提示为“筹备中”——》“待首检”",
      "kind": "system",
      "seq": "03-09",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "nextHidden": false,
      "smart": false,
      "revised": false
    },
    {
      "id": "b04",
      "stage": "04",
      "lane": "文员",
      "title": "对审批通过的建站申请发起 PR 采购申请",
      "touch": "BPM",
      "next": "DOA 审批通过后线下签订合同",
      "detail": "分公司在 BPM 发起 PR 采购申请，走 DOA 审批链。此环节不填写供应商信息，供应商代码由采购在后续环节创建。随单附：建站申请表、三方比价、合同初稿。",
      "trigger": "",
      "output": "PR 采购申请单",
      "confirm": "",
      "kind": "human",
      "seq": "04-01",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "linkSystems": []
    },
    {
      "id": "custom-1790148285115-lgui3",
      "stage": "04",
      "lane": "审批",
      "title": "采购审批是否通过？",
      "touch": "DOA审批",
      "next": "是→同步通过结果；否→退回修改",
      "detail": "审批链完成后作出通过 / 拒绝判断。",
      "trigger": "",
      "output": "审批判断",
      "confirm": "",
      "kind": "decision",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "04-02",
      "linkSystems": [
        "ap05"
      ],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": ""
    },
    {
      "id": "b10",
      "stage": "04",
      "lane": "主管",
      "title": "线下签订合同",
      "touch": "线下",
      "next": "向总部提交供应商创建资料",
      "detail": "DOA 审批通过后，分公司与业主 / 供应商线下签订正式合同。",
      "trigger": "DOA 审批通过",
      "output": "已签署合同",
      "confirm": "",
      "kind": "human",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "04-03",
      "linkSystems": []
    },
    {
      "id": "b05",
      "stage": "04",
      "lane": "Co-pilot",
      "title": "DOA审批后回写状态",
      "touch": "Co-pilot · 地图功能 · 站点档案",
      "next": "通过→线下签订合同",
      "detail": "PR 采购申请按 DOA 层级流转审批，审批状态回写建站记录。",
      "trigger": "",
      "output": "DOA 审批结果",
      "confirm": "",
      "kind": "human",
      "seq": "04-04",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "linkSystems": []
    },
    {
      "id": "po01",
      "stage": "04B",
      "lane": "文员",
      "title": "上传供应商创建资料（总部管理员审核）",
      "touch": "BPM",
      "next": "采购审核并创建供应商代码",
      "detail": "分公司在 BPM 按 CHN FL Enable-CN TRD Creation 上传：供应商行为准则、房屋租赁合同、房产证明文件、身份证双面复印件、银行卡复印件，由总部管理员审核。",
      "trigger": "合同已签署",
      "output": "待审核的供应商资料",
      "confirm": "",
      "kind": "human",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "04B-01",
      "linkSystems": []
    },
    {
      "id": "po02",
      "stage": "04B",
      "lane": "采购",
      "title": "采购审核并创建供应商代码",
      "touch": "BPM",
      "next": "KBS 出 PO",
      "detail": "采购在 BPM 审核资料并创建供应商代码；供应商信息在此环节才正式落库。",
      "trigger": "",
      "output": "供应商代码",
      "confirm": "",
      "kind": "human",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "04B-02",
      "linkSystems": [
        "po03"
      ]
    },
    {
      "id": "po03",
      "stage": "04B",
      "lane": "Co-pilot",
      "title": "出 PO后，状态【已出PO】",
      "touch": "Co-pilot · 地图功能· 站点管理 · 站点档案",
      "next": "分公司 / AP 按 PO 请款",
      "detail": "供应商代码创建完成后由 KBS 出 PO。",
      "trigger": "供应商代码已创建",
      "output": "PO 单号",
      "confirm": "",
      "kind": "system",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "04B-03",
      "linkSystems": [],
      "nextHidden": false
    },
    {
      "id": "po04",
      "stage": "04B",
      "lane": "文员",
      "title": "根据 PO 请款",
      "touch": "Email / 通知",
      "next": "进入首检与运营环节",
      "detail": "分公司 / AP 依据 PO 线下发起请款。",
      "trigger": "PO 已出",
      "output": "请款单",
      "confirm": "",
      "kind": "human",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "04B-04",
      "linkSystems": []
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
      "seq": "05-02",
      "linkSystems": []
    },
    {
      "id": "i01",
      "stage": "05",
      "lane": "检查",
      "title": "选择 / 转派首检责任人",
      "touch": "APP & 工作台",
      "next": "进入待首检提醒",
      "detail": "保养站 / 值班室默认工地主管；仓库默认保养经理。",
      "trigger": "",
      "output": "首检执行人",
      "confirm": "",
      "kind": "human",
      "seq": "05-03",
      "linkSystems": [
        "i02"
      ],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "i02",
      "stage": "05",
      "lane": "CKFM Web",
      "title": "提醒对应角色“待首检”",
      "touch": "APP & 工作台",
      "next": "进入 APP 首检任务",
      "detail": "按责任人聚合待首检、未完成、超时任务。",
      "trigger": "",
      "output": "待办提醒",
      "confirm": "目前工单依然放在CKFM里",
      "kind": "human",
      "seq": "05-04",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "nextHidden": false,
      "smart": false,
      "revised": true
    },
    {
      "id": "i03",
      "stage": "05",
      "lane": "检查",
      "title": "线下检查并在 APP 提交首检工单",
      "touch": "APP",
      "next": "更新首检工单状态",
      "detail": "按检查项执行，支持拍照 / 视频。",
      "trigger": "",
      "output": "首检结果",
      "confirm": "",
      "kind": "human",
      "seq": "05-05",
      "linkSystems": [
        "i04"
      ],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "i04",
      "stage": "05",
      "lane": "CKFM Web",
      "title": "更新首检任务状态",
      "touch": "CKFM Web·首检工单",
      "next": "判断是否需要整改",
      "detail": "同步已完成、未完成、超时状态。",
      "trigger": "",
      "output": "首检状态",
      "confirm": "",
      "kind": "human",
      "seq": "05-06",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "r03",
      "stage": "06",
      "lane": "CKFM Web",
      "title": "记录整改与复核状态",
      "touch": "CKFM Web·首检工单",
      "next": "发送首检结果 PDF",
      "detail": "沉淀检查、整改、复核记录。",
      "trigger": "",
      "output": "首检完成状态",
      "confirm": "",
      "kind": "human",
      "seq": "06-05",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790560569110-zj2y5",
      "stage": "06",
      "lane": "CKFM Web",
      "title": "对应负责人员接收到整改信息通知",
      "touch": "APP & 工作台",
      "next": "",
      "detail": "沉淀检查、整改、复核记录。",
      "trigger": "",
      "output": "首检完成状态",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "06-06",
      "nextHidden": false,
      "smart": false,
      "revised": false
    },
    {
      "id": "custom-1790154574653-10rhd",
      "stage": "06",
      "lane": "CKFM Web",
      "title": "系统自动生成首检PDF，邮件发送安全官",
      "touch": "Email / 通知",
      "next": "发送首检结果 PDF",
      "detail": "系统自动生成首检PDF，邮件发送安全官",
      "trigger": "",
      "output": "首检完成状态",
      "confirm": "安全官的角色是什么？是否需配置",
      "kind": "human",
      "linkSystems": [],
      "seq": "06-07",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "nextHidden": false,
      "smart": false,
      "revised": false
    },
    {
      "id": "m02",
      "stage": "07",
      "lane": "检查",
      "title": "执行月度检查 / 抽查",
      "touch": "APP & 工作台",
      "next": "回写检查结果",
      "detail": "执行检查并记录异常整改。",
      "trigger": "",
      "output": "检查记录",
      "confirm": "",
      "kind": "human",
      "seq": "07-02",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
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
      "kind": "human",
      "seq": "07-03",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": true,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "s01",
      "stage": "08",
      "lane": "主管",
      "title": "进入【站点管理】或者点击地图任意站点查看站点详情信息",
      "touch": "Co-pilot · 地图功能",
      "next": "查看站点详情",
      "detail": "从左侧关注站点列表或地图站点详情进入。",
      "trigger": "",
      "output": "详情入口",
      "confirm": "",
      "kind": "human",
      "seq": "08-01",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "s02",
      "stage": "08",
      "lane": "主管",
      "title": "查看置顶工作组数据：在地图上切换【工作组】视角",
      "touch": "Co-pilot · 地图功能",
      "next": "",
      "detail": "详情面板，包含基础信息：显示站点类型、所属主管、驻住人数、合同到期日、月租金等\n核心KPI指标：5km覆盖台数、3km覆盖率、重合站点&台数&距离\n查看站点附近不在保台数",
      "trigger": "",
      "output": "工作组视图",
      "confirm": "",
      "kind": "human",
      "seq": "08-02",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "s03",
      "stage": "08",
      "lane": "Co-pilot",
      "title": "展示站点详情、核心 KPI 与附近项目",
      "touch": "Co-pilot",
      "next": "",
      "detail": "包含站点类型、主管、驻站人数、合同到期日、月租金；",
      "trigger": "",
      "output": "5km 覆盖台数、3km 覆盖率、重合站点及附近不在保台数。",
      "confirm": "",
      "kind": "human",
      "seq": "08-03",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "s04",
      "stage": "08",
      "lane": "主管",
      "title": "发现站点位置不准确并纠正坐标",
      "touch": "Co-pilot · 地图功能",
      "next": "保存站点档案",
      "detail": "主管调整站点地理位置。",
      "trigger": "",
      "output": "纠正后的坐标",
      "confirm": "",
      "kind": "human",
      "seq": "08-04",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "s05",
      "stage": "08",
      "lane": "主管",
      "title": "在【站点管理】或者【站点详情】编辑站点基础信息",
      "touch": "Co-pilot · 地图功能",
      "next": "",
      "detail": "1.基础信息：修改所属区、站点类型、主管ID、负责人、详细地址\n2.入驻人员（人力增减）：主管可以在“入驻人员”列表中进行手工增删。点击【添加人员】，搜索并调入；或勾选人员点击【批量删除】。\n3. 覆盖项目（项目增减）：在“覆盖项目”列表中，主管可以直接勾选需要调整的项目，点击【批量删除】将其移出该站点（或点击【添加项目】拉入新的）。\n4. 设备信息（资源盘点）：根据实际库存情况，调整灭火器、空调等设备的数量。",
      "trigger": "",
      "output": "基础信息",
      "confirm": "",
      "kind": "human",
      "seq": "08-05",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790227986805-rotq8",
      "stage": "08",
      "lane": "主管",
      "title": "维护员工的住址信息",
      "touch": "Co-pilot · 地图功能 · 站点档案",
      "next": "",
      "detail": "",
      "trigger": "",
      "output": "基础信息",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "08-06",
      "nextHidden": false,
      "smart": false,
      "revised": true
    },
    {
      "id": "s09",
      "stage": "08",
      "lane": "Co-pilot",
      "title": "申请站点信息提交：PO 后信息不可更改",
      "touch": "Co-pilot",
      "next": "同步站点与合同信息",
      "detail": "已下 PO 后，相关站点信息进入锁定状态。",
      "trigger": "",
      "output": "编辑限制",
      "confirm": "",
      "kind": "human",
      "seq": "08-07",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "s10",
      "stage": "08",
      "lane": "Co-pilot",
      "title": "同步站点资料、合同信息、PO状态、PR审批流程",
      "touch": "Co-pilot",
      "next": "进入 09 合同管理",
      "detail": "将站点详情、合同到期日、月租金和 PO 状态同步给合同管理。",
      "trigger": "",
      "output": "合同管理入口",
      "confirm": "",
      "kind": "human",
      "seq": "08-08",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "c01",
      "stage": "09",
      "lane": "Co-pilot",
      "title": "合同有效期到到期 前三个月 识别【即将到期合同】",
      "touch": "Co-pilot",
      "next": "生成临期标签",
      "detail": "合同到期前 3 个月触发提醒。",
      "trigger": "合同临期",
      "output": "临期事件",
      "confirm": "",
      "kind": "human",
      "seq": "09-02",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "c02",
      "stage": "09",
      "lane": "Co-pilot",
      "title": "生成“合同即将到期”标签",
      "touch": "Co-pilot",
      "next": "主管评估处理方式",
      "detail": "作为续约 / 取消入口提醒。",
      "trigger": "",
      "output": "临期标签",
      "confirm": "",
      "kind": "human",
      "seq": "09-03",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790232042655-qg54v",
      "stage": "09",
      "lane": "工作台",
      "title": "提醒主管处理临期合同，到期前 1 个月仍未处理则升级提醒经理",
      "touch": "工作台 / Co-pilot",
      "next": "主管评估处理方式",
      "detail": "",
      "trigger": "",
      "output": "临期标签",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "09-04",
      "smart": false,
      "revised": true
    },
    {
      "id": "custom-1790234260458-5kiyy",
      "stage": "09",
      "lane": "Co-pilot",
      "title": "续签生效，更新合同起止日期",
      "touch": "Co-pilot",
      "next": "",
      "detail": "同步站点资料与合同信息到co-pilot",
      "trigger": "",
      "output": "",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "09-05"
    },
    {
      "id": "c03",
      "stage": "09",
      "lane": "主管",
      "title": "评估站点情况与处理方式",
      "touch": "Co-pilot",
      "next": "续签或取消",
      "detail": "根据站点列表情况选择处理路径。",
      "trigger": "",
      "output": "处理决定",
      "confirm": "",
      "kind": "human",
      "seq": "09-06",
      "linkSystems": [
        "c01"
      ],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790228833724-hk7gb",
      "stage": "09",
      "lane": "审批",
      "title": "站点是否续签",
      "touch": "",
      "next": "",
      "detail": "取消站点流程中的条件判断。",
      "trigger": "",
      "output": "材料判断",
      "confirm": "判断规则与审批角色仍需确认",
      "kind": "decision",
      "linkSystems": [],
      "seq": "09-07",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "nextHidden": false
    },
    {
      "id": "c04",
      "stage": "09",
      "lane": "主管",
      "title": "发起续签流程，更新站点信息附件",
      "touch": "Co-pilot · 地图功能· 站点管理 · 站点档案",
      "next": "最终确认",
      "detail": "续签路径。",
      "trigger": "",
      "output": "续签申请",
      "confirm": "1.主管还是文员发起该流程？\n2.站点续签的流程是什么样子的，是否需要重新发起申请单，还是只需要补充材料进行审批",
      "kind": "human",
      "seq": "09-08",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "nextHidden": false
    },
    {
      "id": "c05",
      "stage": "09",
      "lane": "主管",
      "title": "发起取消站点流程",
      "touch": "Co-pilot · 地图功能 · 站点档案",
      "next": "",
      "detail": "在【站点详情】或者【站点管理】里都可以对站点发起取消操作流程",
      "trigger": "主管到期前主动发起取消站点\n系统合约到期时，自动判断取消站点",
      "output": "",
      "confirm": "取消站点的定义：\n1.取消这里的定义是什么？\n目前定义的是合约期内主管手动提前撤站或者到期后合同终止主动发起撤站流程",
      "kind": "human",
      "seq": "09-09",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "nextHidden": false
    },
    {
      "id": "custom-1790229446503-xghl6",
      "stage": "09",
      "lane": "审批",
      "title": "是否续签保持原站点不变",
      "touch": "",
      "next": "",
      "detail": "取消站点流程中的条件判断。",
      "trigger": "",
      "output": "材料判断",
      "confirm": "判断规则与审批角色仍需确认",
      "kind": "decision",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "09-10",
      "nextHidden": false
    },
    {
      "id": "custom-1790229536040-na3nu",
      "stage": "09",
      "lane": "主管",
      "title": "站点变更/迁移，发起迁站申请",
      "touch": "Co-pilot",
      "next": "判断是否需要修改材料",
      "detail": "主管点击迁移站点/模拟后，点击申请迁站，进入到迁站申请界面",
      "trigger": "判断是否已经取消当前站点，如果已经取消，直接触发迁站流程",
      "output": "",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "seq": "09-11",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "nextHidden": false
    },
    {
      "id": "c06",
      "stage": "09",
      "lane": "多角色审批流",
      "title": "审批续签流程",
      "touch": "CKFM审批角色",
      "next": "判断是否需要修改材料",
      "detail": "分公司保养经理确认。",
      "trigger": "",
      "output": "确认结果",
      "confirm": "",
      "kind": "human",
      "seq": "09-12",
      "linkSystems": [],
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "nextHidden": false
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
      "seq": "09-13",
      "linkSystems": []
    },
    {
      "id": "c08",
      "stage": "09",
      "lane": "文员",
      "title": "KCC / GK 修改材料",
      "touch": "Co-pilot",
      "next": "最终确认",
      "detail": "当需要修改材料时，由维保工地效率专员 KCC / 总部维保运作支持主管 GK 修改。",
      "trigger": "",
      "output": "修改后的材料",
      "confirm": "",
      "kind": "human",
      "seq": "09-14",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "c09",
      "stage": "09",
      "lane": "审批",
      "title": "最终确认",
      "touch": "审批系统",
      "next": "续签 / 取消生效",
      "detail": "系统显示完成审批，取消站点已生效",
      "trigger": "",
      "output": "审批结果",
      "confirm": "",
      "kind": "human",
      "seq": "09-15",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "w01",
      "stage": "10",
      "lane": "主管",
      "title": "填写撤站信息提交撤站申请",
      "touch": "Co-pilot",
      "next": "审批撤站申请",
      "detail": "查看受影响项目、人员和工单后确认申请。",
      "trigger": "",
      "output": "撤站申请",
      "confirm": "撤组的时候是否原保养站下的组人员自动解绑，还是需要指派给其他保养站，项目同理",
      "kind": "human",
      "seq": "10-01",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "w02",
      "stage": "10",
      "lane": "多角色审批流",
      "title": "审批撤站申请",
      "touch": "审批系统",
      "next": "通过→判断是否需要重新分配",
      "detail": "审批结果同步站点档案。",
      "trigger": "",
      "output": "撤站审批结果",
      "confirm": "",
      "kind": "human",
      "seq": "10-02",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790236080399-v8eb5",
      "stage": "10",
      "lane": "主管",
      "title": "*审批流程通过，主管对已撤站点重新调整项目人员分配",
      "touch": "Co-pilot",
      "next": "",
      "detail": "审批结果同步站点档案。",
      "trigger": "",
      "output": "撤站审批结果",
      "confirm": "",
      "kind": "human",
      "linkSystems": [
        "custom-1790236347866-rn8t3"
      ],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "10-03",
      "smart": false,
      "revised": true
    },
    {
      "id": "custom-1790236347866-rn8t3",
      "stage": "10",
      "lane": "Co-pilot",
      "title": "撤站审批通过后，站点档案状态变更【已撤站】& 显示按钮【调整】",
      "touch": "Co-pilot",
      "next": "",
      "detail": "考虑站点分布、工作组负载、客户和技能约束。",
      "trigger": "",
      "output": "重分配建议",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "seq": "10-04",
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790561058938-rcn4r",
      "stage": "10",
      "lane": "Co-pilot",
      "title": "显示站点【已撤站】，提示是否需要对项目人员作出相应的调整",
      "touch": "Co-pilot",
      "next": "",
      "detail": "",
      "trigger": "",
      "output": "",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "10-05",
      "smart": false,
      "revised": false
    },
    {
      "id": "w03",
      "stage": "10",
      "lane": "Co-pilot",
      "title": "计算撤站影响并推荐项目分配",
      "touch": "Co-pilot",
      "next": "主管确认重新分配判断",
      "detail": "考虑站点分布、工作组负载、客户和技能约束推荐最佳分配方案",
      "trigger": "",
      "output": "重分配建议",
      "confirm": "",
      "kind": "human",
      "seq": "10-06",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "smart": true,
      "revised": false
    },
    {
      "id": "w04",
      "stage": "10",
      "lane": "主管",
      "title": "该站点下受影响的人员和项目否需要重新调整？",
      "touch": "Co-pilot",
      "next": "是→确认待分配项目；否→不进行调整",
      "detail": "提示用户查看已撤展的工单申请，根据撤站影响评估判断是否需要重新分配项目和人员。",
      "trigger": "",
      "output": "重分配判断",
      "confirm": "",
      "kind": "decision",
      "seq": "10-07",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "w05",
      "stage": "10",
      "lane": "主管",
      "title": "不进行调整，原站点项目和人员保持不变",
      "touch": "Co-pilot",
      "next": "结束撤站分配判断",
      "detail": "当前站点不需要重新分配。",
      "trigger": "",
      "output": "无需调整",
      "confirm": "",
      "kind": "human",
      "seq": "10-08",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "w06",
      "stage": "10",
      "lane": "主管",
      "title": "确认待分配项目与待调整人员",
      "touch": "Co-pilot",
      "next": "判断调整后负载是否合理",
      "detail": "确认需要重新分配的项目、人员和工作组。",
      "trigger": "",
      "output": "待调整清单",
      "confirm": "",
      "kind": "human",
      "seq": "10-09",
      "linkSystems": [
        "w03"
      ],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "smart": false,
      "revised": true
    },
    {
      "id": "w07",
      "stage": "10",
      "lane": "主管",
      "title": "调整后人机比是否合理？",
      "touch": "Co-pilot",
      "next": "是→确认分配方案；否→调整分配方案",
      "detail": "系统基于距离、负载、技能和客户约束重新评估。",
      "trigger": "",
      "output": "负载判断",
      "confirm": "",
      "kind": "decision",
      "seq": "10-10",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "w08",
      "stage": "10",
      "lane": "主管",
      "title": "手动调整项目分配or 进入智能编排重新调整工单",
      "touch": "Co-pilot",
      "next": "重新判断负载",
      "detail": "主管修改项目、人员和工作组分配。",
      "trigger": "",
      "output": "调整后的分配方案",
      "confirm": "",
      "kind": "human",
      "seq": "10-11",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "smart": false,
      "revised": true
    },
    {
      "id": "o05",
      "stage": "11",
      "lane": "Co-pilot",
      "title": "识别业务数据变化",
      "touch": "Co-pilot",
      "next": "经理与主管看到关注标签",
      "detail": "系统识别项目与客户变化（新签、丢保、项目变更）以及人员变动、站点变化等，产生片区调整触发信号并打上原因标签。",
      "trigger": "S1 新签约 / 转续签｜S2 丢保 / 未续签｜S3 跨组重叠度高｜S4 员工离职 / 调动｜S5 建站 / 迁站 / 撤站",
      "output": "片区调整触发信号与原因标签",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "11-01",
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "smart": true,
      "revised": true
    },
    {
      "id": "o01",
      "stage": "11",
      "lane": "经理",
      "title": "进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组",
      "touch": "Co-pilot",
      "next": "",
      "detail": "",
      "trigger": "",
      "output": "标签如：【人机比过高/过低】",
      "confirm": "",
      "kind": "human",
      "seq": "11-02",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "coLane": "主管",
      "coTitle": "进入地图-【片区优化】界面，在【关注工作组】识别需要关注调整的工作组",
      "coTouch": "Co-pilot",
      "coDetail": ""
    },
    {
      "id": "o02",
      "stage": "11",
      "lane": "主管",
      "title": "查看异常与受影响PG/工作组",
      "touch": "维保资源优化地图、Co-pilot",
      "next": "选择手动调整或智能优化",
      "detail": "查看异常原因、受影响项目、人员和工作组。",
      "trigger": "",
      "output": "优化范围",
      "confirm": "",
      "kind": "human",
      "seq": "11-03",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": true,
      "coLane": "经理",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790563212837-wqy8p",
      "stage": "11",
      "lane": "主管",
      "title": "点击【手动调整】或者【一键优化】",
      "touch": "Co-pilot",
      "next": "选择手动调整或智能优化",
      "detail": "查看异常原因、受影响项目、人员和工作组。",
      "trigger": "",
      "output": "优化范围",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "seq": "11-04",
      "nextHidden": false,
      "smart": false,
      "revised": true,
      "coLane": "经理",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790564500693-4kskq",
      "stage": "11",
      "lane": "主管",
      "title": "查看调整建议，判断是否要进行调整",
      "touch": "Co-pilot",
      "next": "选择手动调整或智能优化",
      "detail": "查看异常原因、受影响项目、人员和工作组。",
      "trigger": "",
      "output": "优化范围",
      "confirm": "",
      "kind": "human",
      "linkSystems": [
        "o03"
      ],
      "nextHidden": false,
      "smart": false,
      "revised": true,
      "coLane": "经理",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "11-05"
    },
    {
      "id": "o07",
      "stage": "11",
      "lane": "主管",
      "title": "手动调整：修改项目归属与人员归属",
      "touch": "Co-pilot",
      "next": "查看调整前后对比",
      "detail": "适用于小范围的调整（比如人员流动、预期调配）：直接修改项目归属与人员归属。",
      "trigger": "",
      "output": "手动调整结果",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "11-06",
      "roles1": [
        "经理"
      ],
      "roles2": [
        "经理"
      ],
      "coLane": "主管",
      "coTitle": "一键优化：根据算法提示优化了哪些PG组和工作组，对指标的影响确认是否要一键调整",
      "coTouch": "",
      "coDetail": "",
      "revised": true,
      "smart": false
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
      "kind": "human",
      "seq": "11-07",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": true,
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "o08",
      "stage": "11",
      "lane": "Co-pilot",
      "title": "调整前后方案对比",
      "touch": "维保资源优化地图、Co-pilot",
      "next": "主管查看调整建议",
      "detail": "显示【智能方案预览面板】，列明「项目 A → 划分至 X 组」与人员变动，并给出优化前后的人机比预测（如从 2.5 降至 1.8，恢复正常）；地图上同时显示调整前后方案对比。",
      "trigger": "",
      "output": "调整前后对比结论",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "11-08",
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "smart": true,
      "revised": true
    },
    {
      "id": "o09",
      "stage": "11",
      "lane": "主管",
      "title": "确认方案并应用",
      "touch": "Co-pilot",
      "next": "系统应用调整",
      "detail": "主管确认最终方案并应用。",
      "trigger": "",
      "output": "已确认的方案",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "11-09",
      "coLane": "经理",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "revised": true,
      "smart": false
    },
    {
      "id": "g02",
      "stage": "11",
      "lane": "Co-pilot",
      "title": "生成智能编排建议与冲突提示",
      "touch": "Co-pilot",
      "next": "主管确认发布",
      "detail": "给出任务、人员、时间建议；系统建议仅作预览 / 参考。",
      "trigger": "",
      "output": "编排方案",
      "confirm": "",
      "kind": "",
      "seq": "11-10",
      "linkSystems": []
    },
    {
      "id": "custom-1790564626537-wsp65",
      "stage": "11",
      "lane": "主管",
      "title": "看到提示：对经过调整的项目重新进行智能编排调整",
      "touch": "Co-pilot",
      "next": "选择手动调整或智能优化",
      "detail": "",
      "trigger": "",
      "output": "",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": true,
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "11-11"
    },
    {
      "id": "g01",
      "stage": "12",
      "lane": "主管",
      "title": "查看未来 4 /8/13周任务与工作组负载",
      "touch": "Co-pilot 智能编排",
      "next": "进入智能编排",
      "detail": "片区或人员变化后检查编排影响。",
      "trigger": "",
      "output": "编排调整需求",
      "confirm": "",
      "kind": "human",
      "seq": "12-05",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790564894494-qoi4b",
      "stage": "12",
      "lane": "主管",
      "title": "调整编排方案，查看调整前和调整后的方案对比",
      "touch": "Co-pilot 智能编排",
      "next": "进入智能编排",
      "detail": "片区或人员变化后检查编排影响。",
      "trigger": "",
      "output": "编排调整需求",
      "confirm": "",
      "kind": "human",
      "linkSystems": [
        "o10"
      ],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "12-06"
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
      "seq": "12-07",
      "linkSystems": []
    },
    {
      "id": "d02",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "识别连续两周内员工通勤时长异常，分析历史轨迹与任务数据，展示标签（异常原因） 保养&走修集中派发 路线频繁折返 项目归属不合理...",
      "touch": "Co-pilot",
      "next": "生成异常原因与预计改善",
      "detail": "形成持续优化闭环。",
      "trigger": "场景2：保养 & 走修造成的持续性员工通勤路线异常（如项目之间的折返）｜场景3：因人力分配不均导致的通勤时长异常",
      "output": "优化建议",
      "confirm": "",
      "kind": "human",
      "seq": "13-01",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "d03",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "给【关注员工】列表 中打“异常”标记",
      "touch": "Co-pilot",
      "next": "反馈至规划与优化",
      "detail": "作为后续判断与优化的数据基础。",
      "trigger": "",
      "output": "数据沉淀",
      "confirm": "",
      "kind": "human",
      "seq": "13-02",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "d01",
      "stage": "13",
      "lane": "主管",
      "title": "在关注【工作组】内查看两周内的异常员工 / 工作组",
      "touch": "Co-pilot",
      "next": "人员调整 / 片区优化 / 编排 / 路径优化",
      "detail": "例如连续两周通勤异常、负载异常等。",
      "trigger": "",
      "output": "优化行动",
      "confirm": "",
      "kind": "human",
      "seq": "13-03",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "t03",
      "stage": "13",
      "lane": "主管",
      "title": "根据标签查看路线、完成时间与绕行情况，标签如【走修任务时长过高】、【保养任务过多】等归因标签",
      "touch": "Co-pilot",
      "next": "发现异常→诊断",
      "detail": "",
      "trigger": "",
      "output": "标签如【走修任务时长过高】、【保养任务过多】等归因标签",
      "confirm": "",
      "kind": "human",
      "seq": "13-04",
      "linkSystems": [],
      "nextHidden": false,
      "smart": false,
      "revised": false,
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "t04",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "根据员工的历史轨迹，提示可以进行简单优化的项目",
      "touch": "Co-pilot",
      "next": "主管明确问题并选待优化项目",
      "detail": "基于员工历史轨迹与任务数据，标出可以做简单优化的项目，供主管圈定范围。",
      "trigger": "",
      "output": "可优化项目提示",
      "confirm": "",
      "kind": "human",
      "seq": "13-05",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "smart": true,
      "revised": true
    },
    {
      "id": "t09",
      "stage": "13",
      "lane": "主管",
      "title": "明确问题，选择待优化的工作组",
      "touch": "Co-pilot",
      "next": "系统给出优化建议",
      "detail": "结合异常标签与轨迹提示，确认问题并勾选要优化的项目。",
      "trigger": "",
      "output": "待优化项目清单",
      "confirm": "",
      "kind": "human",
      "seq": "13-06",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "revised": true,
      "nextHidden": false,
      "smart": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "t06",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "优化建议：给出调整选项与智能推荐方案，并显示调整前后对比",
      "touch": "Co-pilot",
      "next": "主管判断并选择行动",
      "detail": "进入优化调整界面，提供四类选项：① 调整组内人员 ② 调配其他组人员支援 ③ 跨组调整 → 片区优化 ④ 调整入口 → 智能编排；基于上述流程给出智能推荐方案，并展示调整前 / 调整后的对比方案与预计的数据提升。",
      "trigger": "",
      "output": "优化建议与对比方案",
      "confirm": "",
      "kind": "human",
      "seq": "13-07",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "smart": true,
      "revised": true
    },
    {
      "id": "custom-1790573438843-hio5o",
      "stage": "13",
      "lane": "主管",
      "title": "判断并选择合适的行动",
      "touch": "Co-pilot",
      "next": "是→确认分配方案；否→调整分配方案",
      "detail": "系统基于距离、负载、技能和客户约束重新评估。",
      "trigger": "",
      "output": "负载判断",
      "confirm": "",
      "kind": "decision",
      "linkSystems": [],
      "nextHidden": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "13-08",
      "smart": false,
      "revised": false,
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": ""
    },
    {
      "id": "t11",
      "stage": "13",
      "lane": "主管",
      "title": "行动 1：调整组内人员",
      "touch": "Co-pilot",
      "next": "员工按调整后执行",
      "detail": "在组内重新分配人员，或申请其他工作组的人员支援。",
      "trigger": "",
      "output": "人员配置调整结果",
      "confirm": "",
      "kind": "human",
      "seq": "13-09",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "revised": true,
      "nextHidden": false,
      "smart": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "t07",
      "stage": "13",
      "lane": "Co-pilot",
      "title": "片区优化：算法算出最佳方案，将员工重新划分到更近的片区 / 工作组",
      "touch": "Co-pilot",
      "next": "主管确认并执行片区优化",
      "detail": "根据算法算出最佳方案：把员工重新划分，分配给距离更近的片区 / 工作组。",
      "trigger": "",
      "output": "片区划分方案",
      "confirm": "",
      "kind": "human",
      "seq": "13-10",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "smart": true,
      "revised": true
    },
    {
      "id": "t12",
      "stage": "13",
      "lane": "主管",
      "title": "行动2:调配其他组人员支援行动",
      "touch": "Co-pilot",
      "next": "员工按调整后执行",
      "detail": "确认并应用算法给出的片区 / 工作组重新划分方案。",
      "trigger": "",
      "output": "新的片区归属",
      "confirm": "",
      "kind": "human",
      "seq": "13-11",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "revised": true,
      "nextHidden": false,
      "smart": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "custom-1790573508481-3pzlp",
      "stage": "13",
      "lane": "主管",
      "title": "行动4：选择并应用智能编排",
      "touch": "Co-pilot",
      "next": "员工按调整后执行",
      "detail": "确认并应用算法给出的片区 / 工作组重新划分方案。",
      "trigger": "",
      "output": "新的片区归属",
      "confirm": "",
      "kind": "human",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "revised": true,
      "seq": "13-12",
      "nextHidden": false,
      "smart": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "t13",
      "stage": "13",
      "lane": "主管",
      "title": "行动3：进行片区优化",
      "touch": "Co-pilot",
      "next": "员工按调整后执行",
      "detail": "在推荐的编排方案中选择并应用。",
      "trigger": "",
      "output": "已应用的编排",
      "confirm": "",
      "kind": "human",
      "seq": "13-13",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "revised": true,
      "nextHidden": false,
      "smart": false,
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": ""
    },
    {
      "id": "t15",
      "stage": "13",
      "lane": "主管",
      "title": "持续跟踪优化后的提升效果",
      "touch": "Co-pilot",
      "next": "回到异常识别，形成闭环",
      "detail": "对比优化前后的通勤时长、绕行与负载指标，确认优化是否真的见效。",
      "trigger": "",
      "output": "优化效果结论",
      "confirm": "",
      "kind": "human",
      "seq": "13-14",
      "linkSystems": [],
      "roles1": [],
      "roles2": [],
      "coLane": "",
      "coTitle": "",
      "coTouch": "",
      "coDetail": "",
      "revised": true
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
      "toRatio": 0.12,
      "segmentOffsets": {
        "1": -8
      }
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
      "from": "b06",
      "to": "i00",
      "type": "system",
      "label": "",
      "fromAnchor": "right",
      "toAnchor": "left",
      "segmentOffsets": {
        "1": 8
      }
    },
    {
      "from": "i00",
      "to": "i01",
      "type": "human",
      "label": "是"
    },
    {
      "from": "i05",
      "to": "r01",
      "type": "human",
      "label": "是",
      "fromAnchor": "bottom",
      "toAnchor": "top",
      "segmentOffsets": {
        "1": -402
      },
      "toRatio": 0.5,
      "fromRatio": 0.5
    },
    {
      "from": "m01",
      "to": "m02",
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
      "from": "w07",
      "to": "o02",
      "fromAnchor": "right",
      "toAnchor": "left",
      "type": "human",
      "kind": "main",
      "label": "否",
      "lineStyle": "solid",
      "strokeWidth": 2.5,
      "arrowStart": "none",
      "arrowEnd": "arrow",
      "arrowSize": 2,
      "fromRatio": 0.5,
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": -11
      }
    },
    {
      "from": "w07",
      "to": "w08",
      "type": "human",
      "label": "是"
    },
    {
      "from": "w08",
      "to": "w07",
      "fromAnchor": "top",
      "toAnchor": "bottom",
      "type": "loop",
      "kind": "loop",
      "label": "",
      "lineStyle": "dashed",
      "strokeWidth": 1.5,
      "arrowStart": "arrow",
      "arrowEnd": "none",
      "arrowSize": 2.5,
      "fromRatio": 0.5,
      "toRatio": 0.5
    },
    {
      "from": "o01",
      "to": "o02",
      "type": "human",
      "label": "",
      "toAnchor": "top",
      "toRatio": 0.5,
      "fromAnchor": "bottom",
      "fromRatio": 0.5
    },
    {
      "from": "p08",
      "to": "a01",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "top",
      "fromRatio": 0.12,
      "toAnchor": "left",
      "toRatio": 0.7624890446976337,
      "segmentOffsets": {
        "1": 92,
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
        "1": -6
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
        "1": 17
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
      "from": "b10",
      "to": "po01",
      "type": "human",
      "kind": "main",
      "label": ""
    },
    {
      "from": "po01",
      "to": "po02",
      "type": "human",
      "kind": "main",
      "label": ""
    },
    {
      "from": "po02",
      "to": "po03",
      "type": "system",
      "kind": "system",
      "label": "",
      "fromAnchor": "right",
      "toAnchor": "right",
      "segmentOffsets": {
        "1": -8
      },
      "toRatio": 0.5,
      "fromRatio": 0.5
    },
    {
      "from": "b04",
      "to": "custom-1790148285115-lgui3",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790148285115-lgui3",
      "to": "b10",
      "type": "human",
      "kind": "decision",
      "label": "是",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790148285115-lgui3",
      "to": "b04",
      "type": "human",
      "kind": "decision",
      "label": "否",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "bottom",
      "toRatio": 0.8011608214447071
    },
    {
      "from": "po02",
      "to": "po04",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790134714791-qckjo",
      "to": "b04",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "left",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790152030616-qxrmd",
      "to": "i00",
      "type": "system",
      "kind": "system",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "i01",
      "to": "i03",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790152877566-r6dqw",
      "to": "i05",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "i03",
      "to": "custom-1790152877566-r6dqw",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "left",
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": -8
      }
    },
    {
      "from": "r01",
      "to": "r02",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "r02",
      "to": "r01",
      "type": "human",
      "kind": "decision",
      "label": "否",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "bottom",
      "toRatio": 0.21962357244249445
    },
    {
      "from": "r02",
      "to": "custom-1790154574653-10rhd",
      "type": "human",
      "kind": "decision",
      "label": "是",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "right",
      "toRatio": 0.5
    },
    {
      "from": "i05",
      "to": "custom-1790154574653-10rhd",
      "type": "human",
      "kind": "decision",
      "label": "是",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "right",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790228833724-hk7gb",
      "to": "c04",
      "type": "human",
      "kind": "decision",
      "label": "是",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.12
    },
    {
      "from": "custom-1790228833724-hk7gb",
      "to": "c05",
      "type": "human",
      "kind": "decision",
      "label": "否",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.7032689956089155
    },
    {
      "from": "c04",
      "to": "custom-1790229446503-xghl6",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": 14
      }
    },
    {
      "from": "custom-1790229446503-xghl6",
      "to": "c06",
      "type": "human",
      "kind": "main",
      "label": "是",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.16047870196183822
    },
    {
      "from": "custom-1790229446503-xghl6",
      "to": "custom-1790229536040-na3nu",
      "type": "human",
      "kind": "decision",
      "label": "否",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.7748854474603601
    },
    {
      "from": "c03",
      "to": "custom-1790228833724-hk7gb",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "c06",
      "to": "c07",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": -10
      }
    },
    {
      "from": "w01",
      "to": "w02",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "c05",
      "to": "w01",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "left",
      "toRatio": 0.5
    },
    {
      "from": "c09",
      "to": "custom-1790234358451-kru1i",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790229536040-na3nu",
      "to": "c06",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "right",
      "toRatio": 0.5
    },
    {
      "from": "w02",
      "to": "custom-1790236080399-v8eb5",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790236080399-v8eb5",
      "to": "w04",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "w07",
      "to": "w06",
      "type": "human",
      "kind": "auxiliary",
      "label": "不合理",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "bottom",
      "toRatio": 0.27719824498567336
    },
    {
      "from": "o02",
      "to": "custom-1790563212837-wqy8p",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "g01",
      "to": "custom-1790564894494-qoi4b",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790564894494-qoi4b",
      "to": "g03",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "o03",
      "to": "o08",
      "type": "system",
      "label": ""
    },
    {
      "from": "custom-1790563212837-wqy8p",
      "to": "custom-1790564500693-4kskq",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790564500693-4kskq",
      "to": "o07",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "o07",
      "to": "o09",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "o09",
      "to": "custom-1790564626537-wsp65",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790564626537-wsp65",
      "to": "custom-1790564894494-qoi4b",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "left",
      "toRatio": 0.5
    },
    {
      "from": "d01",
      "to": "t03",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "g03",
      "to": "t01",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "t01",
      "to": "d01",
      "type": "human",
      "kind": "decision",
      "label": "系统收集员工每日任务打卡路径",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "left",
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": -8
      }
    },
    {
      "from": "d02",
      "to": "d03",
      "type": "system",
      "label": ""
    },
    {
      "from": "t13",
      "to": "custom-1790564894494-qoi4b",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "right",
      "toRatio": 0.5,
      "segmentOffsets": {
        "1": 1
      }
    },
    {
      "from": "t03",
      "to": "t09",
      "type": "human",
      "kind": "main",
      "label": "",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790573438843-hio5o",
      "to": "t11",
      "type": "human",
      "kind": "decision",
      "label": "行动1",
      "fromAnchor": "left",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.12
    },
    {
      "from": "custom-1790573438843-hio5o",
      "to": "t12",
      "type": "human",
      "kind": "decision",
      "label": "行动2",
      "fromAnchor": "right",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.7571868297439163
    },
    {
      "from": "custom-1790573438843-hio5o",
      "to": "t13",
      "type": "human",
      "kind": "decision",
      "label": "行动3",
      "fromAnchor": "bottom",
      "fromRatio": 0.5,
      "toAnchor": "top",
      "toRatio": 0.5
    },
    {
      "from": "custom-1790573438843-hio5o",
      "to": "custom-1790573508481-3pzlp",
      "type": "human",
      "kind": "decision",
      "label": "行动4",
      "fromAnchor": "right",
      "toAnchor": "right",
      "toRatio": 0.5,
      "fromRatio": 0.5
    },
    {
      "from": "t09",
      "to": "custom-1790573438843-hio5o",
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
      "建站配置 / PO审批/合同签订",
      "建设期"
    ],
    [
      "04B",
      "供应商号码创建 / 出 PO",
      "建设期"
    ],
    [
      "05",
      "首检",
      "运营期",
      true
    ],
    [
      "06",
      "整改与复核",
      "运营期",
      true
    ],
    [
      "07",
      "月度检查 / 抽查",
      "运营期",
      true
    ],
    [
      "08",
      "站点信息维护管理",
      "运营期"
    ],
    [
      "09",
      "站点到期续签",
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
    ]
  ],
  "headings": {
    "cornerTitle": "角色/阶段",
    "cornerSub": "Grouped journey lanes"
  },
  "groups": [],
  "roles": [
    [
      "主管",
      "维保主管 / 工地主管"
    ],
    [
      "文员",
      "文员 / 运营支持"
    ],
    [
      "审批",
      "审批人"
    ],
    [
      "检查",
      "检查执行人"
    ],
    [
      "站责",
      "站点负责人"
    ],
    [
      "经理",
      "维保经理"
    ],
    [
      "员工",
      "维保员工"
    ],
    [
      "安全",
      "安全官"
    ],
    [
      "采购",
      "采购"
    ],
    [
      "多角色审批流",
      "多角色审批流"
    ],
    [
      "默认分配角色上级",
      "默认分配角色上级"
    ]
  ],
  "systems": [
    "工作台",
    "Co-pilot",
    "CKFM Web",
    "APP / KFPS",
    "WFT 审批",
    "Email / 通知",
    "审批系统"
  ],
  "laneGroups": [
    {
      "key": "management",
      "label": "管理决策",
      "sub": "主管 · 文员 · 审批人员 · 经理",
      "accent": "#1f5aa8",
      "lanes": [
        "主管",
        "文员",
        "审批",
        "经理",
        "采购",
        "多角色审批流",
        "默认分配角色上级"
      ]
    },
    {
      "key": "field",
      "label": "现场执行",
      "sub": "检查 · 站责 · 员工",
      "accent": "#b3541e",
      "lanes": [
        "检查",
        "站责",
        "员工",
        "安全"
      ]
    },
    {
      "key": "system",
      "label": "系统触点",
      "sub": "Co-pilot · CKFM · APP · 审批系统",
      "accent": "#0e8c9e",
      "lanes": [
        "工作台",
        "Co-pilot",
        "CKFM Web",
        "APP / KFPS",
        "WFT 审批",
        "Email / 通知",
        "审批系统"
      ]
    }
  ],
  "touchOptions": [
    "CKFM Web·首检工单",
    "APP & 工作台",
    "APP",
    "CKFM Web·首检工单管理",
    "C o",
    "Co-pilot 智能编排",
    "维保资源优化地图"
  ],
  "comments": [],
  "changeLog": [
    {
      "at": "2026-09-24T06:17:14.756Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-06 发起取消站点流程"
    },
    {
      "at": "2026-09-24T06:17:44.969Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-05 发起续签流程，更新站点信息附件"
    },
    {
      "at": "2026-09-24T06:18:12.372Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "是否续签保持原站点不变 → 站点变更/迁移，发起迁站申请：否"
    },
    {
      "at": "2026-09-24T06:18:24.401Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-09 站点变更/迁移，发起迁站申请"
    },
    {
      "at": "2026-09-24T06:19:23.052Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "发起取消站点流程 → 判断是否需要修改材料"
    },
    {
      "at": "2026-09-24T06:19:25.620Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "按照设定业务审批流和PO触发审批 → 判断是否需要修改材料（主流程）"
    },
    {
      "at": "2026-09-24T06:19:40.136Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "发起取消站点流程 → 按照设定业务审批流和PO触发审批（主流程）"
    },
    {
      "at": "2026-09-24T06:19:57.054Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-07 是否续签保持原站点不变"
    },
    {
      "at": "2026-09-24T06:20:36.102Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "站点变更/迁移，发起迁站申请 → 按照设定业务审批流和PO触发审批（主流程）"
    },
    {
      "at": "2026-09-24T06:21:06.835Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-11 KCC / GK 修改材料"
    },
    {
      "at": "2026-09-24T06:21:16.184Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-11 KCC / GK 修改材料"
    },
    {
      "at": "2026-09-24T06:21:41.708Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-12 最终确认"
    },
    {
      "at": "2026-09-24T06:22:03.618Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-04 站点是否续签"
    },
    {
      "at": "2026-09-24T06:22:26.603Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改线型",
      "detail": "发起续签流程，更新站点信息附件 → 是否续签保持原站点不变：主流程"
    },
    {
      "at": "2026-09-24T06:22:42.135Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "合同有效期到到期 前三个月 识别【即将到期合同】 → 生成“合同即将到期”标签"
    },
    {
      "at": "2026-09-24T06:24:07.870Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-12 最终确认"
    },
    {
      "at": "2026-09-24T06:24:27.085Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-02 生成“合同即将到期”标签"
    },
    {
      "at": "2026-09-24T06:25:49.916Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-06 发起取消站点流程"
    },
    {
      "at": "2026-09-24T06:28:33.679Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "移动节点",
      "detail": "按照设定业务审批流和PO触发审批 → 09 / 审批"
    },
    {
      "at": "2026-09-24T06:29:03.510Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-01 评估撤站影响并提交撤站申请"
    },
    {
      "at": "2026-09-24T06:29:21.028Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "评估撤站影响并提交撤站申请 → 审批撤站申请"
    },
    {
      "at": "2026-09-24T06:29:25.185Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "评估撤站影响并提交撤站申请 → 审批撤站申请（主流程）"
    },
    {
      "at": "2026-09-24T06:29:36.250Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-02 审批撤站申请"
    },
    {
      "at": "2026-09-24T06:29:45.368Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-02 审批撤站申请"
    },
    {
      "at": "2026-09-24T06:29:54.002Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-09 按照设定业务审批流和PO触发审批"
    },
    {
      "at": "2026-09-24T06:30:20.767Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "审批撤站申请 → 该站点是否需要重新分配？（主流程）"
    },
    {
      "at": "2026-09-24T06:31:28.316Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-04 该站点下受影响的人员和项目否需要重新调整？"
    },
    {
      "at": "2026-09-24T06:31:47.933Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-06 确认待分配项目与待调整人员"
    },
    {
      "at": "2026-09-24T06:31:57.141Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "计算撤站影响并推荐项目分配 → 该站点下受影响的人员和项目否需要重新调整？"
    },
    {
      "at": "2026-09-24T06:32:03.124Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "审批撤站申请 → 计算撤站影响并推荐项目分配"
    },
    {
      "at": "2026-09-24T06:32:09.352Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "计算撤站影响并推荐项目分配 → 识别片区调整触发"
    },
    {
      "at": "2026-09-24T06:32:36.084Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-05 不进行调整"
    },
    {
      "at": "2026-09-24T06:33:06.833Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-07 调整后人机比是否合理？"
    },
    {
      "at": "2026-09-24T06:33:18.070Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "调整后人机比是否合理？ → 识别片区调整触发：否"
    },
    {
      "at": "2026-09-24T06:33:20.370Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "调整后人机比是否合理？ → 调整项目分配方案：是"
    },
    {
      "at": "2026-09-24T06:34:09.226Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "按照设定业务审批流和PO触发审批 副本"
    },
    {
      "at": "2026-09-24T06:34:15.256Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "按照设定业务审批流和PO触发审批 副本"
    },
    {
      "at": "2026-09-24T06:34:18.858Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "移动节点",
      "detail": "按照设定业务审批流和PO触发审批 副本 → 10 / 多角色审批流"
    },
    {
      "at": "2026-09-24T06:34:20.993Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "移动节点",
      "detail": "按照设定业务审批流和PO触发审批 副本 → 10 / 多角色审批流"
    },
    {
      "at": "2026-09-24T06:34:23.137Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "发起取消站点流程 → 按照设定业务审批流和PO触发审批 副本"
    },
    {
      "at": "2026-09-24T06:34:25.458Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "站点变更/迁移，发起迁站申请 → 按照设定业务审批流和PO触发审批 副本"
    },
    {
      "at": "2026-09-24T06:34:32.878Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "审批撤站申请 → 该站点下受影响的人员和项目否需要重新调整？"
    },
    {
      "at": "2026-09-24T06:34:39.369Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "是否续签保持原站点不变 → 按照设定业务审批流和PO触发审批 副本"
    },
    {
      "at": "2026-09-24T06:34:41.353Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "审批撤站申请 → 按照设定业务审批流和PO触发审批 副本（主流程）"
    },
    {
      "at": "2026-09-24T06:35:08.898Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-04 按照设定业务审批流和PO触发审批"
    },
    {
      "at": "2026-09-24T06:35:31.667Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除节点",
      "detail": "10-04 按照设定业务审批流和PO触发审批"
    },
    {
      "at": "2026-09-24T06:35:35.398Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "审批撤站申请 → 该站点下受影响的人员和项目否需要重新调整？（主流程）"
    },
    {
      "at": "2026-09-24T06:35:50.615Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "审批撤站申请 副本"
    },
    {
      "at": "2026-09-24T06:35:54.281Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "评估撤站影响并提交撤站申请 → 审批撤站申请 副本"
    },
    {
      "at": "2026-09-24T06:35:56.633Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "审批撤站申请 → 审批撤站申请 副本（主流程）"
    },
    {
      "at": "2026-09-24T06:35:58.883Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "审批撤站申请 副本 → 该站点下受影响的人员和项目否需要重新调整？（主流程）"
    },
    {
      "at": "2026-09-24T06:36:56.550Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除节点",
      "detail": "10-03 审批撤站申请 副本"
    },
    {
      "at": "2026-09-24T06:37:24.100Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "审批撤站申请 → 该站点下受影响的人员和项目否需要重新调整？（主流程）"
    },
    {
      "at": "2026-09-24T06:40:42.656Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "生成“合同即将到期”标签 副本"
    },
    {
      "at": "2026-09-24T06:41:17.327Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-03 主管如果临期还不取消站点，提示用户发起取消站点操作"
    },
    {
      "at": "2026-09-24T06:55:32.044Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "发起取消站点流程 → 按照设定业务审批流和PO触发审批"
    },
    {
      "at": "2026-09-24T06:55:34.946Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "发起取消站点流程 → 评估撤站影响并提交撤站申请（主流程）"
    },
    {
      "at": "2026-09-24T06:57:26.412Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-08 调整项目分配方案"
    },
    {
      "at": "2026-09-24T06:59:06.200Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-06 发起续签流程，更新站点信息附件"
    },
    {
      "at": "2026-09-24T07:00:07.078Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-01 填写撤站信息提交撤站申请"
    },
    {
      "at": "2026-09-24T07:11:16.246Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "03-03 审批角色处理收费 / 免费站点审批链"
    },
    {
      "at": "2026-09-24T07:15:13.465Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起续签流程，更新站点信息附件：续签"
    },
    {
      "at": "2026-09-24T07:15:20.434Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起取消站点流程：不续签"
    },
    {
      "at": "2026-09-24T07:15:26.969Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起取消站点流程：不"
    },
    {
      "at": "2026-09-24T07:15:32.103Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起取消站点流程：否续签"
    },
    {
      "at": "2026-09-24T07:15:34.966Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起取消站点流程：否"
    },
    {
      "at": "2026-09-24T07:16:42.011Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-03 主管如果临期还不取消站点，提示用户发起取消站点操作"
    },
    {
      "at": "2026-09-24T07:16:56.292Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-03 提醒主管处理临期合同"
    },
    {
      "at": "2026-09-24T07:17:08.313Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-03 提醒主管处理临期合同"
    },
    {
      "at": "2026-09-24T07:17:40.460Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "提醒主管处理临期合同 副本"
    },
    {
      "at": "2026-09-24T07:18:57.742Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-04 续签生效，更新合同起止日期"
    },
    {
      "at": "2026-09-24T07:19:08.090Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "最终确认 副本"
    },
    {
      "at": "2026-09-24T07:19:18.453Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "调整项目分配方案 副本"
    },
    {
      "at": "2026-09-24T07:19:20.503Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "移动节点",
      "detail": "调整项目分配方案 副本 → 09 / 检查"
    },
    {
      "at": "2026-09-24T07:19:23.526Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "最终确认 → 调整项目分配方案 副本（主流程）"
    },
    {
      "at": "2026-09-24T07:19:43.744Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-01 站点继续运营"
    },
    {
      "at": "2026-09-24T07:20:01.377Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-01 站点继续运营"
    },
    {
      "at": "2026-09-24T07:20:19.310Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-01 站点继续运营"
    },
    {
      "at": "2026-09-24T07:20:48.679Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "调整后人机比是否合理？ → 站点继续运营"
    },
    {
      "at": "2026-09-24T07:21:53.378Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改线型",
      "detail": "是否续签保持原站点不变 → 按照设定业务审批流和PO触发审批：主流程"
    },
    {
      "at": "2026-09-24T07:22:07.750Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "是否续签保持原站点不变 → 按照设定业务审批流和PO触发审批：是"
    },
    {
      "at": "2026-09-24T07:22:28.925Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-12 审批续签流程"
    },
    {
      "at": "2026-09-24T07:22:37.216Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "站点变更/迁移，发起迁站申请 → 审批续签流程"
    },
    {
      "at": "2026-09-24T07:27:13.608Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-09 发起取消站点流程"
    },
    {
      "at": "2026-09-24T07:27:45.698Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-04 提醒主管处理临期合同，到期前 1 个月仍未处理则升级提醒经理"
    },
    {
      "at": "2026-09-24T07:28:23.944Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "站点变更/迁移，发起迁站申请 → 审批续签流程（主流程）"
    },
    {
      "at": "2026-09-24T07:34:13.827Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-04 提醒主管处理临期合同，到期前 1 个月仍未处理则升级提醒经理"
    },
    {
      "at": "2026-09-24T07:38:16.265Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起取消站点流程：不续签"
    },
    {
      "at": "2026-09-24T07:38:26.807Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起取消站点流程：（清空）"
    },
    {
      "at": "2026-09-24T07:38:28.881Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起续签流程，更新站点信息附件：是"
    },
    {
      "at": "2026-09-24T07:38:31.020Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改分支标签",
      "detail": "站点是否续签 → 发起取消站点流程：否"
    },
    {
      "at": "2026-09-24T07:40:45.873Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "04B-03 出 PO后，状态【已出PO】"
    },
    {
      "at": "2026-09-24T07:47:27.888Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-01 填写撤站信息提交撤站申请"
    },
    {
      "at": "2026-09-24T07:48:00.401Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "审批撤站申请 副本"
    },
    {
      "at": "2026-09-24T07:48:02.334Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "审批撤站申请 → 该站点下受影响的人员和项目否需要重新调整？"
    },
    {
      "at": "2026-09-24T07:48:05.713Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "删除连线",
      "detail": "填写撤站信息提交撤站申请 → 审批撤站申请 副本"
    },
    {
      "at": "2026-09-24T07:48:07.225Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "审批撤站申请 → 审批撤站申请 副本（主流程）"
    },
    {
      "at": "2026-09-24T07:48:58.687Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-03 审批撤站申请 副本"
    },
    {
      "at": "2026-09-24T07:49:12.624Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-03 审批撤站申请 副本"
    },
    {
      "at": "2026-09-24T07:49:19.307Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-03 审批撤站申请 副本"
    },
    {
      "at": "2026-09-24T07:49:26.807Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-03 审批流程通过，主管在【已撤站】档案内重新调整项目人员分配"
    },
    {
      "at": "2026-09-24T07:49:35.637Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "新增连线",
      "detail": "审批流程通过，主管在【已撤站】档案内重新调整项目人员分配 → 该站点下受影响的人员和项目否需要重新调整？（主流程）"
    },
    {
      "at": "2026-09-24T07:50:04.171Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-06 不进行调整，原站点项目和人员保持不变"
    },
    {
      "at": "2026-09-24T07:51:40.738Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-09 手动调整项目分配or 进入智能编排重新调整工单"
    },
    {
      "at": "2026-09-24T07:52:27.868Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "粘贴节点",
      "detail": "计算撤站影响并推荐项目分配 副本"
    },
    {
      "at": "2026-09-24T07:53:32.820Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-05 撤站审批通过后，站点档案状态变更【已撤站】& 显示按钮【调整】"
    },
    {
      "at": "2026-09-24T07:53:35.463Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "移动节点",
      "detail": "计算撤站影响并推荐项目分配 → 10 / Co-pilot"
    },
    {
      "at": "2026-09-24T07:54:01.544Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-05 计算撤站影响并推荐项目分配"
    },
    {
      "at": "2026-09-24T07:54:21.531Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-03 审批流程通过，主管在【已撤站】档案内重新调整项目人员分配"
    },
    {
      "at": "2026-09-24T07:54:37.788Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-03 审批流程通过，主管在【已撤站】档案内重新调整项目人员分配"
    },
    {
      "at": "2026-09-24T07:55:05.523Z",
      "who": "Elaine管理员",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-08 确认待分配项目与待调整人员"
    },
    {
      "at": "2026-09-28T01:26:04.311Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "10-03 审批流程通过，主管对已撤站点重新调整项目人员分配"
    },
    {
      "at": "2026-09-28T01:26:18.043Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "10-03 *审批流程通过，主管对已撤站点重新调整项目人员分配"
    },
    {
      "at": "2026-09-28T01:34:15.745Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "确认待分配项目与待调整人员 → 调整后人机比是否合理？"
    },
    {
      "at": "2026-09-28T01:34:22.949Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "调整后人机比是否合理？ → 确认待分配项目与待调整人员（主流程）"
    },
    {
      "at": "2026-09-28T01:34:24.964Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "调整后人机比是否合理？ → 确认待分配项目与待调整人员：判断连接线"
    },
    {
      "at": "2026-09-28T01:35:25.693Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "01-04 监测项目密度、通勤成本与服务覆盖，识别潜在建站 / 迁站需求，把候选区域、原因和关键指标推送给主管。"
    },
    {
      "at": "2026-09-28T01:35:30.048Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "01-04 监测项目密度、通勤成本与服务覆盖，识别潜在建站 / 迁站需求，把候选区域、原因和关键指标推送给主管。"
    },
    {
      "at": "2026-09-28T01:36:14.026Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "01-07 生成方案 B 并更新对比结果"
    },
    {
      "at": "2026-09-28T01:36:17.748Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "01-07 生成方案 B 并更新对比结果"
    },
    {
      "at": "2026-09-28T01:38:48.415Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "02-06 保存草稿后进入到后台记录【申请站点】-【待提交】，记录到工作台"
    },
    {
      "at": "2026-09-28T01:42:53.284Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "03-02 按收费 / 免费、KCC / GK 配置触发不同审批链"
    },
    {
      "at": "2026-09-28T01:43:30.185Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "03-08 审批通过后自动创建站点编号与档案"
    },
    {
      "at": "2026-09-28T01:45:00.419Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "03-09 审批通过后自动生成首检工单"
    },
    {
      "at": "2026-09-28T01:52:36.906Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "06-06 系统自动生成首检PDF，邮件发送安全官"
    },
    {
      "at": "2026-09-28T01:54:38.175Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改阶段表头",
      "detail": "05 → 05 · 首检｜新增流程标记：开"
    },
    {
      "at": "2026-09-28T01:54:42.508Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改阶段表头",
      "detail": "06 → 06 · 整改与复核｜新增流程标记：开"
    },
    {
      "at": "2026-09-28T01:54:45.625Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改阶段表头",
      "detail": "07 → 07 · 月度检查 / 抽查｜新增流程标记：开"
    },
    {
      "at": "2026-09-28T01:55:03.740Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "05-04 提醒对应角色“待首检”"
    },
    {
      "at": "2026-09-28T01:55:32.356Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "05-04 提醒对应角色“待首检”"
    },
    {
      "at": "2026-09-28T01:55:52.573Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "07-03 汇总检查待办与异常"
    },
    {
      "at": "2026-09-28T01:56:09.112Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "记录整改与复核状态 副本"
    },
    {
      "at": "2026-09-28T01:56:54.191Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "06-06 对应负责人员接收到整改信息通知"
    },
    {
      "at": "2026-09-28T01:57:08.894Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "06-06 对应负责人员接收到整改信息通知"
    },
    {
      "at": "2026-09-28T01:57:20.891Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "06-06 对应负责人员接收到整改信息通知"
    },
    {
      "at": "2026-09-28T01:58:00.627Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "08-06 维护员工的住址信息"
    },
    {
      "at": "2026-09-28T02:00:57.911Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "09-04 提醒主管处理临期合同，到期前 1 个月仍未处理则升级提醒经理"
    },
    {
      "at": "2026-09-28T02:03:26.328Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "10-03 *审批流程通过，主管对已撤站点重新调整项目人员分配"
    },
    {
      "at": "2026-09-28T02:03:36.177Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "10-08 确认待分配项目与待调整人员"
    },
    {
      "at": "2026-09-28T02:03:42.144Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "10-10 手动调整项目分配or 进入智能编排重新调整工单"
    },
    {
      "at": "2026-09-28T02:04:18.939Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "撤站审批通过后，站点档案状态变更【已撤站】& 显示按钮【调整】 副本"
    },
    {
      "at": "2026-09-28T02:05:32.960Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "10-05 显示站点【已撤站】，提示是否需要对项目人员作出相应的调整"
    },
    {
      "at": "2026-09-28T02:08:43.046Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "调整后人机比是否合理？ → 确认待分配项目与待调整人员：辅流程"
    },
    {
      "at": "2026-09-28T02:09:19.214Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改连线",
      "detail": "手动调整项目分配or 进入智能编排重新调整工单 → 调整后人机比是否合理？"
    },
    {
      "at": "2026-09-28T02:10:03.280Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "01-05 生成并展示模拟方案"
    },
    {
      "at": "2026-09-28T02:10:23.265Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "10-06 计算撤站影响并推荐项目分配"
    },
    {
      "at": "2026-09-28T02:11:52.915Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "调整后人机比是否合理？ → 查看异常与受影响工作组：主流程"
    },
    {
      "at": "2026-09-28T02:12:00.348Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改连线",
      "detail": "调整后人机比是否合理？ → 查看异常与受影响工作组"
    },
    {
      "at": "2026-09-28T02:16:12.964Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-01 进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组"
    },
    {
      "at": "2026-09-28T02:16:26.769Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "查看异常与受影响工作组 → 生成候选片区方案并对比前后指标"
    },
    {
      "at": "2026-09-28T02:16:34.669Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "分析历史轨迹与任务数据 → 查看异常与受影响工作组"
    },
    {
      "at": "2026-09-28T02:25:04.285Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分组栏",
      "detail": "system · 系统触点"
    },
    {
      "at": "2026-09-28T02:25:12.601Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分组栏",
      "detail": "field · 现场执行"
    },
    {
      "at": "2026-09-28T02:25:21.267Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分组栏",
      "detail": "management · 管理决策"
    },
    {
      "at": "2026-09-28T02:30:49.405Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-01 进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组"
    },
    {
      "at": "2026-09-28T02:31:38.421Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-01 进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组"
    },
    {
      "at": "2026-09-28T02:31:45.055Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-01 进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组"
    },
    {
      "at": "2026-09-28T02:31:52.154Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-01 进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组"
    },
    {
      "at": "2026-09-28T02:37:31.009Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-03 生成候选片区方案并对比前后指标"
    },
    {
      "at": "2026-09-28T02:40:12.839Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "查看异常与受影响工作组 副本"
    },
    {
      "at": "2026-09-28T02:40:18.813Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "调整后人机比是否合理？ → 查看异常与受影响工作组 副本"
    },
    {
      "at": "2026-09-28T02:40:20.979Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组 → 查看异常与受影响工作组 副本"
    },
    {
      "at": "2026-09-28T02:44:55.094Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-03 点击【手动调整】或者【一键优化】"
    },
    {
      "at": "2026-09-28T02:45:10.146Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-02 查看异常与受影响工作组"
    },
    {
      "at": "2026-09-28T02:45:14.444Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "查看异常与受影响工作组 → 点击【手动调整】或者【一键优化】（主流程）"
    },
    {
      "at": "2026-09-28T02:45:24.779Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-03 点击【手动调整】或者【一键优化】"
    },
    {
      "at": "2026-09-28T02:49:51.797Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-02 查看异常与受影响工作组"
    },
    {
      "at": "2026-09-28T02:54:32.433Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-02 查看异常与受影响工作组"
    },
    {
      "at": "2026-09-28T02:54:47.281Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-02 查看异常与受影响PG/工作组"
    },
    {
      "at": "2026-09-28T02:55:12.099Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-03 点击【手动调整】或者【一键优化】"
    },
    {
      "at": "2026-09-28T02:56:17.917Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-03 点击【手动调整】或者【一键优化】"
    },
    {
      "at": "2026-09-28T02:59:44.119Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "12-01 查看未来 4 周任务与工作组负载"
    },
    {
      "at": "2026-09-28T03:00:15.752Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-02 查看异常与受影响PG/工作组"
    },
    {
      "at": "2026-09-28T03:00:48.085Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-02 查看异常与受影响PG/工作组"
    },
    {
      "at": "2026-09-28T03:01:37.307Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "查看异常与受影响PG/工作组 副本"
    },
    {
      "at": "2026-09-28T03:01:40.695Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "点击【手动调整】或者【一键优化】 副本"
    },
    {
      "at": "2026-09-28T03:01:43.055Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "查看异常与受影响PG/工作组 → 点击【手动调整】或者【一键优化】 副本"
    },
    {
      "at": "2026-09-28T03:01:44.841Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "点击【手动调整】或者【一键优化】 → 点击【手动调整】或者【一键优化】 副本（主流程）"
    },
    {
      "at": "2026-09-28T03:02:05.301Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-04 查看调整建议，判断是否要进行调整"
    },
    {
      "at": "2026-09-28T03:02:18.435Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-04 查看调整建议，判断是否要进行调整"
    },
    {
      "at": "2026-09-28T03:02:30.852Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-01 进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组"
    },
    {
      "at": "2026-09-28T03:02:37.004Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-04 查看调整建议，判断是否要进行调整"
    },
    {
      "at": "2026-09-28T03:02:46.269Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-02 查看异常与受影响PG/工作组"
    },
    {
      "at": "2026-09-28T03:03:01.155Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "应用项目、人员与工作组关系调整 → 查看未来 4 周任务与工作组负载"
    },
    {
      "at": "2026-09-28T03:03:46.538Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "查看调整建议，判断是否要进行调整 副本"
    },
    {
      "at": "2026-09-28T03:04:40.480Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-05 对经过调整的项目重新进行智能编排调整"
    },
    {
      "at": "2026-09-28T03:04:43.503Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "点击【手动调整】或者【一键优化】 → 对经过调整的项目重新进行智能编排调整"
    },
    {
      "at": "2026-09-28T03:04:46.203Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "查看调整建议，判断是否要进行调整 → 对经过调整的项目重新进行智能编排调整（主流程）"
    },
    {
      "at": "2026-09-28T03:04:48.673Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-04 查看调整建议，判断是否要进行调整"
    },
    {
      "at": "2026-09-28T03:04:54.501Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-03 点击【手动调整】或者【一键优化】"
    },
    {
      "at": "2026-09-28T03:05:10.925Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "生成候选片区方案并对比前后指标 → 应用项目、人员与工作组关系调整"
    },
    {
      "at": "2026-09-28T03:05:22.201Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "对经过调整的项目重新进行智能编排调整 → 查看未来 4 周任务与工作组负载（主流程）"
    },
    {
      "at": "2026-09-28T03:05:27.173Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "生成智能编排建议与冲突提示 → 确认并发布编排方案"
    },
    {
      "at": "2026-09-28T03:05:53.968Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "生成智能编排建议与冲突提示 → 11 / Co-pilot"
    },
    {
      "at": "2026-09-28T03:06:07.914Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "确认并发布编排方案 → 派单当天是否有两个以上任务？"
    },
    {
      "at": "2026-09-28T03:08:14.496Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "查看未来 4 周任务与工作组负载 副本"
    },
    {
      "at": "2026-09-28T03:08:22.582Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "对经过调整的项目重新进行智能编排调整 → 确认并发布编排方案"
    },
    {
      "at": "2026-09-28T03:08:42.254Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "12-02 调整编排方案"
    },
    {
      "at": "2026-09-28T03:08:44.820Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "查看未来 4 周任务与工作组负载 → 调整编排方案（主流程）"
    },
    {
      "at": "2026-09-28T03:08:57.057Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "12-01 查看未来 4 /8/13周任务与工作组负载"
    },
    {
      "at": "2026-09-28T03:09:00.721Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "调整编排方案 → 确认并发布编排方案（主流程）"
    },
    {
      "at": "2026-09-28T03:09:01.450Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "调整编排方案 → 确认并发布编排方案：系统连接线"
    },
    {
      "at": "2026-09-28T03:09:03.273Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "调整编排方案 → 确认并发布编排方案：主流程"
    },
    {
      "at": "2026-09-28T03:09:37.488Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "12-02 调整编排方案，查看调整前和调整后的方案对比"
    },
    {
      "at": "2026-09-28T03:09:45.741Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "分析历史轨迹与任务数据 → 调整编排方案，查看调整前和调整后的方案对比"
    },
    {
      "at": "2026-09-28T03:09:47.525Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "分析历史轨迹与任务数据 → 查看未来 4 /8/13周任务与工作组负载"
    },
    {
      "at": "2026-09-28T03:10:32.117Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "规定时间内无人接单，主管确认派单 → 查看路线、完成时间与绕行情况"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 识别业务数据变化"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 项目列表与地图联动显示"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 手动调整：修改项目归属与人员归属"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 调整前后方案对比：人机比预测与地图对照"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 确认方案并应用"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 重算人机比与覆盖，识别受影响的编排"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "11-03→11-04"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "11-04→11-05"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o05→o01"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o05→o06"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o06→o02"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "custom-1790563212837-wqy8p→o07 「手动调整」"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "custom-1790563212837-wqy8p→o03 「一键优化」"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o07→o08"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o03→o08"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o08→custom-1790564500693-4kskq"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "custom-1790564500693-4kskq→o09"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o09→o04"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o04→o10"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o10→custom-1790564626537-wsp65"
    },
    {
      "at": "2026-09-28T03:19:34.335Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "结构调整",
      "detail": "阶段 11 按业务图补齐 Stage1–4 的缺口：新增 6 个节点，并把原本孤立的「生成候选片区方案」「应用项目人员与工作组关系」接入主链"
    },
    {
      "at": "2026-09-28T03:20:49.826Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-06 手动调整：修改项目归属与人员归属"
    },
    {
      "at": "2026-09-28T03:21:17.696Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "重算人机比与覆盖，识别受影响的编排 → 12 / Co-pilot"
    },
    {
      "at": "2026-09-28T03:21:19.303Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "生成智能编排建议与冲突提示 → 11 / Co-pilot"
    },
    {
      "at": "2026-09-28T03:21:21.997Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "应用项目、人员与工作组关系调整 → 重算人机比与覆盖，识别受影响的编排"
    },
    {
      "at": "2026-09-28T03:21:23.572Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "确认方案并应用 → 应用项目、人员与工作组关系调整"
    },
    {
      "at": "2026-09-28T03:21:24.628Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "调整前后方案对比：人机比预测与地图对照 → 查看调整建议，判断是否要进行调整"
    },
    {
      "at": "2026-09-28T03:21:25.454Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "手动调整：修改项目归属与人员归属 → 调整前后方案对比：人机比预测与地图对照"
    },
    {
      "at": "2026-09-28T03:21:26.230Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "点击【手动调整】或者【一键优化】 → 生成候选片区方案并对比前后指标"
    },
    {
      "at": "2026-09-28T03:21:27.427Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "项目列表与地图联动显示 → 查看异常与受影响PG/工作组"
    },
    {
      "at": "2026-09-28T03:21:28.251Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "识别业务数据变化 → 进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组"
    },
    {
      "at": "2026-09-28T03:21:29.101Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "查看未来 4 /8/13周任务与工作组负载 → 生成智能编排建议与冲突提示"
    },
    {
      "at": "2026-09-28T03:21:34.208Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-01 识别业务数据变化"
    },
    {
      "at": "2026-09-28T03:21:44.845Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "11-03 项目列表与地图联动显示"
    },
    {
      "at": "2026-09-28T03:22:09.210Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-07 调整前后方案对比"
    },
    {
      "at": "2026-09-28T03:22:15.162Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "11-10 应用项目、人员与工作组关系调整"
    },
    {
      "at": "2026-09-28T03:25:13.680Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改阶段表头",
      "detail": "11 → 11 · 片区优化｜新增流程标记：开"
    },
    {
      "at": "2026-09-28T03:25:38.030Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "点击【手动调整】或者【一键优化】 → 手动调整：修改项目归属与人员归属：（清空）"
    },
    {
      "at": "2026-09-28T03:26:28.721Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "查看调整建议，判断是否要进行调整 → 11 / 主管"
    },
    {
      "at": "2026-09-28T03:26:46.911Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "查看调整建议，判断是否要进行调整 → 确认方案并应用"
    },
    {
      "at": "2026-09-28T03:26:48.014Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "对经过调整的项目重新进行智能编排调整 → 查看未来 4 /8/13周任务与工作组负载"
    },
    {
      "at": "2026-09-28T03:26:49.173Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "点击【手动调整】或者【一键优化】 → 手动调整：修改项目归属与人员归属"
    },
    {
      "at": "2026-09-28T03:26:54.285Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "重算人机比与覆盖，识别受影响的编排 → 对经过调整的项目重新进行智能编排调整"
    },
    {
      "at": "2026-09-28T03:27:11.363Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-06 手动调整：修改项目归属与人员归属"
    },
    {
      "at": "2026-09-28T03:27:24.180Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-04 点击【手动调整】或者【一键优化】"
    },
    {
      "at": "2026-09-28T03:27:40.913Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-09 确认方案并应用"
    },
    {
      "at": "2026-09-28T03:27:46.499Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "点击【手动调整】或者【一键优化】 → 查看调整建议，判断是否要进行调整（主流程）"
    },
    {
      "at": "2026-09-28T03:27:49.013Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "查看调整建议，判断是否要进行调整 → 手动调整：修改项目归属与人员归属（主流程）"
    },
    {
      "at": "2026-09-28T03:27:52.180Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "手动调整：修改项目归属与人员归属 → 确认方案并应用（主流程）"
    },
    {
      "at": "2026-09-28T03:27:53.913Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "确认方案并应用 → 对经过调整的项目重新进行智能编排调整（主流程）"
    },
    {
      "at": "2026-09-28T03:28:06.354Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-09 确认方案并应用"
    },
    {
      "at": "2026-09-28T03:28:30.531Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-05 查看调整建议，判断是否要进行调整"
    },
    {
      "at": "2026-09-28T03:28:34.999Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-04 点击【手动调整】或者【一键优化】"
    },
    {
      "at": "2026-09-28T03:30:40.546Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-06 手动调整：修改项目归属与人员归属"
    },
    {
      "at": "2026-09-28T03:30:48.631Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-06 手动调整：修改项目归属与人员归属"
    },
    {
      "at": "2026-09-28T03:31:03.230Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-06 手动调整：修改项目归属与人员归属"
    },
    {
      "at": "2026-09-28T03:31:54.715Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-02 进入地图-【片区优化】界面，在【关注PG组】识别需要关注调整的PG组"
    },
    {
      "at": "2026-09-28T03:32:52.383Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "12-03 调整编排方案，查看调整前和调整后的方案对比"
    },
    {
      "at": "2026-09-28T03:35:56.932Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-11 看到提示：对经过调整的项目重新进行智能编排调整"
    },
    {
      "at": "2026-09-28T03:36:17.099Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "看到提示：对经过调整的项目重新进行智能编排调整 → 调整编排方案，查看调整前和调整后的方案对比（主流程）"
    },
    {
      "at": "2026-09-28T03:36:39.458Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "查看异常员工 / 工作组并选择行动 → 13 / 主管"
    },
    {
      "at": "2026-09-28T03:36:41.451Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "查看异常员工 / 工作组并选择行动 → 分析历史轨迹与任务数据"
    },
    {
      "at": "2026-09-28T03:36:44.283Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "更新员工今日工作路线 → 查看路线、完成时间与绕行情况"
    },
    {
      "at": "2026-09-28T03:36:45.851Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "任务是否临时发生改变？ → 查看路线、完成时间与绕行情况"
    },
    {
      "at": "2026-09-28T03:36:47.152Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "派单当天是否有两个以上任务？ → 规定时间内无人接单，主管确认派单"
    },
    {
      "at": "2026-09-28T03:36:52.758Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "分析历史轨迹与任务数据 → 13 / Co-pilot"
    },
    {
      "at": "2026-09-28T03:36:54.290Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "沉淀站点、项目、人员、检查、合同、任务与路径数据 → 13 / CKFM Web"
    },
    {
      "at": "2026-09-28T03:36:55.709Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "按角色汇总任务、提醒与异常 → 13 / 工作台"
    },
    {
      "at": "2026-09-28T03:36:58.890Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "工作组成员接收任务并执行 → 结合任务与位置优化当日路径"
    },
    {
      "at": "2026-09-28T03:37:30.907Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "查看路线、完成时间与绕行情况 → 规定时间内无人接单，主管确认派单"
    },
    {
      "at": "2026-09-28T03:37:33.234Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "查看异常员工 / 工作组并选择行动 → 查看路线、完成时间与绕行情况（主流程）"
    },
    {
      "at": "2026-09-28T03:37:36.552Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "查看路线、完成时间与绕行情况 → 规定时间内无人接单，主管确认派单（主流程）"
    },
    {
      "at": "2026-09-28T03:37:45.619Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "13-11 规定时间内无人接单，主管确认派单"
    },
    {
      "at": "2026-09-28T03:37:59.447Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "工作组成员接收任务并执行 → 12 / 员工"
    },
    {
      "at": "2026-09-28T03:38:01.146Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "派单当天是否有两个以上任务？ → 工作组成员接收任务并执行"
    },
    {
      "at": "2026-09-28T03:38:10.484Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "确认并发布编排方案 → 工作组成员接收任务并执行（主流程）"
    },
    {
      "at": "2026-09-28T03:40:21.328Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除阶段",
      "detail": "14 · 异常诊断 / 持续优化（该阶段下已无节点）"
    },
    {
      "at": "2026-09-28T05:03:51.617Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-06 在关注【工作组】内查看两周内的异常员工 / 工作组"
    },
    {
      "at": "2026-09-28T05:03:59.169Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "确认并发布编排方案 → 在关注【工作组】内查看两周内的异常员工 / 工作组（主流程）"
    },
    {
      "at": "2026-09-28T05:04:03.887Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "确认并发布编排方案 → 在关注【工作组】内查看两周内的异常员工 / 工作组：辅流程"
    },
    {
      "at": "2026-09-28T05:04:06.603Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "确认并发布编排方案 → 在关注【工作组】内查看两周内的异常员工 / 工作组：判断连接线"
    },
    {
      "at": "2026-09-28T05:05:07.844Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "确认并发布编排方案 → 在关注【工作组】内查看两周内的异常员工 / 工作组：（清空）"
    },
    {
      "at": "2026-09-28T05:06:19.042Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "确认并发布编排方案 → 在关注【工作组】内查看两周内的异常员工 / 工作组：持续优化"
    },
    {
      "at": "2026-09-28T05:06:30.236Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "确认并发布编排方案 → 在关注【工作组】内查看两周内的异常员工 / 工作组：（清空）"
    },
    {
      "at": "2026-09-28T05:06:40.583Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "确认并发布编排方案 → 在关注【工作组】内查看两周内的异常员工 / 工作组"
    },
    {
      "at": "2026-09-28T05:06:52.818Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "工作组成员接收任务并执行 → 在关注【工作组】内查看两周内的异常员工 / 工作组（判断连接线）"
    },
    {
      "at": "2026-09-28T05:07:03.523Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "工作组成员接收任务并执行 → 在关注【工作组】内查看两周内的异常员工 / 工作组：记录员工每日任务路径"
    },
    {
      "at": "2026-09-28T05:07:17.111Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "工作组成员接收任务并执行 → 在关注【工作组】内查看两周内的异常员工 / 工作组：系统监测员工每日任务路径"
    },
    {
      "at": "2026-09-28T05:07:26.175Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "工作组成员接收任务并执行 → 在关注【工作组】内查看两周内的异常员工 / 工作组：系统收集员工每日任务打卡路径"
    },
    {
      "at": "2026-09-28T05:08:17.840Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-06 在关注【工作组】内查看两周内的异常员工 / 工作组"
    },
    {
      "at": "2026-09-28T05:08:44.106Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-07 查看路线、完成时间与绕行情况"
    },
    {
      "at": "2026-09-28T05:09:01.739Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-07 查看路线、完成时间与绕行情况"
    },
    {
      "at": "2026-09-28T05:11:23.187Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-07 根据标签查看路线、完成时间与绕行情况"
    },
    {
      "at": "2026-09-28T05:11:42.170Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-07 根据标签查看路线、完成时间与绕行情况，标签如【走修任务时长过高】、【保养任务过多】等归因标签"
    },
    {
      "at": "2026-09-28T05:11:53.801Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "根据标签查看路线、完成时间与绕行情况，标签如【走修任务时长过高】、【保养任务过多】等归因标签 副本"
    },
    {
      "at": "2026-09-28T05:11:55.716Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "在关注【工作组】内查看两周内的异常员工 / 工作组 → 根据标签查看路线、完成时间与绕行情况，标签如【走修任务时长过高】、【保养任务过多】等归因标签 副本"
    },
    {
      "at": "2026-09-28T05:14:37.104Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-01 识别连续两周内员工通勤时长异常，分析历史轨迹与任务数据"
    },
    {
      "at": "2026-09-28T05:15:00.940Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-02 给【关注员工】列表 中打“异常”标记"
    },
    {
      "at": "2026-09-28T05:15:08.606Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-02 给【关注员工】列表 中打“异常”标记"
    },
    {
      "at": "2026-09-28T05:16:34.738Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-01 识别连续两周内员工通勤时长异常，分析历史轨迹与任务数据，展示标签（异常原因） 保养&走修集中派发 路线频繁折返 项目归属不合理..."
    },
    {
      "at": "2026-09-28T05:16:57.592Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "13-04 派单当天是否有两个以上任务？"
    },
    {
      "at": "2026-09-28T05:17:02.606Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "13-08 任务是否临时发生改变？"
    },
    {
      "at": "2026-09-28T05:17:16.186Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "更新员工今日工作路线 → 12 / Co-pilot"
    },
    {
      "at": "2026-09-28T05:18:06.225Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "12-03 提示员工员工保养编排已更新调整"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "13-01 补充触发条件（场景2 / 场景3）"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "13-01 补充待业务确认（异常原因颗粒度）"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 根据员工的历史轨迹，提示可以进行简单优化的项目"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 明确问题，选择待优化的项目"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 优化建议：给出调整选项与智能推荐方案，并显示调整前后对比"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 判断并选择合适的行动"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 行动 1&2：调整组内人员 / 调配其他组人员支援"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 片区优化：算法算出最佳方案，将员工重新划分到更近的片区 / 工作组"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 行动 3：进行片区优化"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 智能编排：保养任务就近安排、同一天任务安排合理"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 行动 4：选择并应用智能编排"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 按调整后的人员与任务执行"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "13 · 持续跟踪优化后的提升效果"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "d02→d03"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "d04→d01"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t03→t04"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t04→t09"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t09→t06"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t06→t10"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t10→t11 「行动 1&2 调人」"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t10→t07 「行动 3 片区优化」"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t10→t08 「行动 4 智能编排」"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t07→t12"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t08→t13"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t11→t14"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t12→t14"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t13→t14"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t14→t15"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "t15→d02 「持续跟踪」"
    },
    {
      "at": "2026-09-28T05:24:00.292Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "结构调整",
      "detail": "阶段 13 按业务图补齐 Stage2 诊断后半段与 Stage3 调整行动跟踪：新增 11 个节点，四类行动分支，并把原本孤立的「识别通勤异常」接为链头"
    },
    {
      "at": "2026-09-28T05:25:31.586Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-07 明确问题，选择待优化的工作组"
    },
    {
      "at": "2026-09-28T05:26:44.817Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "按角色汇总任务、提醒与异常 → 在关注【工作组】内查看两周内的异常员工 / 工作组"
    },
    {
      "at": "2026-09-28T05:26:53.552Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "根据标签查看路线、完成时间与绕行情况，标签如【走修任务时长过高】、【保养任务过多】等归因标签 → 根据员工的历史轨迹，提示可以进行简单优化的项目"
    },
    {
      "at": "2026-09-28T05:27:01.308Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "明确问题，选择待优化的工作组 → 优化建议：给出调整选项与智能推荐方案，并显示调整前后对比"
    },
    {
      "at": "2026-09-28T05:27:07.320Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "智能编排：保养任务就近安排、同一天任务安排合理 → 行动 4：选择并应用智能编排"
    },
    {
      "at": "2026-09-28T05:27:10.520Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "行动 4：选择并应用智能编排 → 按调整后的人员与任务执行"
    },
    {
      "at": "2026-09-28T05:27:14.605Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "行动 3：进行片区优化 → 按调整后的人员与任务执行"
    },
    {
      "at": "2026-09-28T05:27:17.233Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "判断并选择合适的行动 → 智能编排：保养任务就近安排、同一天任务安排合理"
    },
    {
      "at": "2026-09-28T05:27:20.331Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "判断并选择合适的行动 → 片区优化：算法算出最佳方案，将员工重新划分到更近的片区 / 工作组"
    },
    {
      "at": "2026-09-28T05:27:22.863Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "优化建议：给出调整选项与智能推荐方案，并显示调整前后对比 → 判断并选择合适的行动"
    },
    {
      "at": "2026-09-28T05:27:24.880Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "行动 1&2：调整组内人员 / 调配其他组人员支援 → 按调整后的人员与任务执行"
    },
    {
      "at": "2026-09-28T05:27:27.431Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "片区优化：算法算出最佳方案，将员工重新划分到更近的片区 / 工作组 → 行动 3：进行片区优化"
    },
    {
      "at": "2026-09-28T05:27:29.313Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "根据员工的历史轨迹，提示可以进行简单优化的项目 → 明确问题，选择待优化的工作组"
    },
    {
      "at": "2026-09-28T05:27:31.945Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "持续跟踪优化后的提升效果 → 识别连续两周内员工通勤时长异常，分析历史轨迹与任务数据，展示标签（异常原因） 保养&走修集中派发 路线频繁折返 项目归属不合理..."
    },
    {
      "at": "2026-09-28T05:27:54.212Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "行动 4：选择并应用智能编排 → 调整编排方案，查看调整前和调整后的方案对比（主流程）"
    },
    {
      "at": "2026-09-28T05:28:09.713Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "13-15 按调整后的人员与任务执行"
    },
    {
      "at": "2026-09-28T05:29:21.712Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-09 判断并选择合适的行动"
    },
    {
      "at": "2026-09-28T05:29:50.738Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "判断并选择合适的行动 → 行动 1&2：调整组内人员 / 调配其他组人员支援：（清空）"
    },
    {
      "at": "2026-09-28T05:29:58.814Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "判断并选择合适的行动 → 行动 3：进行片区优化"
    },
    {
      "at": "2026-09-28T05:30:04.413Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "根据标签查看路线、完成时间与绕行情况，标签如【走修任务时长过高】、【保养任务过多】等归因标签 → 明确问题，选择待优化的工作组（主流程）"
    },
    {
      "at": "2026-09-28T05:30:05.664Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动（主流程）"
    },
    {
      "at": "2026-09-28T05:30:13.248Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动：判断连接线"
    },
    {
      "at": "2026-09-28T05:30:19.931Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动：（清空）"
    },
    {
      "at": "2026-09-28T05:30:24.518Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动"
    },
    {
      "at": "2026-09-28T05:30:27.762Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动（判断连接线）"
    },
    {
      "at": "2026-09-28T05:30:29.680Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动：主流程"
    },
    {
      "at": "2026-09-28T05:30:38.846Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "调整后人机比是否合理？ 副本"
    },
    {
      "at": "2026-09-28T05:30:41.256Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "调整后人机比是否合理？ 副本 → 13 / 主管"
    },
    {
      "at": "2026-09-28T05:30:43.837Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除连线",
      "detail": "手动调整项目分配or 进入智能编排重新调整工单 → 调整后人机比是否合理？ 副本"
    },
    {
      "at": "2026-09-28T05:30:53.912Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-10 判断并选择合适的行动"
    },
    {
      "at": "2026-09-28T05:30:58.730Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "13-09 判断并选择合适的行动"
    },
    {
      "at": "2026-09-28T05:31:01.063Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动（主流程）"
    },
    {
      "at": "2026-09-28T05:31:07.321Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "判断并选择合适的行动 → 行动 1&2：调整组内人员 / 调配其他组人员支援（主流程）"
    },
    {
      "at": "2026-09-28T05:31:12.478Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "判断并选择合适的行动 → 行动 1&2：调整组内人员 / 调配其他组人员支援（主流程）"
    },
    {
      "at": "2026-09-28T05:31:16.361Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "判断并选择合适的行动 → 行动 3：进行片区优化（主流程）"
    },
    {
      "at": "2026-09-28T05:31:20.229Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "判断并选择合适的行动 → 行动 3：进行片区优化：判断连接线"
    },
    {
      "at": "2026-09-28T05:31:22.112Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "判断并选择合适的行动 → 行动 1&2：调整组内人员 / 调配其他组人员支援：判断连接线"
    },
    {
      "at": "2026-09-28T05:31:26.714Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "判断并选择合适的行动 → 行动 4：选择并应用智能编排（判断连接线）"
    },
    {
      "at": "2026-09-28T05:31:39.729Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "判断并选择合适的行动 → 行动 1&2：调整组内人员 / 调配其他组人员支援：行动1"
    },
    {
      "at": "2026-09-28T05:31:48.484Z",
      "who": "未署名",
      "mode": "owner",
      "action": "粘贴节点",
      "detail": "行动 3：进行片区优化 副本"
    },
    {
      "at": "2026-09-28T05:32:30.455Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-10 行动 1：调整组内人员"
    },
    {
      "at": "2026-09-28T05:32:39.362Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-12 行动2:调配其他组人员支援行动"
    },
    {
      "at": "2026-09-28T05:32:52.347Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-15 行动3：进行片区优化"
    },
    {
      "at": "2026-09-28T05:33:12.022Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-13 行动4：选择并应用智能编排"
    },
    {
      "at": "2026-09-28T05:33:46.943Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "判断并选择合适的行动 → 行动2:调配其他组人员支援行动：行动2"
    },
    {
      "at": "2026-09-28T05:33:53.822Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "判断并选择合适的行动 → 行动4：选择并应用智能编排：兴动"
    },
    {
      "at": "2026-09-28T05:33:58.467Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "判断并选择合适的行动 → 行动4：选择并应用智能编排：行动4"
    },
    {
      "at": "2026-09-28T05:34:06.174Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改分支标签",
      "detail": "判断并选择合适的行动 → 行动3：进行片区优化：行动3"
    },
    {
      "at": "2026-09-28T05:34:17.733Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动（判断连接线）"
    },
    {
      "at": "2026-09-28T05:34:21.630Z",
      "who": "未署名",
      "mode": "owner",
      "action": "新增连线",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动（判断连接线）"
    },
    {
      "at": "2026-09-28T05:34:22.683Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改线型",
      "detail": "明确问题，选择待优化的工作组 → 判断并选择合适的行动：主流程"
    },
    {
      "at": "2026-09-28T05:34:32.784Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "13-18 根据标签查看路线、完成时间与绕行情况，标签如【走修任务时长过高】、【保养任务过多】等归因标签 副本"
    },
    {
      "at": "2026-09-28T05:34:56.813Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "13-01 识别连续两周内员工通勤时长异常，分析历史轨迹与任务数据，展示标签（异常原因） 保养&走修集中派发 路线频繁折返 项目归属不合理..."
    },
    {
      "at": "2026-09-28T05:35:04.365Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "13-03 按角色汇总任务、提醒与异常"
    },
    {
      "at": "2026-09-28T05:35:39.274Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "智能编排：保养任务就近安排、同一天任务安排合理 → 12 / Co-pilot"
    },
    {
      "at": "2026-09-28T05:35:55.484Z",
      "who": "未署名",
      "mode": "owner",
      "action": "修改节点",
      "detail": "12-04 智能编排：保养任务就近安排、同一天任务安排合理"
    },
    {
      "at": "2026-09-28T05:35:58.424Z",
      "who": "未署名",
      "mode": "owner",
      "action": "移动节点",
      "detail": "提示员工员工保养编排已更新调整 → 12 / Co-pilot"
    },
    {
      "at": "2026-09-28T05:36:05.667Z",
      "who": "未署名",
      "mode": "owner",
      "action": "删除节点",
      "detail": "13-15 结合任务与位置优化当日路径"
    },
    {
      "at": "2026-09-28T06:23:22.037Z",
      "who": "elaine",
      "mode": "owner",
      "action": "修改节点",
      "detail": "04-02 采购审批是否通过？"
    },
    {
      "at": "2026-10-09T08:41:44.237Z",
      "who": "elaine",
      "mode": "owner",
      "action": "修改节点",
      "detail": "11-06 手动调整：修改项目归属与人员归属｜上下两段角色均改为 主管 + 经理"
    }
  ]
};
