<template>
  <div class="page">
    <div class="hero">
      <div class="hero-nav">
        <div class="back-btn" role="button" aria-label="返回" @click="onBack">
          <van-icon name="arrow-left" />
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-title">入驻微信品牌</div>
        <div class="hero-subtitle">仅需3步，极速投放</div>
      </div>
    </div>

    <div class="content">
      <van-form @submit="onSubmit" @failed="onFailed" :validate-first="!SKIP_VALIDATION">
        <div class="card">
          <div class="card-title">管理员信息</div>
          <van-field
            v-model.trim="form.adminName"
            name="adminName"
            label="超级管理员姓名"
            required
            placeholder="请输入"
            :rules="[{ required: true, message: '请输入超级管理员姓名' }]"
          />
          <van-field
            readonly
            clickable
            name="idType"
            label="证件类型"
            required
            v-model="form.idType"
            placeholder="请选择"
            right-icon="arrow"
            :rules="[{ required: true, message: '请选择证件类型' }]"
            @click="showIdTypePicker = true"
          />
          <van-field
            v-model.trim="form.idNo"
            name="idNo"
            label="管理员证件号"
            required
            placeholder="请输入"
            :rules="[{ required: true, message: '请输入管理员证件号' }]"
          />
        </div>

        <div class="card">
          <div class="card-title">品牌基础信息</div>

          <van-field
            name="subjectType"
            label="主体类型"
            required
            :value="form.subjectType"
            :rules="[{ required: true, message: '请选择主体类型' }]"
          >
            <template #input>
              <van-radio-group v-model="form.subjectType" direction="horizontal">
                <van-radio name="enterprise">企业</van-radio>
                <van-radio name="sole">个体户</van-radio>
              </van-radio-group>
            </template>
          </van-field>

          <van-field
            v-model.trim="form.subjectName"
            name="subjectName"
            label="主体名称"
            required
            placeholder="请输入"
            :rules="[{ required: true, message: '请输入主体名称' }]"
          />
          <van-field
            v-model.trim="form.uscc"
            name="uscc"
            label="统一社会信用代码"
            required
            placeholder="18位，数字或大写字母"
            :rules="[
              { required: true, message: '请输入统一社会信用代码' },
              { validator: validateUscc, message: '统一社会信用代码格式不正确' }
            ]"
          />
          <van-field
            v-model.trim="form.brandName"
            name="brandName"
            label="品牌名称"
            required
            placeholder="请输入"
            :rules="[{ required: true, message: '请输入品牌名称' }]"
          />

          <van-field
            name="brandLogo"
            label="品牌LOGO"
            required
            :value="form.brandLogo"
            :rules="[{ required: true, message: '请上传品牌 LOGO' }]"
          >
            <template #input>
              <van-uploader
                v-model="logoFileList"
                :max-count="1"
                :after-read="onLogoAfterRead"
                :before-read="onLogoBeforeRead"
                accept="image/jpeg,image/png"
                image-fit="cover"
              />
            </template>
          </van-field>
          <div class="tips logo-tips">
            <div>支持上传 jpg/png，最大 2MB。</div>
            <div>尺寸：不小于 200×200，不大于 256×256，宽高比 1:1。</div>
          </div>
        </div>

        <div class="card">
          <div class="card-title">商标认证信息</div>
          <van-field name="trademark" label="商标信息" :value="form.trademark">
            <template #input>
              <van-radio-group v-model="form.trademark" direction="horizontal">
                <van-radio name="has">有商标</van-radio>
                <van-radio name="none">无商标</van-radio>
              </van-radio-group>
            </template>
          </van-field>

          <div v-if="form.trademark === 'has'" class="trademark-extra">
            <van-field name="trademarkDoc" label="商标注册证" required>
              <template #input>
                <van-uploader
                  v-model="trademarkCertFileList"
                  :max-count="1"
                  :before-read="onTrademarkCertBeforeRead"
                  :after-read="onTrademarkCertAfterRead"
                  accept="image/jpeg,image/png"
                />
              </template>
            </van-field>
            <div class="tips">
              <div>请上传 jpg/png 图片，最大 2MB。</div>
            </div>

            <van-field
              v-model.trim="form.trademarkName"
              name="trademarkName"
              label="商标名称"
              placeholder="请输入"
              :rules="fieldRules('商标名称')"
            />
            <van-field
              v-model.trim="form.trademarkRegNo"
              name="trademarkRegNo"
              label="商标注册号"
              placeholder="请输入"
              :rules="fieldRules('商标注册号')"
            />
          <van-field
            v-model.trim="form.trademarkStart"
            name="trademarkStart"
            label="有效开始日期"
            placeholder="请选择"
            readonly
            clickable
            :value="form.trademarkStart"
            right-icon="arrow"
            :rules="fieldRules('有效开始日期')"
            @click="showTrademarkStartPicker = true"
          />
          <van-field
            v-model.trim="form.trademarkEnd"
            name="trademarkEnd"
            label="有效结束日期"
            placeholder="请选择"
            readonly
            clickable
            :value="form.trademarkEnd"
            right-icon="arrow"
            :rules="fieldRules('有效结束日期')"
            @click="showTrademarkEndPicker = true"
          />
            <van-field
              v-model.trim="form.trademarkClass"
              name="trademarkClass"
              label="商标国际分类"
              placeholder="请输入"
              :rules="fieldRules('商标国际分类')"
            />
            <van-field
              v-model.trim="form.trademarkOwner"
              name="trademarkOwner"
              label="商标注册人"
              placeholder="请输入"
              :rules="fieldRules('商标注册人')"
            />
          </div>
        </div>

        <div class="card">
          <div class="card-title">交易场景类型</div>
          <van-field
            name="scenes"
            label="请选择"
            required
            :value="form.scenes"
            :rules="[{ validator: validateScenes, message: '请选择交易场景类型' }]"
          >
            <template #input>
              <van-checkbox-group v-model="form.scenes" direction="horizontal">
                <van-checkbox name="paycode">付款码支付</van-checkbox>
                <van-checkbox name="miniprogram">小程序支付</van-checkbox>
              </van-checkbox-group>
            </template>
          </van-field>
        </div>

        <div class="footer">
          <van-button block type="primary" native-type="submit">提交申请</van-button>
          <div class="temp-entry">
            <van-button block type="default" plain @click="goStoreEntry">
              门店入驻
            </van-button>
          </div>
        </div>
      </van-form>
      <div class="debug-actions">
        <div class="debug-entry">
          <van-button size="small" plain @click="debugAuthorized">Entry 1</van-button>
          <div class="debug-label">授权扫码页</div>
        </div>
        <div class="debug-entry">
          <van-button size="small" plain @click="debugPending">Entry 2</van-button>
          <div class="debug-label">提交成功待审核</div>
        </div>
        <div class="debug-entry">
          <van-button size="small" plain @click="debugRejected">Entry 3</van-button>
          <div class="debug-label">审核驳回</div>
        </div>
      </div>
    </div>

    <van-popup v-model="showIdTypePicker" position="bottom" round>
      <van-picker
        show-toolbar
        title="选择证件类型"
        :columns="idTypeOptions"
        @confirm="onIdTypeConfirm"
        @cancel="showIdTypePicker = false"
      />
    </van-popup>

    <van-popup v-model="showTrademarkStartPicker" position="bottom" round>
      <van-datetime-picker
        type="date"
        title="有效开始日期"
        :min-date="new Date(2000, 0, 1)"
        :max-date="new Date(2100, 11, 31)"
        @confirm="onTrademarkStartConfirm"
        @cancel="showTrademarkStartPicker = false"
      />
    </van-popup>

    <van-popup v-model="showTrademarkEndPicker" position="bottom" round>
      <van-datetime-picker
        type="date"
        title="有效结束日期"
        :min-date="new Date(2000, 0, 1)"
        :max-date="new Date(2100, 11, 31)"
        @confirm="onTrademarkEndConfirm"
        @cancel="showTrademarkEndPicker = false"
      />
    </van-popup>

    <van-tabbar route fixed safe-area-inset-bottom>
      <van-tabbar-item replace to="/home">入驻</van-tabbar-item>
      <van-tabbar-item replace to="/profile">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script>
