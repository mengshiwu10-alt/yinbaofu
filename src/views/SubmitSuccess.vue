<template>
  <div class="page">
    <div class="nav">
      <div class="back-btn" role="button" aria-label="返回" @click="onBack">
        <van-icon name="arrow-left" />
      </div>
      <div class="nav-title">提交成功</div>
      <div class="nav-right" />
    </div>

    <div class="content">
      <div class="status">
        <div class="status-icon" :class="{ 'status-icon--rejected': statusStage === 'rejected' }">
          <svg
            v-if="statusStage === 'rejected'"
            class="status-svg status-svg--rejected"
            xmlns="http://www.w3.org/2000/svg"
            width="44"
            height="44"
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20C0 8.95431 8.95431 0 20 0ZM18 27V31H22V27H18ZM18 9V23H22V9H18Z"
              fill="#FFAB00"
            />
          </svg>
          <van-icon v-else :name="statusIcon" size="44" />
        </div>
        <div class="status-title">{{ statusTitle }}</div>
        <div
          class="status-subtitle"
          :class="{ 'status-subtitle--danger': statusStage === 'rejected' }"
        >
          {{ statusSubtitle }}
        </div>
      </div>

      <div v-if="statusStage === 'review'" class="card">
        <div class="card-title">申请信息</div>
        <van-cell-group class="yb-kv-cell">
          <van-cell title="主体名称" :value="data.subjectName || '-'" />
          <van-cell title="统一社会信用代码" :value="data.uscc || '-'" />
          <van-cell title="品牌名称" :value="data.brandName || '-'" />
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
                  viewBox="0 0 24 24"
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
        </van-cell-group>
        <div class="footer">
          <div class="review-actions">
            <van-button
              type="default"
              class="action-button action-button--secondary"
              @click="withdrawApplication"
            >
              撤销申请
            </van-button>
            <van-button
              type="primary"
              class="action-button action-button--primary"
              @click="viewApplication"
            >
              查看申请单
            </van-button>
          </div>
        </div>
      </div>

      <div v-else-if="statusStage === 'authorized'" class="authorize-card">
        <div class="qr-placeholder">
          <div class="qr-placeholder-inner">
            <span>授权二维码</span>
            <span>（仅示意）</span>
          </div>
        </div>
        <van-cell-group class="yb-kv-cell">
          <van-cell title="主体名称" :value="data.subjectName || '-'" />
          <van-cell title="统一社会信用代码" :value="data.uscc || '-'" />
          <van-cell title="品牌名称" :value="data.brandName || '-'" />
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
                  viewBox="0 0 24 24"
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
        </van-cell-group>
        <div class="authorize-actions">
          <van-button
            type="default"
            class="action-button action-button--secondary"
            @click="revokeApplication"
          >
            撤销申请
          </van-button>
          <van-button
            type="default"
            class="action-button action-button--secondary"
            @click="viewApplication"
          >
            查看申请单
          </van-button>
          <van-button
            type="primary"
            class="action-button action-button--primary"
            @click="saveQr"
          >
            保存二维码
          </van-button>
        </div>
      </div>

      <div v-else-if="statusStage === 'rejected'" class="status-panels">
        <div class="authorize-card">
          <van-cell-group class="yb-kv-cell">
            <van-cell title="主体名称" :value="data.subjectName || '-'" />
            <van-cell title="统一社会信用代码" :value="data.uscc || '-'" />
            <van-cell title="品牌名称" :value="data.brandName || '-'" />
            <van-cell
              title="申请单编号"
              :value="data.applicationNo || '-'"
              :clickable="!!data.applicationNo"
              @click="copyNo"
            />
          </van-cell-group>

          <div class="authorize-actions">
            <van-button
              type="default"
              class="action-button action-button--secondary"
              @click="withdrawApplication"
            >
              撤销申请
            </van-button>
            <van-button
              type="default"
              class="action-button action-button--secondary"
              @click="viewApplication"
            >
              查看申请单
            </van-button>
            <van-button
              type="primary"
              class="action-button action-button--primary"
              @click="editApplication"
            >
              编辑
            </van-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Dialog, Toast } from "vant";

const STORAGE_KEY = "yinbaofu_last_brand_apply";
const DEMO_APPLY_DATA = {
  subjectName: "示例（上海）信息科技有限公司",
  uscc: "91310110MA1G9ABC1X",
  brandName: "银豹付",
  applicationNo: "AP202601150001"
};

