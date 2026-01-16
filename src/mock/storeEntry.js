export const HQ_STORE_ENTRY_DEMO = {
  id: "hq",
  name: "门店名称厦门思明区位置",
  yinbaoAccount: "YERWREWR",
  brandName: "银豹付",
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
    status: "unsubmitted",
    entryInfo: {}
  },
  {
    id: "s2",
    name: "银豹付 · 浦东店",
    yinbaoAccount: "yb_100201",
    status: "pending",
    entryInfo: {
      province: "上海市",
      city: "上海市",
      district: "浦东新区",
      streetAddress: "世纪大道 1000 号"
    }
  },
  {
    id: "s3",
    name: "银豹付 · 闵行店",
    yinbaoAccount: "yb_100202",
    status: "rejected",
    rejectionReason: "资料与门店信息不一致，请修改后重新提交。",
    entryInfo: {
      province: "上海市",
      city: "上海市",
      district: "闵行区",
      streetAddress: "吴中路 888 号"
    }
  },
  {
    id: "s4",
    name: "银豹付 · 静安店",
    yinbaoAccount: "yb_100203",
    status: "approved",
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
    status: "unsubmitted",
    entryInfo: {}
  }
];

export function findStoreById(storeId) {
  const id = String(storeId || "");
  if (id === HQ_STORE_ENTRY_DEMO.id) return HQ_STORE_ENTRY_DEMO;
  return STORE_ENTRY_DEMO_LIST.find((item) => item.id === id);
}
