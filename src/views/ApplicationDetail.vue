<template>
  <div class="page">
    <div class="nav">
      <div class="back-btn" role="button" aria-label="返回" @click="onBack">
        <van-icon name="arrow-left" />
      </div>
      <div class="nav-title">申请单</div>
      <div class="nav-right" />
    </div>

    <div class="content">
      <div class="card">
        <div class="card-head">
          <div class="card-title">申请信息</div>
          <van-tag v-if="stageText" :color="stageBgColor" :text-color="stageTextColor" class="tag">
            {{ stageText }}
          </van-tag>
        </div>
        <van-cell-group class="yb-kv-cell">
          <van-cell
            title="申请单编号"
            :value="data.applicationNo || '-'"
            :clickable="!!data.applicationNo"
            @click="copyNo"
          >
            <template #right-icon>
              <span
                v-if="data.applicationNo"
                class="copy-icon"
                role="button"
                aria-label="复制申请单编号"
                @click.stop="copyNo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 32 32"
                  fill="none"
                >
                  <path
                    d="M8 6.56787H21C21.1381 6.56787 21.25 6.6798 21.25 6.81787V20.8179C21.25 20.9559 21.1381 21.0679 21 21.0679H8C7.86193 21.0679 7.75 20.9559 7.75 20.8179V6.81787C7.75 6.6798 7.86193 6.56787 8 6.56787Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                  />
                  <path
                    d="M3 2.56787H16C16.1381 2.56787 16.25 2.6798 16.25 2.81787V16.8179C16.25 16.9559 16.1381 17.0679 16 17.0679H3C2.86193 17.0679 2.75 16.9559 2.75 16.8179V2.81787C2.75 2.6798 2.86193 2.56787 3 2.56787Z"
                    fill="white"
                    stroke="currentColor"
                    stroke-width="1.5"
                  />
                  <line
                    x1="6.75"
                    y1="7.06787"
                    x2="12.25"
                    y2="7.06787"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="square"
                  />
                  <line
                    x1="6.75"
                    y1="11.0679"
                    x2="9.25"
                    y2="11.0679"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="square"
                  />
                </svg>
              </span>
            </template>
          </van-cell>
          <van-cell title="银豹账号" :value="data.yinbaoAccount || '-'" />
          <van-cell title="门店名称">
            <template #default>
              <div class="store-value">
                <span class="store-value-name">{{ data.storeName || "-" }}</span>
                <van-tag
                  v-if="data.isHeadquarters"
                  plain
                  color="#DCDFE6"
                  text-color="#212121"
                  class="store-hq-tag"
                >
                  总部
                </van-tag>
              </div>
            </template>
          </van-cell>
        </van-cell-group>
      </div>

      <div class="card">
        <div class="card-head">
          <div class="card-title">管理员信息</div>
        </div>
        <van-cell-group class="yb-kv-cell">
          <van-cell title="超级管理员姓名" :value="data.adminName || '-'" />
          <van-cell title="证件类型" :value="data.idType || '-'" />
          <van-cell title="管理员证件号" :value="data.idNo || '-'" />
        </van-cell-group>
      </div>

      <div class="card">
        <div class="card-head">
          <div class="card-title">品牌基础信息</div>
        </div>
        <van-cell-group class="yb-kv-cell">
          <van-cell title="主体类型" :value="subjectTypeText" />
          <van-cell title="主体名称" :value="data.subjectName || '-'" />
          <van-cell title="统一社会信用代码" :value="data.uscc || '-'" />
          <van-cell title="品牌名称" :value="data.brandName || '-'" />
          <van-cell title="品牌LOGO">
            <template #default>
              <div class="file-value">
                <img
                  v-if="data.brandLogoPreview"
                  class="file-thumb"
                  :src="data.brandLogoPreview"
                  alt="品牌LOGO"
                />
                <span class="file-text">{{ brandLogoText }}</span>
              </div>
            </template>
          </van-cell>
        </van-cell-group>
      </div>

      <div class="card">
        <div class="card-head">
          <div class="card-title">商标认证信息</div>
        </div>
        <van-cell-group class="yb-kv-cell">
          <van-cell title="商标信息" :value="trademarkText" />

          <template v-if="data.trademark === 'has'">
            <van-cell title="商标注册证">
              <template #default>
                <div class="file-value">
                  <img
                    v-if="data.trademarkCertPreview"
                    class="file-thumb"
                    :src="data.trademarkCertPreview"
                    alt="商标注册证"
                  />
                  <span class="file-text">{{ trademarkCertText }}</span>
                </div>
              </template>
            </van-cell>
            <van-cell title="商标名称" :value="data.trademarkName || '-'" />
            <van-cell title="商标注册号" :value="data.trademarkRegNo || '-'" />
            <van-cell title="有效开始日期" :value="data.trademarkStart || '-'" />
            <van-cell title="有效结束日期" :value="data.trademarkEnd || '-'" />
            <van-cell title="商标国际分类" :value="data.trademarkClass || '-'" />
            <van-cell title="商标注册人" :value="data.trademarkOwner || '-'" />
          </template>
        </van-cell-group>
      </div>

      <div class="card">
        <div class="card-head">
          <div class="card-title">交易场景类型</div>
        </div>
        <van-cell-group class="yb-kv-cell">
          <van-cell title="请选择" :value="scenesText" />
        </van-cell-group>
      </div>
    </div>

    <div class="bottom-bar">
      <div class="bottom-inner">
        <van-button
          type="default"
          class="action-button action-button--secondary"
          @click="onWithdraw"
        >
          撤销
        </van-button>
        <van-button type="primary" class="action-button action-button--primary" @click="onEdit">
          编辑
        </van-button>
      </div>
    </div>
  </div>
