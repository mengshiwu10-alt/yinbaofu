<template>
  <div class="page">
    <div class="nav">
      <div class="back-btn" role="button" aria-label="返回" @click="onBack">
        <van-icon name="arrow-left" />
      </div>
      <div class="nav-title">门店入驻</div>
      <div class="nav-right" />
    </div>

    <div class="content">
      <van-notice-bar
        v-if="store.status === 'rejected' && store.rejectionReason"
        :scrollable="false"
        wrapable
        left-icon="info-o"
        color="#ffffff"
        background="var(--yb-color-danger)"
        class="reject-banner"
      >
        {{ store.rejectionReason }}
      </van-notice-bar>

      <div class="card">
        <div class="store-card-head">
          <div class="card-title">门店信息</div>
          <van-tag
            v-if="store.status"
            :color="statusBgColor"
            :text-color="statusTextColor"
            class="store-status-tag"
          >
            {{ statusText }}
          </van-tag>
        </div>
        <van-cell-group v-if="isView" class="yb-kv-cell">
          <van-cell title="银豹账号" :value="form.yinbaoAccount || '-'" />
          <van-cell title="门店名称" :value="form.storeName || '-'" />
          <van-cell title="微信申请单编号" :value="store.wechatApplicationNo || '-'" />
          <van-cell title="银豹付支付商户号" :value="store.paymentMerchantNo || '-'" />
          <van-cell title="微信门店ID" :value="store.wechatStoreId || '-'" />
          <van-cell title="提交时间" :value="store.submittedAt || '-'" />
        </van-cell-group>
        <van-cell-group v-else>
          <van-field
            v-model.trim="form.yinbaoAccount"
            name="yinbaoAccount"
            label="银豹账号"
            placeholder="请输入"
          />
          <van-field
            v-model.trim="form.storeName"
            name="storeName"
            label="门店名称"
            placeholder="请输入"
          />
          <van-cell
            v-if="store.wechatApplicationNo"
            title="微信申请单编号"
            :value="store.wechatApplicationNo"
          />
        </van-cell-group>
      </div>

      <div class="card">
        <div class="card-title">入驻信息</div>
        <van-cell-group v-if="isView" class="yb-kv-cell">
          <van-cell title="门店省市区" :value="areaTextOrDash" />
          <van-cell title="门店详细地址" :value="form.streetAddress || '-'" />
          <van-cell title="地址补充描述" :value="form.addressSupplement || '-'" />
          <van-cell title="商家编码" :value="form.merchantCode || '-'" />
          <van-cell title="营业时间" :value="businessHoursText" />
          <van-cell title="门店电话" :value="form.storePhone || '-'" />
        </van-cell-group>
        <van-form v-else @submit="onSubmit">
          <van-field
            name="area"
            label="门店省市区"
            readonly
            clickable
            right-icon="arrow"
            :value="areaText"
            :rules="[{ required: true, message: '请选择省市区' }]"
            placeholder="请选择"
            @click="openAreaPicker"
          />
          <van-field
            v-model.trim="form.streetAddress"
            name="streetAddress"
            label="门店详细地址"
            placeholder="请输入"
            :rules="[{ required: true, message: '请输入门店详细地址' }]"
          />
          <van-field
            v-model.trim="form.addressSupplement"
            name="addressSupplement"
            label="地址补充描述"
            placeholder="请输入"
          />
          <van-field
            v-model.trim="form.merchantCode"
            name="merchantCode"
            label="商家编码"
            placeholder="请输入"
          />

          <van-field
            name="businessHour0"
            label="营业时间"
            readonly
            clickable
            right-icon="arrow"
            :value="businessHourValue(0)"
            placeholder="请选择"
            @click="openBusinessHourPicker(0)"
          />
          <van-field
            v-if="businessHours.length > 1"
            name="businessHour1"
            label="营业时间"
            readonly
            clickable
            right-icon="arrow"
            :value="businessHourValue(1)"
            placeholder="请选择"
            @click="openBusinessHourPicker(1)"
          />
          <div class="time-actions">
            <van-button
              v-if="businessHours.length < 2"
              type="default"
              size="small"
              class="time-add-action"
              @click="addBusinessHour"
            >
              添加时段
            </van-button>
          </div>
          <div class="time-tip">最多支持添加2个时段</div>

          <van-field v-model.trim="form.storePhone" name="storePhone" label="门店电话" placeholder="请输入" />
          <div class="footer">
            <van-button block type="primary" native-type="submit">提交</van-button>
          </div>
        </van-form>
        <div v-if="isView" class="footer">
          <van-button block type="default" @click="onBack">返回</van-button>
        </div>
      </div>
    </div>

    <van-popup v-model="showAreaPicker" position="bottom" round>
      <van-area
        title="选择省市区"
        :value="areaCode"
        :area-list="areaList"
        @confirm="onAreaConfirm"
        @cancel="onAreaCancel"
      />
    </van-popup>

    <van-popup v-model="showTimePicker" position="bottom" round>
      <van-datetime-picker
        type="time"
        :title="timePickerTitle"
        :value="timePickerValue"
        @confirm="onTimeConfirm"
        @cancel="showTimePicker = false"
      />
    </van-popup>
  </div>