import { Toast } from "vant";

const STORAGE_KEY = "yinbaofu_last_brand_apply";
const SKIP_VALIDATION = true;

export default {
  name: "Home",
  computed: {
    SKIP_VALIDATION() {
      return SKIP_VALIDATION;
    }
  },
  created() {
    this.prefillSubjectInfo();
  },
  data() {
    return {
      showIdTypePicker: false,
      idTypeOptions: ["身份证", "护照", "其他"],
      showTrademarkStartPicker: false,
      showTrademarkEndPicker: false,
      form: {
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
        brandLogo: null
      },
      logoFileList: [],
      trademarkCertFileList: [],
      trademarkCertFile: null
    };
  },
  watch: {
    "form.trademark"(value) {
      if (value !== "has") {
        this.clearTrademarkFields();
      }
    }
  },
  methods: {
    readFileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    },
    prefillSubjectInfo() {
      const demoSubject = {
        subjectType: "enterprise",
        subjectName: "上海银豹信息科技有限公司（示例）",
        uscc: "91310115MA1K3K4K5L"
      };

      if (!this.form.subjectType) this.form.subjectType = demoSubject.subjectType;
      if (!this.form.subjectName) this.form.subjectName = demoSubject.subjectName;
      if (!this.form.uscc) this.form.uscc = demoSubject.uscc;
    },
    onBack() {
      if (this.$router) this.$router.back();
    },
    validateUscc(val) {
      if (!val) return false;
      return /^[0-9A-Z]{18}$/.test(String(val).trim());
    },
    validateScenes(val) {
      return Array.isArray(val) && val.length > 0;
    },
    onIdTypeConfirm(value) {
      const picked = Array.isArray(value) ? value[0] : value;
      this.form.idType = picked || "";
      this.showIdTypePicker = false;
    },
    onLogoBeforeRead(file) {
      const rawFile = Array.isArray(file) ? file[0] : file;
      if (!rawFile) return false;
      const isAllowedType =
        rawFile.type === "image/jpeg" || rawFile.type === "image/png";
      if (!isAllowedType) {
        Toast("仅支持 jpg/png 格式");
        return false;
      }
      const maxSize = 2 * 1024 * 1024;
      if (rawFile.size > maxSize) {
        Toast("图片不能超过 2MB");
        return false;
      }
      return true;
    },
    async onLogoAfterRead(file) {
      let objectUrl = "";
      try {
        const rawFile = file?.file;
        if (!rawFile) throw new Error("missing file");

        objectUrl = URL.createObjectURL(rawFile);
        const { width, height } = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve({ width: img.width, height: img.height });
          img.onerror = reject;
          img.src = objectUrl;
        });

        const min = 200;
        const max = 256;
        const ratioOk = Math.abs(width / height - 1) < 0.01;
        const sizeOk = width >= min && height >= min && width <= max && height <= max;
        if (!ratioOk || !sizeOk) {
          Toast("LOGO 尺寸或比例不符合要求");
          this.logoFileList = [];
          this.form.brandLogo = null;
          this.form.brandLogoName = "";
          this.form.brandLogoPreview = "";
          return;
        }

        this.form.brandLogo = rawFile;
        this.form.brandLogoName = rawFile.name || "";
        this.form.brandLogoPreview = await this.readFileAsDataUrl(rawFile);
      } catch (e) {
        Toast("图片读取失败，请重试");
        this.logoFileList = [];
        this.form.brandLogo = null;
        this.form.brandLogoName = "";
        this.form.brandLogoPreview = "";
      } finally {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
      }
    },
    onTrademarkCertBeforeRead(file) {
      const rawFile = Array.isArray(file) ? file[0] : file;
      if (!rawFile) return false;
      const isAllowedType =
        rawFile.type === "image/jpeg" || rawFile.type === "image/png";
      if (!isAllowedType) {
        Toast("商标注册证仅支持 jpg/png 格式");
        return false;
      }
      const maxSize = 2 * 1024 * 1024;
      if (rawFile.size > maxSize) {
        Toast("商标注册证不能超过 2MB");
        return false;
      }
      return true;
    },
    onTrademarkCertAfterRead(file) {
      const rawFile = file?.file;
      if (!rawFile) return;
      this.trademarkCertFile = rawFile;
      this.form.trademarkCertName = rawFile.name || "";
      this.readFileAsDataUrl(rawFile)
        .then((dataUrl) => {
          this.form.trademarkCertPreview = dataUrl;
        })
        .catch(() => {
          this.form.trademarkCertPreview = "";
        });
    },
    clearTrademarkFields() {
      this.form.trademarkCertName = "";
      this.form.trademarkCertPreview = "";
      this.form.trademarkName = "";
      this.form.trademarkRegNo = "";
      this.form.trademarkStart = "";
      this.form.trademarkEnd = "";
      this.form.trademarkClass = "";
      this.form.trademarkOwner = "";
      this.trademarkCertFileList = [];
      this.trademarkCertFile = null;
    },
    formatDate(value) {
      if (!value) return "";
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "";
      return date.toISOString().split("T")[0];
    },
    onTrademarkStartConfirm(value) {
      this.form.trademarkStart = this.formatDate(value);
      this.showTrademarkStartPicker = false;
    },
    onTrademarkEndConfirm(value) {
      this.form.trademarkEnd = this.formatDate(value);
      this.showTrademarkEndPicker = false;
    },
    fieldRules(label) {
      if (this.form.trademark !== "has") return [];
      return [{ required: true, message: `请输入${label}` }];
    },
    proceedSubmit() {
      const applicationNo = `AP${Date.now()}${Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, "0")}`;

      try {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            adminName: this.form.adminName,
            idType: this.form.idType,
            idNo: this.form.idNo,
            subjectType: this.form.subjectType,
            subjectName: this.form.subjectName,
            uscc: this.form.uscc,
            brandName: this.form.brandName,
            brandLogoName: this.form.brandLogoName,
            brandLogoPreview: this.form.brandLogoPreview,
            trademark: this.form.trademark,
            trademarkCertName: this.form.trademarkCertName,
            trademarkCertPreview: this.form.trademarkCertPreview,
            trademarkName: this.form.trademarkName,
            trademarkRegNo: this.form.trademarkRegNo,
            trademarkStart: this.form.trademarkStart,
            trademarkEnd: this.form.trademarkEnd,
            trademarkClass: this.form.trademarkClass,
            trademarkOwner: this.form.trademarkOwner,
            scenes: this.form.scenes,
            applicationNo
          })
        );
      } catch (e) {
        // ignore
      }

      this.$router.push({ name: "SubmitSuccess" });
    },
    onSubmit() {
      this.proceedSubmit();
    },
    onFailed() {
      if (SKIP_VALIDATION) {
        Toast("已临时跳过校验（可继续下一步）");
        this.proceedSubmit();
      }
    },
    debugAuthorized() {
      this.$router.push({
        name: "SubmitSuccess",
        query: { stage: "authorized", demo: "1" }
      });
    },
    debugPending() {
      this.$router.push({ name: "SubmitSuccess", query: { stage: "review", demo: "1" } });
    },
    debugRejected() {
      this.$router.push({
        name: "SubmitSuccess",
        query: { stage: "rejected", demo: "1" }
      });
    },
    goStoreEntry() {
      this.$router.push({ name: "StoreEntry" });
    }
  }
};
</script>

