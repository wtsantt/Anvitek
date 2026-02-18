// 核心业务数据
export const coreServices = [
  {
    id: 1,
    title: "海外仓储服务",
    description: "在美国洛杉矶拥有两个自营仓库（Chino分仓和Ontario分仓），提供专业的仓储管理服务",
    features: ["24小时监控", "恒温恒湿", "智能库存管理", "实时库存查询"],
    icon: "warehouse"
  },
  {
    id: 2,
    title: "退货换标服务",
    description: "为亚马逊卖家提供专业的退货处理和标签更换服务，帮助您快速重新上架产品",
    features: ["专业质检", "快速换标", "拍照留证", "分类处理"],
    icon: "refresh-cw"
  },
  {
    id: 3,
    title: "FBA转运服务",
    description: "高效将货物从海外仓转运至亚马逊FBA仓库，确保及时入库",
    features: ["预约入库", "专业打包", "全程跟踪", "优先处理"],
    icon: "truck"
  },
  {
    id: 4,
    title: "卡车运输服务",
    description: "提供美西地区的卡车运输服务，包括私人仓和FBA仓库配送",
    features: ["多种车型", "按时配送", "安全可靠", "价格透明"],
    icon: "truck-loaded"
  }
];

// 增值服务数据
export const valueAddedServices = [
  {
    id: 1,
    name: "一件代发快递包装和附单服务",
    type: "更换包装服务",
    unit: "每件",
    price: "2",
    description: "适用于产品包装不符合快递派送要求的货物，包括为货物添加气泡膜、纸箱等包装材料"
  },
  {
    id: 2,
    name: "打包服务",
    type: "打包服务",
    unit: "每单",
    price: "2",
    description: "适用于无产品包装一件代发货物，包括为货物添加包装材料并打包"
  },
  {
    id: 3,
    name: "附单服务",
    type: "附单服务",
    unit: "每个密封口袋",
    price: "1",
    description: "适用于需要额外附装箱单PACKING SLIP的一件代发货物"
  },
  {
    id: 4,
    name: "拦截服务",
    type: "拦截收货服务",
    unit: "每件",
    price: "5",
    description: "拦截完成后，货物退回，仓库接收"
  },
  {
    id: 5,
    name: "拍照服务",
    type: "操作拍照",
    unit: "每张",
    price: "1",
    description: "操作时拍照，可指定位置"
  }
];

// 价格体系数据
export const pricingSystem = {
  currency: {
    quote: "USD",
    settlement: "RMB"
  },
  volumeWeight: "体积重 = 长×宽×高/6000，实重与体积重取大优先",
  discount: "2000PCS以上数量，可单独申请折扣",
  mainServices: [
    {
      name: "入库费",
      price: "2.5$/pcs",
      note: "拍照加1$，每5磅内2$，10磅内3.5$，15磅内5$，20磅内6.5$"
    },
    {
      name: "码头拖柜",
      price: "650$/柜",
      note: "车架费40$/天（minimum 3 days），45尺柜子车架50$/天"
    },
    {
      name: "CLEAN TRUCK FEE",
      price: "20$/柜"
    },
    {
      name: "PIER PASS",
      price: "72$/柜"
    }
  ]
};

// 物流分区价格数据
export const logisticsPricing = [
  { startWeight: "1LB", endWeight: "1.9999", zones: [3.99, 3.99, 3.99, 4.31, 4.42, 4.63, 4.91, 5.42] },
  { startWeight: "2LB", endWeight: "2.9999", zones: [4.38, 4.52, 5.22, 5.78, 6.01, 6.45, 7.39, 7.88] },
  { startWeight: "3LB", endWeight: "3.9999", zones: [5.09, 6.14, 6.44, 6.47, 7.01, 7.57, 8.12, 8.98] },
  { startWeight: "4LB", endWeight: "4.9999", zones: [6.19, 6.33, 6.69, 7.87, 8.04, 8.78, 9.98, 10.22] },
  { startWeight: "5LB", endWeight: "5.9999", zones: [6.62, 6.66, 6.94, 8.10, 8.44, 9.76, 10.86, 11.08] },
  { startWeight: "6LB+", endWeight: "6.9999+", zones: [6.81, 6.85, 7.33, 8.53, 9.05, 10.95, 11.92, 12.19] }
];

// 仓库信息数据
export const warehouseInfo = {
  locations: [
    {
      name: "Chino分仓",
      address: "Chino, CA 91710",
      features: ["现代化仓储设施", "专业管理团队", "便捷交通"]
    },
    {
      name: "Ontario分仓",
      address: "Ontario, CA 91761",
      features: ["大型仓储空间", "高效操作流程", "靠近主要交通枢纽"]
    }
  ],
  advantages: [
    "自营仓库，位置优越",
    "完整服务链，从清关到配送",
    "灵活定价，差异化服务",
    "增值服务，满足个性化需求",
    "透明价格，便于成本核算",
    "FBA专业服务，熟悉平台规则"
  ]
};

// FBA配送信息
export const fbaDelivery = {
  maxPalletSize: "40\" * 48\" * 72\"",
  maxWeight: "1,200LB",
  note: "覆盖多个FBA仓库代码，如ONT8、LGB8、LAX9等"
};

// 联系信息
export const contactInfo = {
  email: "contact@anvitek.com",
  phone: "+1 (213) 555-1234",
  address: "2000 E Industrial Way, Santa Ana, CA 92705, USA",
  workingHours: "周一至周五: 9:00 - 18:00 (PST)"
};
