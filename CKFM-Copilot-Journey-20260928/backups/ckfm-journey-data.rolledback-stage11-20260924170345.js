/* CKFM User Journey 数据文件：由页面保存生成，请勿手工改成非法 JSON。 */
window.CKFM_JOURNEY_DATA={
  "version": 4,
  "savedAt": "2026-09-24T08:57:50.503Z",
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
      "linkSystems": []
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
      "linkSystems": []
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
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "tweak": "",
      "extra": "",
      "linkSystems": [
        "ap02"
      ]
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
      "linkNote": "",
      "extra": "",
      "seq": "03-06",
      "linkSystems": [
        "ap05"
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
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
      "linkNote": "",
      "linkSystems": []
    },
    {
      "id": "b04",
      "stage": "04",
      "lane": "主管",
      "title": "分公司发起 PR 采购申请（DOA 审批）",
      "touch": "BPM · DOA 审批",
      "next": "DOA 审批通过后线下签订合同",
      "detail": "分公司在 BPM 发起 PR 采购申请，走 DOA 审批链。此环节不填写供应商信息，供应商代码由采购在后续环节创建。随单附：建站申请表、三方比价、合同初稿。",
      "trigger": "项目与工作组编排已确认",
      "output": "PR 采购申请单",
      "confirm": "PR 发起角色与 DOA 审批层级需业务确认",
      "kind": "human",
      "seq": "04-04",
      "linkSystems": []
    },
    {
      "id": "b05",
      "stage": "04",
      "lane": "WFT 审批",
      "title": "流转 DOA 审批并回写 PR 状态",
      "touch": "BPM",
      "next": "通过→线下签订合同",
      "detail": "PR 采购申请按 DOA 层级流转审批，审批状态回写建站记录。",
      "trigger": "",
      "output": "DOA 审批结果",
      "confirm": "",
      "kind": "",
      "seq": "04-05",
      "linkSystems": []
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
      "confirm": "合同签署与用章流程需业务确认",
      "kind": "human",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "04-06",
      "linkSystems": []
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
      "seq": "04-07",
      "linkSystems": []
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
      "seq": "04-08",
      "linkSystems": []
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
      "seq": "04-09",
      "linkSystems": []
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
      "seq": "04-10",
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
      "confirm": "总部管理员审核时效需业务确认",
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
      "lane": "审批",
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
      "linkSystems": []
    },
    {
      "id": "po03",
      "stage": "04B",
      "lane": "WFT 审批",
      "title": "KBS 出 PO",
      "touch": "KBS · BPM",
      "next": "分公司 / AP 按 PO 请款",
      "detail": "供应商代码创建完成后由 KBS 出 PO。",
      "trigger": "供应商代码已创建",
      "output": "PO 单号",
      "confirm": "KBS 与 CKFM 之间是否回写 PO 号需业务确认",
      "kind": "system",
      "advice": "",
      "tweak": "",
      "extra": "",
      "linkNote": "",
      "seq": "04B-03",
      "linkSystems": []
    },
    {
      "id": "po04",
      "stage": "04B",
      "lane": "文员",
      "title": "根据 PO 请款",
      "touch": "线下",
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
      "seq": "05-01",
      "linkSystems": []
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
      "seq": "05-02",
      "linkSystems": []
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
      "seq": "05-03",
      "linkSystems": []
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
      "seq": "05-04",
      "linkSystems": []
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
      "seq": "05-05",
      "linkSystems": []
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
      "seq": "05-06",
      "linkSystems": []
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
      "seq": "06-01",
      "linkSystems": []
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
      "seq": "06-02",
      "linkSystems": []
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
      "seq": "06-03",
      "linkSystems": []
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
      "seq": "06-04",
      "linkSystems": []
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
      "seq": "07-01",
      "linkSystems": []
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
      "seq": "07-02",
      "linkSystems": []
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
      "seq": "07-03",
      "linkSystems": []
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
      "seq": "08-01",
      "linkSystems": []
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
      "seq": "08-02",
      "linkSystems": []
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
      "seq": "08-03",
      "linkSystems": []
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
      "seq": "08-04",
      "linkSystems": []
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
      "seq": "08-05",
      "linkSystems": []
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
      "seq": "08-06",
      "linkSystems": []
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
      "seq": "08-07",
      "linkSystems": []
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
      "seq": "08-08",
      "linkSystems": []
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
      "seq": "08-09",
      "linkSystems": []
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
      "seq": "08-10",
      "linkSystems": []
    },
    {
      "id": "c01",
      "stage": "09",
      "lane": "Co-pilot",
      "title": "合同到期前 3 个月识别临期合同",
      "touch": "Co-pilot",
      "next": "生成临期标签",
      "detail": "合同到期前 3 个月触发提醒。",
      "trigger": "合同临期",
      "output": "临期事件",
      "confirm": "",
      "kind": "human",
      "seq": "09-01",
      "linkSystems": []
    },
    {
      "id": "c02",
      "stage": "09",
      "lane": "CKFM Web",
      "title": "生成“合同即将到期”标签",
      "touch": "CKFM Web",
      "next": "提醒主管处理",
      "detail": "作为续约 / 不续约入口提醒。",
      "trigger": "",
      "output": "临期标签",
      "confirm": "",
      "kind": "human",
      "seq": "09-02",
      "linkSystems": []
    },
    {
      "id": "c10",
      "stage": "09",
      "lane": "工作台",
      "title": "提醒主管处理临期合同",
      "touch": "工作台、Email / 通知",
      "next": "主管评估处理方式",
      "detail": "待办推送给站点主管；到期前 1 个月仍未处理则升级提醒分公司保养经理。",
      "trigger": "临期标签",
      "output": "临期待办",
      "confirm": "",
      "kind": "human",
      "seq": "09-03",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "c03",
      "stage": "09",
      "lane": "主管",
      "title": "评估站点情况与处理方式",
      "touch": "CKFM Web、工作台",
      "next": "判断是否续约",
      "detail": "结合站点 KPI、客户意愿与成本评估续约价值。",
      "trigger": "临期待办",
      "output": "评估结论",
      "confirm": "",
      "kind": "human",
      "seq": "09-04",
      "linkSystems": []
    },
    {
      "id": "c11",
      "stage": "09",
      "lane": "主管",
      "title": "是否继续续约？",
      "touch": "CKFM Web",
      "next": "续约→发起续签；不续约→发起不再续约申请",
      "detail": "续约与否的决策点。",
      "trigger": "",
      "output": "续约决定",
      "confirm": "",
      "kind": "decision",
      "seq": "09-05",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "c04",
      "stage": "09",
      "lane": "主管",
      "title": "发起续签流程",
      "touch": "CKFM Web、WFT 审批",
      "next": "审批续签申请",
      "detail": "填写续签期限与价格后提交。",
      "trigger": "",
      "output": "续签申请",
      "confirm": "",
      "kind": "human",
      "seq": "09-06",
      "linkSystems": []
    },
    {
      "id": "c12",
      "stage": "09",
      "lane": "审批",
      "title": "审批续签申请",
      "touch": "WFT 审批",
      "next": "续签生效",
      "detail": "按合同金额与期限走审批。",
      "trigger": "续签申请",
      "output": "续签审批结果",
      "confirm": "",
      "kind": "human",
      "seq": "09-07",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "c13",
      "stage": "09",
      "lane": "CKFM Web",
      "title": "续签生效，更新合同起止日期",
      "touch": "CKFM Web",
      "next": "回到 08 站点运营",
      "detail": "刷新合同到期日与月租金，站点继续正常运营。",
      "trigger": "",
      "output": "新的合同期",
      "confirm": "",
      "kind": "human",
      "seq": "09-08",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "c05",
      "stage": "09",
      "lane": "主管",
      "title": "发起不再续约申请",
      "touch": "CKFM Web、WFT 审批",
      "next": "进入 10 撤站流程",
      "detail": "不再续约意味着该站点要撤站，进入撤站影响评估与审批。",
      "trigger": "",
      "output": "不再续约申请",
      "confirm": "",
      "kind": "human",
      "seq": "09-09",
      "linkSystems": []
    },
    {
      "id": "w03",
      "stage": "10",
      "lane": "Co-pilot",
      "title": "计算撤站影响：列出名下人员、项目与在途工单",
      "touch": "Co-pilot",
      "next": "校验撤站前置条件",
      "detail": "撤站前先算清影响面：驻站人员、挂钩项目、在途工单与设备资产。",
      "trigger": "不再续约申请",
      "output": "撤站影响清单",
      "confirm": "",
      "kind": "human",
      "seq": "10-01",
      "linkSystems": []
    },
    {
      "id": "w09",
      "stage": "10",
      "lane": "CKFM Web",
      "title": "站点名下是否还有人员或项目？",
      "touch": "CKFM Web",
      "next": "有→制定转移计划；无→直接提交撤站申请",
      "detail": "撤站前置条件：站点名下无人员、且无项目挂钩。",
      "trigger": "",
      "output": "前置条件校验结果",
      "confirm": "当前按硬卡点处理，不满足不允许提交；是否改为软提示？在途工单 / 未结算 PO / 设备资产是否也算前置条件？",
      "kind": "decision",
      "seq": "10-02",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "w06",
      "stage": "10",
      "lane": "主管",
      "title": "制定人员与项目转移计划",
      "touch": "CKFM Web、Co-pilot",
      "next": "校验转移后负载",
      "detail": "为名下人员与项目指定接收的站点 / 工作组；此处只产出计划，不改动真实归属。",
      "trigger": "撤站影响清单",
      "output": "人员与项目转移计划",
      "confirm": "人员转移的责任人是站点主管还是站责？08-06 调整驻站人员是站责。",
      "kind": "human",
      "seq": "10-03",
      "linkSystems": []
    },
    {
      "id": "w07",
      "stage": "10",
      "lane": "主管",
      "title": "转移后负载是否合理？",
      "touch": "Co-pilot、CKFM Web",
      "next": "合理→提交撤站申请；不合理→改计划",
      "detail": "按距离、人机比、负载、技能与客户约束校验转移计划。",
      "trigger": "",
      "output": "负载校验结果",
      "confirm": "",
      "kind": "decision",
      "seq": "10-04",
      "linkSystems": []
    },
    {
      "id": "w01",
      "stage": "10",
      "lane": "主管",
      "title": "提交撤站申请（附影响清单与转移计划）",
      "touch": "CKFM Web、WFT 审批",
      "next": "经理确认不再续约",
      "detail": "申请单带上影响清单与转移计划，审批人能看到后果再决策。",
      "trigger": "人员与项目转移计划",
      "output": "撤站申请",
      "confirm": "",
      "kind": "human",
      "seq": "10-05",
      "linkSystems": []
    },
    {
      "id": "c06",
      "stage": "10",
      "lane": "经理",
      "title": "确认不再续约",
      "touch": "WFT 审批",
      "next": "判断是否需要修改材料",
      "detail": "分公司保养经理确认不再续约。",
      "trigger": "撤站申请",
      "output": "确认结果",
      "confirm": "",
      "kind": "human",
      "seq": "10-06",
      "linkSystems": []
    },
    {
      "id": "c07",
      "stage": "10",
      "lane": "审批",
      "title": "是否需要修改材料？",
      "touch": "WFT 审批",
      "next": "是→修改材料；否→进入不续约与撤站审批",
      "detail": "材料不齐时先补齐再进审批。",
      "trigger": "",
      "output": "材料判断",
      "confirm": "判断规则与审批角色仍需确认",
      "kind": "decision",
      "seq": "10-07",
      "linkSystems": []
    },
    {
      "id": "c08",
      "stage": "10",
      "lane": "文员",
      "title": "KCC / GK 修改材料",
      "touch": "WFT 审批",
      "next": "重新判断材料",
      "detail": "由维保工地效率专员 KCC / 总部维保运作支持主管 GK 修改。",
      "trigger": "",
      "output": "修改后的材料",
      "confirm": "",
      "kind": "human",
      "seq": "10-08",
      "linkSystems": []
    },
    {
      "id": "w02",
      "stage": "10",
      "lane": "审批",
      "title": "不续约与撤站审批",
      "touch": "WFT 审批",
      "next": "判断审批是否通过",
      "detail": "原“最终确认”与“审批撤站申请”两轮合并为一次审批。",
      "trigger": "撤站申请",
      "output": "撤站审批结果",
      "confirm": "两轮审批合并为一次是否可行？审批层级与审批角色需确认。",
      "kind": "human",
      "seq": "10-09",
      "linkSystems": []
    },
    {
      "id": "w10",
      "stage": "10",
      "lane": "审批",
      "title": "审批是否通过？",
      "touch": "WFT 审批",
      "next": "通过→系统执行转移；不通过→驳回重提",
      "detail": "审批结果分流。",
      "trigger": "",
      "output": "审批结论",
      "confirm": "",
      "kind": "decision",
      "seq": "10-10",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "w11",
      "stage": "10",
      "lane": "主管",
      "title": "驳回：修改后重新提交",
      "touch": "CKFM Web",
      "next": "重新提交撤站申请",
      "detail": "驳回时只需改申请与转移计划；真实数据未动过，无需回滚。",
      "trigger": "",
      "output": "修订后的申请",
      "confirm": "",
      "kind": "human",
      "seq": "10-11",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "w12",
      "stage": "10",
      "lane": "CKFM Web",
      "title": "按转移计划解除人员与项目关联",
      "touch": "CKFM Web",
      "next": "撤站生效",
      "detail": "审批通过后系统按已批准的转移计划自动执行，人员与项目转到接收方。",
      "trigger": "人员与项目转移计划",
      "output": "已清空的站点",
      "confirm": "",
      "kind": "human",
      "seq": "10-12",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "w13",
      "stage": "10",
      "lane": "CKFM Web",
      "title": "撤站生效，站点状态置为已撤站并归档",
      "touch": "CKFM Web",
      "next": "结束 / 触发片区调整",
      "detail": "站点不再参与编排、排班与派工。",
      "trigger": "",
      "output": "已撤站的站点",
      "confirm": "站点档案是归档还是删除？关联合同、PO 与历史检查记录如何处理？",
      "kind": "human",
      "seq": "10-13",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": ""
    },
    {
      "id": "o05",
      "stage": "11",
      "lane": "Co-pilot",
      "title": "识别业务数据变化",
      "touch": "Co-pilot",
      "next": "经理与主管看到异常指标",
      "detail": "系统识别项目与客户变化（新签、丢保、项目变更）以及人员变动、站点变化等，形成片区调整触发信号。",
      "trigger": "新签约 / 转续签、丢保 / 未续签、跨组重叠度高、员工离职 / 调动、建站 / 迁站 / 撤站",
      "output": "片区调整触发信号",
      "confirm": "原图 S1–S5 每个场景后面的处理口径（新签约是否就近加入工作组、丢保后是否合并工作组、跨组重叠度高是否一定要调等）字号过小无法辨认，需要业务补一份准确口径。",
      "kind": "human",
      "seq": "11-01",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "smart": true,
      "revised": true,
      "coLane": ""
    },
    {
      "id": "o01",
      "stage": "11",
      "lane": "经理",
      "title": "查看异常指标，定位待调整的主管与工作组",
      "touch": "工作台、Co-pilot",
      "next": "选择要调整的组长或工作组",
      "detail": "经理在工作台查看异常指标，定位到指标异常的主管及其工作组；主管同时收到提醒，两方看到同一份异常清单。",
      "trigger": "片区调整触发信号",
      "output": "待调整的主管与工作组",
      "confirm": "",
      "kind": "human",
      "seq": "11-02",
      "linkSystems": [],
      "coLane": "主管",
      "revised": true,
      "smart": false
    },
    {
      "id": "o06",
      "stage": "11",
      "lane": "Co-pilot",
      "title": "项目列表与地图联动展示",
      "touch": "Co-pilot、CKFM Web",
      "next": "主管识别问题",
      "detail": "项目列表显示数据标签并与地图联动；地图上显示该主管下的工作组以及工作组下的项目，选择项目后在地图上聚焦。",
      "trigger": "",
      "output": "项目与地图视图",
      "confirm": "",
      "kind": "human",
      "seq": "11-03",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "smart": true,
      "revised": true,
      "coLane": ""
    },
    {
      "id": "o02",
      "stage": "11",
      "lane": "主管",
      "title": "按原因标签识别问题与受影响范围",
      "touch": "工作台、Co-pilot",
      "next": "判断是否发起片区优化",
      "detail": "主管查看关注的工作组列表，按原因标签（新签 / 丢保 / 跨组重叠 / 人员变动 / 站点变化）识别问题与受影响的项目、人员。",
      "trigger": "",
      "output": "问题与影响范围",
      "confirm": "",
      "kind": "human",
      "seq": "11-04",
      "linkSystems": [],
      "revised": true,
      "smart": false,
      "coLane": ""
    },
    {
      "id": "o07",
      "stage": "11",
      "lane": "主管",
      "title": "是否要发起片区优化？",
      "touch": "CKFM Web",
      "next": "发起→选择调整范围；暂不→继续观察",
      "detail": "由主管判断这批异常是否需要真的动片区。",
      "trigger": "",
      "output": "发起决定",
      "confirm": "发起片区优化的判断依据与阈值（人机比、跨组重叠度）由谁设定？是否需要经理确认才能发起？",
      "kind": "decision",
      "seq": "11-05",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "revised": true,
      "smart": false,
      "coLane": ""
    },
    {
      "id": "o08",
      "stage": "11",
      "lane": "经理",
      "title": "选择要调整的 PG 组长，点击「去调整」",
      "touch": "CKFM Web",
      "next": "选择调整方式",
      "detail": "经理按主管 / 组长维度选择要调整的范围，主管配合确认，点击「去调整」进入调整方式选择。",
      "trigger": "",
      "output": "待调整的组长范围",
      "confirm": "「PG 组长」的口径需确认。经理按主管维度、主管按工作组维度，两条入口是否都保留？各自的权限边界？",
      "kind": "human",
      "seq": "11-06",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "coLane": "主管",
      "revised": true,
      "smart": false
    },
    {
      "id": "o09",
      "stage": "11",
      "lane": "主管",
      "title": "选择要调整的工作组范围，点击「去调整」",
      "touch": "CKFM Web",
      "next": "选择调整方式",
      "detail": "主管按工作组 / 项目维度选择要调整的范围，点击「去调整」。",
      "trigger": "",
      "output": "待调整的工作组范围",
      "confirm": "",
      "kind": "human",
      "seq": "11-07",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "revised": true,
      "smart": false,
      "coLane": ""
    },
    {
      "id": "o10",
      "stage": "11",
      "lane": "主管",
      "title": "手动调整还是智能优化？",
      "touch": "CKFM Web",
      "next": "手动→改归属；智能→生成候选方案",
      "detail": "手动调整适用于小范围变动；智能优化适用于需要重算片区的情况。",
      "trigger": "",
      "output": "调整方式",
      "confirm": "什么情况下必须走智能优化？原图只写了手动调整适用于小范围（人员流动 / 预期调配），边界需明确。",
      "kind": "decision",
      "seq": "11-08",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "revised": true,
      "smart": false,
      "coLane": ""
    },
    {
      "id": "o11",
      "stage": "11",
      "lane": "主管",
      "title": "手动调整：修改项目与人员归属",
      "touch": "CKFM Web",
      "next": "查看调整前后对比",
      "detail": "适用于小范围的调整（比如人员流动、预期调配）：直接修改项目归属与人员归属。",
      "trigger": "",
      "output": "手动调整结果",
      "confirm": "",
      "kind": "human",
      "seq": "11-09",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "revised": true,
      "smart": false,
      "coLane": ""
    },
    {
      "id": "o03",
      "stage": "11",
      "lane": "Co-pilot",
      "title": "智能优化：生成 2–3 个候选片区方案",
      "touch": "Co-pilot",
      "next": "查看调整前后对比",
      "detail": "基于距离、人机比、负荷、技能与客户约束生成 2–3 个候选方案。",
      "trigger": "",
      "output": "候选片区方案",
      "confirm": "",
      "kind": "human",
      "seq": "11-10",
      "linkSystems": [],
      "smart": true,
      "revised": true,
      "coLane": ""
    },
    {
      "id": "o12",
      "stage": "11",
      "lane": "Co-pilot",
      "title": "调整前后方案对比：人机比预测与地图对照",
      "touch": "Co-pilot、CKFM Web",
      "next": "主管确认方案",
      "detail": "智能方案预览面板列明「项目 A → 划分至 X 组」与人员变动，并给出优化前后的人机比预测（如从 2.5 降至 1.8，恢复正常）；地图上显示调整前后方案对比。",
      "trigger": "",
      "output": "方案对比结论",
      "confirm": "",
      "kind": "human",
      "seq": "11-11",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "smart": true,
      "revised": true,
      "coLane": ""
    },
    {
      "id": "o13",
      "stage": "11",
      "lane": "主管",
      "title": "确认方案并应用",
      "touch": "CKFM Web",
      "next": "系统应用调整",
      "detail": "主管确认最终方案并应用；经理在需要时参与确认。",
      "trigger": "",
      "output": "已确认的方案",
      "confirm": "确认并应用是否需要经理审批，还是主管可直接生效？",
      "kind": "human",
      "seq": "11-12",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "coLane": "经理",
      "revised": true,
      "smart": false
    },
    {
      "id": "o04",
      "stage": "11",
      "lane": "CKFM Web",
      "title": "方案应用：更新项目、人员与工作组关系",
      "touch": "CKFM Web",
      "next": "重算指标",
      "detail": "更新项目归属、人员与工作组关系、片区边界与站点关系。",
      "trigger": "",
      "output": "新的片区关系",
      "confirm": "",
      "kind": "human",
      "seq": "11-13",
      "linkSystems": [],
      "revised": true,
      "smart": false,
      "coLane": ""
    },
    {
      "id": "o14",
      "stage": "11",
      "lane": "CKFM Web",
      "title": "重算人机比与覆盖，识别受影响的已有编排",
      "touch": "CKFM Web、Co-pilot",
      "next": "提示调整编排",
      "detail": "重算人机比与覆盖范围，识别受影响的排班是否已有编排，并提示进行智能编排。",
      "trigger": "",
      "output": "指标与编排影响",
      "confirm": "",
      "kind": "human",
      "seq": "11-14",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "smart": true,
      "revised": true,
      "coLane": ""
    },
    {
      "id": "o15",
      "stage": "11",
      "lane": "主管",
      "title": "调整编排",
      "touch": "CKFM Web、工作台",
      "next": "进入 12 工作组编排",
      "detail": "按新的片区关系调整编排。",
      "trigger": "",
      "output": "编排调整入口",
      "confirm": "「调整编排」与阶段 12 工作组编排的边界 —— 这里只是触发入口，还是真的在这里改编排？",
      "kind": "human",
      "seq": "11-15",
      "advice": "",
      "linkNote": "",
      "tweak": "",
      "linkSystems": "",
      "revised": true,
      "smart": false,
      "coLane": ""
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
      "seq": "12-01",
      "linkSystems": []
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
      "seq": "12-02",
      "linkSystems": []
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
      "seq": "12-03",
      "linkSystems": []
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
      "seq": "13-01",
      "linkSystems": []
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
      "seq": "13-02",
      "linkSystems": []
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
      "seq": "13-03",
      "linkSystems": []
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
      "seq": "13-04",
      "linkSystems": []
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
      "seq": "13-05",
      "linkSystems": []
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
      "seq": "13-06",
      "linkSystems": []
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
      "seq": "13-07",
      "linkSystems": []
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
      "seq": "14-01",
      "linkSystems": []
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
      "seq": "14-02",
      "linkSystems": []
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
      "seq": "14-03",
      "linkSystems": []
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
      "seq": "14-04",
      "linkSystems": []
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
    },
    {
      "from": "b05",
      "to": "b10",
      "type": "system",
      "kind": "system",
      "label": ""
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
      "label": ""
    },
    {
      "from": "po03",
      "to": "po04",
      "type": "system",
      "kind": "system",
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
      "to": "c10",
      "type": "system",
      "label": ""
    },
    {
      "from": "c10",
      "to": "c03",
      "type": "system",
      "label": ""
    },
    {
      "from": "c03",
      "to": "c11",
      "type": "human",
      "label": ""
    },
    {
      "from": "c11",
      "to": "c04",
      "type": "human",
      "label": "续约"
    },
    {
      "from": "c11",
      "to": "c05",
      "type": "human",
      "label": "不续约"
    },
    {
      "from": "c04",
      "to": "c12",
      "type": "human",
      "label": ""
    },
    {
      "from": "c12",
      "to": "c13",
      "type": "system",
      "label": ""
    },
    {
      "from": "c13",
      "to": "s10",
      "type": "loop",
      "label": "续签后继续运营"
    },
    {
      "from": "c05",
      "to": "w03",
      "type": "system",
      "label": ""
    },
    {
      "from": "w03",
      "to": "w09",
      "type": "system",
      "label": ""
    },
    {
      "from": "w09",
      "to": "w06",
      "type": "human",
      "label": "还有人员 / 项目"
    },
    {
      "from": "w09",
      "to": "w01",
      "type": "human",
      "label": "已清空"
    },
    {
      "from": "w06",
      "to": "w07",
      "type": "human",
      "label": ""
    },
    {
      "from": "w07",
      "to": "w01",
      "type": "human",
      "label": "合理"
    },
    {
      "from": "w07",
      "to": "w06",
      "type": "loop",
      "label": "不合理"
    },
    {
      "from": "w01",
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
      "from": "c08",
      "to": "c07",
      "type": "loop",
      "label": ""
    },
    {
      "from": "c07",
      "to": "w02",
      "type": "human",
      "label": "否"
    },
    {
      "from": "w02",
      "to": "w10",
      "type": "system",
      "label": ""
    },
    {
      "from": "w10",
      "to": "w12",
      "type": "human",
      "label": "通过"
    },
    {
      "from": "w10",
      "to": "w11",
      "type": "human",
      "label": "不通过"
    },
    {
      "from": "w11",
      "to": "w01",
      "type": "loop",
      "label": ""
    },
    {
      "from": "w12",
      "to": "w13",
      "type": "system",
      "label": ""
    },
    {
      "from": "w13",
      "to": "o05",
      "type": "system",
      "label": ""
    },
    {
      "from": "o05",
      "to": "o01",
      "type": "system",
      "label": ""
    },
    {
      "from": "o05",
      "to": "o06",
      "type": "system",
      "label": ""
    },
    {
      "from": "o01",
      "to": "o02",
      "type": "human",
      "label": ""
    },
    {
      "from": "o01",
      "to": "o08",
      "type": "human",
      "label": ""
    },
    {
      "from": "o06",
      "to": "o02",
      "type": "system",
      "label": ""
    },
    {
      "from": "o02",
      "to": "o07",
      "type": "human",
      "label": ""
    },
    {
      "from": "o07",
      "to": "o09",
      "type": "human",
      "label": "发起调整"
    },
    {
      "from": "o07",
      "to": "o02",
      "type": "loop",
      "label": "暂不调整"
    },
    {
      "from": "o08",
      "to": "o10",
      "type": "human",
      "label": ""
    },
    {
      "from": "o09",
      "to": "o10",
      "type": "human",
      "label": ""
    },
    {
      "from": "o10",
      "to": "o11",
      "type": "human",
      "label": "手动调整"
    },
    {
      "from": "o10",
      "to": "o03",
      "type": "human",
      "label": "智能优化"
    },
    {
      "from": "o11",
      "to": "o12",
      "type": "system",
      "label": ""
    },
    {
      "from": "o03",
      "to": "o12",
      "type": "system",
      "label": ""
    },
    {
      "from": "o12",
      "to": "o13",
      "type": "human",
      "label": ""
    },
    {
      "from": "o13",
      "to": "o04",
      "type": "system",
      "label": ""
    },
    {
      "from": "o04",
      "to": "o14",
      "type": "system",
      "label": ""
    },
    {
      "from": "o14",
      "to": "o15",
      "type": "system",
      "label": ""
    },
    {
      "from": "o15",
      "to": "g01",
      "type": "system",
      "label": ""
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
      "建站配置 / PR 申请",
      "建设期"
    ],
    [
      "04B",
      "供应商创建 / 出 PO",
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
  "groups": [],
  "changeLog": [
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-01 类型 human→human"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-02 类型 human→human"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "09 提醒主管处理临期合同"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "09 是否继续续约？"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "09 审批续签申请"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "09 续签生效，更新合同起止日期"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-05 标题「发起取消站点流程」→「发起不再续约申请」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-03 标题「计算撤站影响并推荐项目分配」→「计算撤站影响：列出名下人员、项目与在途工单」；类型 human→human"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "10 站点名下是否还有人员或项目？"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-06 标题「确认待分配项目与待调整人员」→「制定人员与项目转移计划」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-07 标题「调整后负载是否合理？」→「转移后负载是否合理？」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-01 标题「评估撤站影响并提交撤站申请」→「提交撤站申请（附影响清单与转移计划）」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-06 阶段 09→10；标题「确认取消站点」→「确认不再续约」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-07 阶段 09→10；标题「判断是否需要修改材料」→「是否需要修改材料？」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "09-08 阶段 09→10"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "10-02 标题「审批撤站申请」→「不续约与撤站审批」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "10 审批是否通过？"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "10 驳回：修改后重新提交"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "10 按转移计划解除人员与项目关联"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "10 撤站生效，站点状态置为已撤站并归档"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除节点",
      "detail": "10-04 该站点是否需要重新分配？"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除节点",
      "detail": "10-05 不进行调整"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除节点",
      "detail": "10-08 调整项目分配方案"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除节点",
      "detail": "09-09 最终确认"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c01→c02"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c02→c03"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c03→c04"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c03→c05"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c04→c09"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c05→c06"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c06→c07"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c07→c08"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c07→c09"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c08→c09"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "c09→w01"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w01→w02"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w02→w03"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w03→w04"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w04→w06"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w04→w05"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w06→w07"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w07→o01"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w07→w08"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w08→w07"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w03→o01"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c01→c02"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c02→c10"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c10→c03"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c03→c11"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c11→c04 「续约」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c11→c05 「不续约」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c04→c12"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c12→c13"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c13→s10 「续签后继续运营」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c05→w03"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w03→w09"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w09→w06 「还有人员 / 项目」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w09→w01 「已清空」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w06→w07"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w07→w01 「合理」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w07→w06 「不合理」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w01→c06"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c06→c07"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c07→c08 「是」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c08→c07"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "c07→w02 「否」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w02→w10"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w10→w12 「通过」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w10→w11 「不通过」"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w11→w01"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w12→w13"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w13→o01"
    },
    {
      "at": "2026-09-24T07:50:54.752Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "结构调整",
      "detail": "阶段 09/10 按「计划在前、执行在后」重构：09 只决策是否续约，不续约审批链与撤站执行合并到 10"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 识别业务数据变化"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "11-01 标题「识别片区调整触发」→「查看异常指标，定位待调整的主管与工作组」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 项目列表与地图联动展示"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "11-02 标题「查看异常与受影响工作组」→「按原因标签识别问题与受影响范围」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 是否要发起片区优化？"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 选择要调整的 PG 组长，点击「去调整」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 选择要调整的工作组范围，点击「去调整」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 手动调整还是智能优化？"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 手动调整：修改项目与人员归属"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "11-03 标题「生成候选片区方案并对比前后指标」→「智能优化：生成 2–3 个候选片区方案」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 调整前后方案对比：人机比预测与地图对照"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 确认方案并应用"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "修改节点",
      "detail": "11-04 标题「应用项目、人员与工作组关系调整」→「方案应用：更新项目、人员与工作组关系」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 重算人机比与覆盖，识别受影响的已有编排"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增节点",
      "detail": "11 · 调整编排"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "o01→o02"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "o02→o03"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "o03→o04"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "o04→g01"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "删除连线",
      "detail": "w13→o01"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "w13→o05"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o05→o01"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o05→o06"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o01→o02"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o01→o08"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o06→o02"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o02→o07"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o07→o09 「发起调整」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o07→o02 「暂不调整」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o08→o10"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o09→o10"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o10→o11 「手动调整」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o10→o03 「智能优化」"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o11→o12"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o03→o12"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o12→o13"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o13→o04"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o04→o14"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o14→o15"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "新增连线",
      "detail": "o15→g01"
    },
    {
      "at": "2026-09-24T08:57:50.503Z",
      "who": "Kiro",
      "mode": "edit",
      "action": "结构调整",
      "detail": "阶段 11 片区优化按业务图重构为 15 节点：识别触发 → 影响与判断 → 选择调整方式 → 应用与跟踪验证；经理与主管两条入口汇到调整方式选择"
    }
  ]
};