<style scoped>
.page {
  padding-bottom: 50px;
  min-height: 100%;
  box-sizing: border-box;
  background: #f2f3f5;
  position: relative;
}
.page::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 200px;
  background-color: #f2f3f5;
  background-image: linear-gradient(
      180deg,
      rgba(242, 243, 245, 0) 0%,
      #f2f3f5 100%
    ),
    url("/hero-bg.png");
  background-repeat: no-repeat;
  background-position: center top;
  background-size: 100% auto;
  z-index: 0;
  pointer-events: none;
}
.hero {
  position: relative;
  z-index: 1;
  padding: 0 var(--yb-cell-padding-x);
}
.hero-nav {
  height: calc(env(safe-area-inset-top) + 20px);
  padding-top: env(safe-area-inset-top);
  display: flex;
  align-items: center;
}
.back-btn {
  width: 44px;
  height: 44px;
  margin-left: -12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #212121;
}
.hero-content {
  padding: 20px var(--yb-page-padding);
}
.hero-title {
  font-size: 20px;
  font-weight: 700;
  color: #212121;
  line-height: 22px;
}
.hero-subtitle {
  margin-top: 2px;
  font-size: 13px;
  color: rgba(33, 33, 33, 0.65);
  line-height: 18px;
}
.content {
  padding: var(--yb-page-padding) var(--yb-page-padding) 0;
  position: relative;
  z-index: 1;
}
.card {
  background: #fff;
  border-radius: var(--yb-card-radius);
  overflow: hidden;
  margin-bottom: var(--yb-card-gap);
}
.card-title {
  padding: 12px var(--yb-cell-padding-x) 8px;
  font-size: 14px;
  font-weight: 600;
  color: #323233;
}
.tips {
  padding: 0 var(--yb-cell-padding-x) 12px;
  font-size: 12px;
  line-height: 18px;
  color: #969799;
}
.logo-tips,
.logo-tips > div {
  line-height: 13px;
}
.footer {
  padding: 4px 0 12px;
}
.temp-entry {
  margin-top: 12px;
}
.debug-actions {
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
}
.debug-entry {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.debug-entry .debug-label {
  font-size: 11px;
  color: #999;
}
.debug-actions .van-button {
  flex: 1;
  border: 1px dashed #dcdfe6;
}
</style>