</template>

<script>
import { Toast } from "vant";
import { findStoreById } from "../mock/storeEntry";
import { AREA_LIST, findCountyCodeByName } from "../mock/area";

export default {
  name: "StoreEntryJoin",
  computed: {
    isView() {
      return String(this.$route?.query?.mode || "") === "view";
    },
    businessHours() {
      const list = Array.isArray(this.form.businessHours) ? this.form.businessHours : [];
      const normalized = list.filter(Boolean).map((item) => ({
        start: String(item?.start || ""),
        end: String(item?.end || "")
      }));
      return normalized.length ? normalized : [{ start: "", end: "" }];
    },
    areaText() {
      const province = String(this.form.province || "").trim();
      const city = String(this.form.city || "").trim();
      const district = String(this.form.district || "").trim();
      return [province, city, district].filter(Boolean).join(" ");
    },
    areaTextOrDash() {
      const text = String(this.areaText || "").trim();
      return text || "-";
    },
    businessHoursText() {
      const list = this.businessHours;
      const parts = list
        .map((item) => {
          const start = String(item?.start || "").trim();
          const end = String(item?.end || "").trim();
          if (!start && !end) return "";
          if (start && end) return `${start}-${end}`;
          return start || end;
        })
        .filter(Boolean);
      return parts.join("，") || "-";
    },
    timePickerTitle() {
      return this.timePickStage === "end" ? "选择结束时间" : "选择开始时间";
    },
    statusText() {
      switch (this.store.status) {
        case "active":
          return "已生效";
        case "approved":
          return "审核通过";
        case "rejected":
          return "审核驳回";
        case "pending":
          return "待审核";
        default:
          return "待入驻";
      }
    },
    statusBgColor() {
      switch (this.store.status) {
        case "active":
          return "#E8F5E9";
        case "approved":
          return "#E8F5E9";
        case "rejected":
          return "#FFF1F0";
        case "pending":
          return "#E6F4FF";
        default:
          return "#F5F5F5";
      }
    },
    statusTextColor() {
      switch (this.store.status) {
        case "active":
          return "var(--yb-color-success)";
        case "approved":
          return "var(--yb-color-success)";
        case "rejected":
          return "var(--yb-color-danger)";
        case "pending":
          return "var(--yb-color-primary)";
        default:
          return "#8C8C8C";
      }
    }
  },
  data() {
    return {
      store: {
        id: "",
        name: "",
        yinbaoAccount: ""
      },
      showAreaPicker: false,
      areaCode: "310115",
      areaList: AREA_LIST,
      showTimePicker: false,
      timePickerValue: "09:00",
      timeEditIndex: 0,
      timePickStage: "start",
      form: {
        yinbaoAccount: "",
        storeName: "",
        province: "",
        city: "",
        district: "",
        streetAddress: "",
        addressSupplement: "",
        merchantCode: "",
        businessHours: [{ start: "", end: "" }],
        storePhone: ""
      }
    };
  },
  created() {
    const storeId = String(this.$route?.query?.storeId || "");
    const found = findStoreById(storeId);
    if (found) {
      this.store = { ...this.store, ...found };
      const entryInfo = found.entryInfo || {};
      this.form = {
        ...this.form,
        yinbaoAccount: String(found.yinbaoAccount || ""),
        storeName: String(found.name || ""),
        ...entryInfo
      };
      const code = findCountyCodeByName(this.form.district);
      if (code) this.areaCode = code;
    }
  },
  methods: {
    onBack() {
      if (this.$router) this.$router.back();
    },
    openAreaPicker() {
      if (this.isView) return;
      this.showAreaPicker = true;
    },
    addBusinessHour() {
      if (this.isView) return;
      const list = this.businessHours;
      if (list.length >= 2) return;
      this.form.businessHours = list.concat([{ start: "", end: "" }]);
    },
    businessHourValue(index) {
      const slot = this.businessHours[index] || { start: "", end: "" };
      const start = String(slot.start || "").trim();
      const end = String(slot.end || "").trim();
      if (start && end) return `${start}-${end}`;
      if (start || end) return `${start || "--:--"}-${end || "--:--"}`;
      return "";
    },
    openBusinessHourPicker(index) {
      if (this.isView) return;
      const slot = this.businessHours[index] || { start: "", end: "" };
      const start = String(slot.start || "").trim();
      this.timePickerValue = start || "09:00";
      this.timeEditIndex = index;
      this.timePickStage = "start";
      this.showTimePicker = true;
    },
    onTimeConfirm(value) {
      const picked = String(value || "").trim();
      const next = this.businessHours.map((item, idx) => {
        if (idx !== this.timeEditIndex) return item;
        if (this.timePickStage === "end") return { ...item, end: picked };
        return { ...item, start: picked };
      });
      this.form.businessHours = next.length ? next : [{ start: "", end: "" }];

      if (this.timePickStage === "start") {
        const slot = this.businessHours[this.timeEditIndex] || { start: "", end: "" };
        const end = String(slot.end || "").trim();
        this.timePickerValue = end || picked || "18:00";
        this.timePickStage = "end";
        this.showTimePicker = true;
        return;
      }

      this.timePickStage = "start";
      this.showTimePicker = false;
    },
    onAreaConfirm(values) {
      const picked = Array.isArray(values) ? values : [];
      const province = picked[0]?.name || "";
      const city = picked[1]?.name || "";
      const district = picked[2]?.name || "";
      this.form.province = province;
      this.form.city = city;
      this.form.district = district;
      this.areaCode = picked[2]?.code || picked[1]?.code || picked[0]?.code || this.areaCode;
      this.showAreaPicker = false;
    },
    onAreaCancel() {
      this.showAreaPicker = false;
    },
    onSubmit() {
      Toast.success("提交成功（示例）");
      if (this.$router) {
        this.$router.replace({
          name: "StoreEntrySubmitSuccess",
          query: { storeId: this.store.id }
        });
      }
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
.reject-banner {
  margin-bottom: var(--yb-card-gap);
  border-radius: var(--yb-card-radius);
}
.card {
  background: #fff;
  border-radius: var(--yb-card-radius);
  overflow: hidden;
  margin-bottom: var(--yb-card-gap);
}
.card-title {
  padding: 12px var(--yb-cell-padding-x) 8px;
  font-size: 15px;
  font-weight: 600;
  color: #212121;
}
.store-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px var(--yb-cell-padding-x) 8px;
}
.store-card-head .card-title {
  padding: 0;
}
.store-status-tag {
  border: none;
  flex: 0 0 auto;
}
.footer {
  padding: 12px var(--yb-cell-padding-x) 16px;
}
.time-tip {
  margin-top: 6px;
  padding: 0 var(--yb-cell-padding-x) 0;
  font-size: 12px;
  line-height: 16px;
  color: rgba(33, 33, 33, 0.65);
}
.time-actions {
  padding: 8px var(--yb-cell-padding-x) 0;
  display: flex;
  justify-content: flex-start;
}
.time-add-action {
  border: none !important;
  background: transparent !important;
  color: var(--yb-color-primary) !important;
  padding: 0 !important;
  height: auto !important;
  font-size: 14px !important;
  line-height: 20px !important;
  font-weight: 400 !important;
}
</style>
