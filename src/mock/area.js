export const AREA_LIST = {
  province_list: {
    110000: "北京市",
    310000: "上海市"
  },
  city_list: {
    110100: "北京市",
    310100: "上海市"
  },
  county_list: {
    110101: "东城区",
    110102: "西城区",
    110105: "朝阳区",

    310101: "黄浦区",
    310104: "徐汇区",
    310105: "长宁区",
    310106: "静安区",
    310112: "闵行区",
    310115: "浦东新区"
  }
};

export function findCountyCodeByName(countyName) {
  const name = String(countyName || "").trim();
  if (!name) return "";
  const entries = Object.entries(AREA_LIST.county_list);
  const found = entries.find(([, value]) => value === name);
  return found ? found[0] : "";
}