</template>

<script>
import { Dialog, Toast } from "vant";

const STORAGE_KEY = "yinbaofu_last_brand_apply";
const DEMO_APPLY_DATA = {
  yinbaoAccount: "YERWREWR",
  storeName: "门店名称厦门思明区位置",
  isHeadquarters: true,
  adminName: "张三",
  idType: "身份证",
  idNo: "310101199001011234",
  subjectType: "enterprise",
  subjectName: "示例（上海）信息科技有限公司",
  uscc: "91310110MA1G9ABC1X",
  brandName: "银豹付",
  brandLogoName: "logo.png",
  brandLogoPreview: "",
  trademark: "has",
  trademarkCertName: "trademark.png",
  trademarkCertPreview: "",
  trademarkName: "银豹付",
  trademarkRegNo: "TM12345678",
  trademarkStart: "2024-01-01",
  trademarkEnd: "2034-01-01",
  trademarkClass: "35",
  trademarkOwner: "示例（上海）信息科技有限公司",
  scenes: ["paycode", "miniprogram"],
  applicationNo: "AP202601150001"
};

export default {
  name: "ApplicationDetail",
  data() {
    return {
      isDemo: false,
      data: {
        yinbaoAccount: "",
        storeName: "",
        isHeadquarters: false,
        adminName: "",
        idType: "",
        idNo: "",
        subjectType: "",
        subjectName: "",
        uscc: "",
        brandName: "",
        brandLogoName: "",
        brandLogoPreview: "",
        trademark: "none",
        trademarkCertName: "",
        trademarkCertPreview: "",
        trademarkName: "",
        trademarkRegNo: "",
        trademarkStart: "",
        trademarkEnd: "",
        trademarkClass: "",
        trademarkOwner: "",
        scenes: [],
        applicationNo: ""
      }
    };
  },
  created() {
    this.isDemo = String(this.$route?.query?.demo || "") === "1";
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) this.data = { ...this.data, ...JSON.parse(raw) };
    } catch (e) {
      // ignore
    }
    if (!this.data.applicationNo && this.isDemo) {
      this.data = { ...this.data, ...DEMO_APPLY_DATA };
    }
  },
  computed: {
    stage() {
      return String(this.$route?.query?.stage || "");
    },
    subjectTypeText() {
      if (this.data.subjectType === "enterprise") return "企业";
      if (this.data.subjectType === "sole") return "个体户";
      return this.data.subjectType || "-";
    },
    trademarkText() {
      if (this.data.trademark === "has") return "有商标";
      if (this.data.trademark === "none") return "无商标";
      return this.data.trademark || "-";
    },
    scenesText() {
      const map = {
        paycode: "付款码支付",
        miniprogram: "小程序支付"
      };
      const scenes = Array.isArray(this.data.scenes) ? this.data.scenes : [];
      const text = scenes.map((key) => map[key] || key).filter(Boolean).join("、");
      return text || "-";
    },
    brandLogoText() {
      if (this.data.brandLogoName) return this.data.brandLogoName;
      if (this.data.brandLogoPreview) return "已上传";
      if (this.isDemo) return "已上传（示例）";
      return "-";
    },
    trademarkCertText() {
      if (this.data.trademarkCertName) return this.data.trademarkCertName;
      if (this.data.trademarkCertPreview) return "已上传";
      if (this.isDemo) return "已上传（示例）";
      return "-";
    },
    stageText() {
      if (this.stage === "authorized") return "待授权";
      if (this.stage === "rejected") return "驳回";
      if (this.stage === "review") return "待审核";
      return "";
    },
    stageBgColor() {
      if (this.stage === "rejected") return "#FFF1F0";
      if (this.stage === "review") return "#E6F4FF";
      if (this.stage === "authorized") return "#F5F5F5";
      return "#F5F5F5";
    },
    stageTextColor() {
      if (this.stage === "rejected") return "var(--yb-color-danger)";
      if (this.stage === "review") return "#2878FF";
      if (this.stage === "authorized") return "#8C8C8C";
      return "#8C8C8C";
    }
  },
  methods: {
    onBack() {
      if (this.$router) this.$router.back();
    },
    async onWithdraw() {
      try {
        await Dialog.confirm({
          title: "确认撤销申请？",
          message: "撤销后需重新提交申请",
          confirmButtonText: "确认撤销",
          cancelButtonText: "取消"
        });
      } catch (e) {
        return;
      }

      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        // ignore
      }
      Toast.success("已撤销（示例）");
      if (this.$router) this.$router.replace({ name: "Home" });
    },
    onEdit() {
      if (this.$router) this.$router.replace({ name: "Home" });
    },
    async copyNo() {
      const text = this.data.applicationNo;
      if (!text) return;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          Toast.success("已复制");
          return;
        }
      } catch (e) {
        // fallback below
      }

      try {
        const input = document.createElement("input");
        input.value = text;
        input.setAttribute("readonly", "readonly");
        input.style.position = "fixed";
        input.style.top = "-1000px";
        input.style.left = "-1000px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        Toast.success("已复制");
      } catch (e) {
        Toast("复制失败，请手动复制");
      }
    }
  }
};
</script>

