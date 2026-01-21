export const HQ_STORE_ENTRY_DEMO = {
  id: "hq",
  name: "门店名称厦门思明区位置",
  yinbaoAccount: "YERWREWR",
  brandName: "金银花品牌",
  brandId: "23213213",
  companyName: "厦门市有限公司",
  wechatApplicationNo: "34324328492389432984",
  status: "active",
  entryInfo: {
    province: "福建省",
    city: "厦门市",
    district: "思明区",
    streetAddress: "莲前西路 100 号（示例）"
  }
};

export const STORE_ENTRY_DEMO_LIST = [
  {
    id: "s1",
    name: "银豹付 · 徐汇店",
    yinbaoAccount: "yb_100200",
    regionName: "思明区域",
    paymentMerchantNo: "MCHT20260121001",
    wechatStoreId: "WXSTORE_10001",
    wechatStoreName: "零售小卖部001",
    submittedAt: "",
    status: "unsubmitted",
    entryInfo: {
      addressSupplement: "商场北门入口旁（示例）",
      merchantCode: "SHOP_001",
      businessHours: [{ start: "09:00", end: "18:00" }],
      storePhone: "13800000001"
    }
  },
  {
    id: "s2",
    name: "银豹付 · 浦东店",
    yinbaoAccount: "yb_100201",
    regionName: "思明区域",
    paymentMerchantNo: "MCHT20260121002",
    wechatStoreId: "WXSTORE_10002",
    wechatStoreName: "零售小卖部002",
    submittedAt: "2026-01-21 10:20",
    status: "pending",
    entryInfo: {
      province: "上海市",
      city: "上海市",
      district: "浦东新区",
      streetAddress: "世纪大道 1000 号",
      addressSupplement: "靠近 2 号电梯（示例）",
      merchantCode: "SHOP_002",
      businessHours: [
        { start: "09:30", end: "12:00" },
        { start: "13:30", end: "20:00" }
      ],
      storePhone: "13800000002"
    }
  },
  {
    id: "s3",
    name: "银豹付 · 闵行店",
    yinbaoAccount: "yb_100202",
    regionName: "思明区域",
    paymentMerchantNo: "MCHT20260121003",
    wechatStoreId: "WXSTORE_10003",
    wechatStoreName: "零售小卖部003",
    submittedAt: "2026-01-20 18:40",
    status: "rejected",
    rejectionReason: "资料与门店信息不一致，请修改后重新提交。",
    entryInfo: {
      province: "上海市",
      city: "上海市",
      district: "闵行区",
      streetAddress: "吴中路 888 号",
      addressSupplement: "招牌需与营业执照一致（示例）",
      merchantCode: "SHOP_003",
      businessHours: [{ start: "10:00", end: "22:00" }],
      storePhone: "13800000003"
    }
  },
  {
    id: "s4",
    name: "银豹付 · 静安店",
    yinbaoAccount: "yb_100203",
    regionName: "浙江视频股份有限公司份有限公司换行样式(fuz2ng_11)",
    paymentMerchantNo: "MCHT20260121004",
    wechatStoreId: "WXSTORE_10004",
    wechatStoreName: "静安门店",
    submittedAt: "2026-01-19 09:15",
    status: "unsubmitted",
    entryInfo: {
      province: "上海市",
      city: "上海市",
      district: "静安区",
      streetAddress: "南京西路 1200 号"
    }
  },
  {
    id: "s5",
    name: "银豹付 · 黄浦店",
    yinbaoAccount: "yb_100204",
    regionName: "浙江视频股份有限公司份有限公司换行样式(fuz2ng_11)",
    paymentMerchantNo: "MCHT20260121005",
    wechatStoreId: "WXSTORE_10005",
    wechatStoreName: "黄浦门店",
    submittedAt: "2026-01-18 12:05",
    status: "pending",
    entryInfo: {
      province: "上海市",
      city: "上海市",
      district: "黄浦区",
      streetAddress: "淮海中路 666 号"
    }
  },
  {
    id: "s6",
    name: "银豹付 · 长宁店",
    yinbaoAccount: "yb_100205",
    regionName: "浙江视频股份有限公司",
    paymentMerchantNo: "MCHT20260121006",
    wechatStoreId: "WXSTORE_10006",
    wechatStoreName: "长宁门店",
    submittedAt: "",
    status: "unsubmitted",
    entryInfo: {}
  },
  {
    id: "s7",
    name: "银豹付 · 厦门店",
    yinbaoAccount: "yb_100206",
    regionName: "思明区域",
    paymentMerchantNo: "MCHT20260121007",
    wechatStoreId: "WXSTORE_10007",
    wechatStoreName: "厦门门店",
    submittedAt: "2026-01-10 15:32",
    status: "voided",
    entryInfo: {}
  },
  {
    id: "s8",
    name: "银豹付 · 已生效示例店",
    yinbaoAccount: "yb_100207",
    regionName: "思明区域",
    paymentMerchantNo: "MCHT20260121008",
    wechatStoreId: "WXSTORE_10008",
    wechatStoreName: "已生效门店",
    submittedAt: "2026-01-08 11:20",
    status: "active",
    entryInfo: {
      province: "福建省",
      city: "厦门市",
      district: "思明区",
      streetAddress: "嘉禾路 88 号（示例）"
    }
  }
];

export function findStoreById(storeId) {
  const id = String(storeId || "");
  if (id === HQ_STORE_ENTRY_DEMO.id) return HQ_STORE_ENTRY_DEMO;
  return STORE_ENTRY_DEMO_LIST.find((item) => item.id === id);
}