export default {
  name: "SubmitSuccess",
  data() {
    return {
      isDemo: false,
      data: {
        subjectName: "",
        uscc: "",
        brandName: "",
        applicationNo: ""
      },
      qrData:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAABmJLR0QA/wD/AP+gvaeTAAABRklEQVR4nO3QQQEAIAwEsf9d2dMghLEcyM+14PvUZJAGziG+AAAAAAC8MPsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAr7sYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAH4rOAAE86nncAAAAAElFTkSuQmCC",
      rejectionReason: "资料与公示信息不一致，请重新提交。",
      qrSaved: false
    };
  },
  created() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) this.data = { ...this.data, ...JSON.parse(raw) };
    } catch (e) {
      // ignore
    }

    this.isDemo = String(this.$route?.query?.demo || "") === "1";
    if (!this.data.applicationNo) {
      if (this.isDemo) {
        this.data = { ...this.data, ...DEMO_APPLY_DATA };
      } else {
        this.goHome();
      }
    }
  },
  computed: {
    statusStage() {
      return this.$route.query.stage || "review";
    },
    statusIcon() {
      if (this.statusStage === "rejected") return "info-o";
      return "checked";
    },
    statusTitle() {
      switch (this.statusStage) {
        case "authorized":
          return "已提交，待品牌管理员授权";
        case "rejected":
          return "审核驳回";
        default:
          return "授权成功，待微信平台审核";
      }
    },
    statusSubtitle() {
      switch (this.statusStage) {
        case "authorized":
          return "请品牌管理员扫码或保存二维码完成授权";
        case "rejected":
          return this.rejectionReason;
        default:
          return "预计1-3个工作日完成审核";
      }
    }
  },
  methods: {
    async confirmWithdraw() {
      await Dialog.confirm({
        title: "确认撤销申请？",
        message: "撤销后需重新提交申请",
        confirmButtonText: "确认",
        cancelButtonText: "取消"
      });
    },
    onBack() {
      if (this.$router) this.$router.back();
    },
    goHome() {
      this.$router.replace({ name: "Home" });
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
    },
    saveQr() {
      if (!this.qrData) return;
      const anchor = document.createElement("a");
      anchor.href = this.qrData;
      anchor.download = "授权二维码.png";
      anchor.click();
      Toast.success("二维码已准备下载");
    },
    async revokeApplication() {
      try {
        await this.confirmWithdraw();
      } catch (e) {
        return;
      }
      Toast("申请已撤销（示例）");
    },
    async withdrawApplication() {
      try {
        await this.confirmWithdraw();
      } catch (e) {
        return;
      }
      Toast("申请已撤销（示例）");
    },
    editApplication() {
      this.goHome();
    },
    viewApplication() {
      this.$router.push({
        name: "ApplicationDetail",
        query: {
          stage: this.statusStage,
          ...(String(this.$route?.query?.demo || "") ? { demo: this.$route.query.demo } : {})
        }
      });
    }
  }
};
</script>

<style scoped>
.page {
  min-height: 100%;
  background: #f2f3f5;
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
.status {
  padding: 12px 0 16px;
  text-align: center;
}
.status-icon {
  width: 44px;
  height: 44px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #00c853;
}
.status-svg {
  display: block;
}
.status-title {
  margin-top: 8px;
  font-size: 16px;
  font-weight: 700;
  color: #212121;
}
.status-subtitle {
  margin-top: 6px;
  font-size: 13px;
  color: rgba(33, 33, 33, 0.65);
}
.status-subtitle.status-subtitle--danger {
  color: var(--yb-color-danger);
}
.card {
  background: #fff;
  border-radius: var(--yb-card-radius);
  overflow: hidden;
}
.card-title {
  padding: 12px var(--yb-cell-padding-x) 8px;
  font-size: 14px;
  font-weight: 600;
  color: #212121;
}
.van-cell__title,
.van-cell__value {
  font-size: 15px;
  color: #212121;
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
.footer {
  padding: 12px var(--yb-cell-padding-x) 16px;
  box-sizing: border-box;
}
.review-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.status-panels {
  margin-top: 12px;
}
.qr-block {
  margin: 12px 0;
  text-align: center;
}
.qr-block img {
  width: 120px;
  height: 120px;
  border-radius: var(--yb-card-radius);
  border: 1px solid #e0e0e0;
  object-fit: cover;
}
.qr-label {
  margin-top: 6px;
  font-size: 12px;
  color: #969799;
}
.authorize-card {
  background: #fff;
  border-radius: var(--yb-card-radius);
  padding: var(--yb-cell-padding-x);
  margin-top: 12px;
}
.qr-placeholder {
  width: 160px;
  height: 160px;
  border-radius: var(--yb-card-radius);
  border: 1px dashed #dcdfe6;
  background: #f6f6f8;
  text-align: center;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.qr-placeholder-inner {
  color: #9aa0a6;
  font-size: 12px;
  line-height: 1.6;
}
.authorize-qr {
  margin-bottom: 16px;
}
.authorize-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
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
  background: #2878ff !important;
  border-color: #2878ff !important;
}
.action-button.action-button--secondary {
  color: #212121 !important;
  background: #fff !important;
  border: 1px solid #dcdfe6 !important;
}
</style>