<style scoped>
.page {
  min-height: 100%;
  background: #f2f3f5;
  padding-bottom: calc(env(safe-area-inset-bottom) + 76px);
  box-sizing: border-box;
}
.nav {
  height: calc(env(safe-area-inset-top) + 44px);
  padding-top: env(safe-area-inset-top);
  display: flex;
  align-items: center;
  padding-left: 4px;
  padding-right: 16px;
  box-sizing: border-box;
  background: #fff;
}
.back-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #212121;
}
.nav-title {
  flex: 1;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  color: #212121;
}
.nav-right {
  width: 44px;
  height: 44px;
}
.content {
  padding: var(--yb-page-padding);
  box-sizing: border-box;
}
.card {
  background: #fff;
  border-radius: var(--yb-card-radius);
  overflow: hidden;
  margin-bottom: var(--yb-card-gap);
}
.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px var(--yb-cell-padding-x) 8px;
}
.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #212121;
}
.store-value {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  justify-content: flex-start;
  width: auto;
}
.store-value-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.store-hq-tag {
  border: 1px solid #dcdfe6 !important;
  background: #fff !important;
  flex: 0 0 auto;
}
.tag {
  border: none;
  flex: 0 0 auto;
}
.copy-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 20px;
  width: 20px;
  height: 20px;
  line-height: 0;
  color: #818181;
  cursor: pointer;
  overflow: visible;
}
.copy-icon svg {
  width: 20px;
  height: 20px;
  display: block;
  overflow: visible;
}
.file-value {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.file-thumb {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  object-fit: cover;
  border: 1px solid #e0e0e0;
  flex: 0 0 auto;
}
.file-text {
  color: rgba(33, 33, 33, 0.65);
  font-size: 13px;
  line-height: 16px;
}
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
  background: #fff;
  border-top: 1px solid #ebedf0;
}
.bottom-inner {
  width: 375px;
  max-width: calc(100% - (var(--yb-page-padding) * 2));
  margin: 0 auto;
  padding: 12px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
}
.action-button {
  flex: 1;
  min-width: 0;
  height: 40px;
  font-size: 15px;
  font-weight: 700;
  border-radius: var(--yb-card-radius);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
  box-sizing: border-box;
}
.action-button.action-button--primary {
  color: #fff !important;
  background: var(--yb-color-primary) !important;
  border-color: var(--yb-color-primary) !important;
}
.action-button.action-button--secondary {
  color: #212121 !important;
  background: #fff !important;
  border: 1px solid #dcdfe6 !important;
}
</style>
