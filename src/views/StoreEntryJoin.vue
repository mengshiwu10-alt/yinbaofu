<template>
  <div class="page">
    <div class="nav">
      <div class="back-btn" role="button" aria-label="返回" @click="onBack">
        <van-icon name="arrow-left" />
      </div>
      <div class="nav-title">去入驻</div>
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
        <van-cell-group>
          <van-cell title="门店名称" :value="store.name || '-'" />
          <van-cell title="银豹账号" :value="store.yinbaoAccount || '-'" />
          <van-cell
            v-if="store.wechatApplicationNo"
            title="微信申请单编号"
            :value="store.wechatApplicationNo"
          />
        </van-cell-group>
      </div>

      <div class="card">
        <div class="card-title">入驻信息</div>
        <van-form @submit="onSubmit">
          <van-field
            name="area"
            label="省市区"
            readonly
            clickable
            right-icon="arrow"
            :value="areaText"
            :rules="[{ required: true, message: '请选择省市区' }]"
            :placeholder="isView ? '' : '请选择'"
            @click="openAreaPicker"
          />
          <van-field
            v-model.trim="form.streetAddress"
            name="streetAddress"
            label="街道地址"
            required
            :readonly="isView"
            placeholder="请输入"
            :rules="[{ required: true, message: '请输入街道地址' }]"
          />
          <div class="footer" v-if="!isView">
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
    areaText() {
      const province = String(this.form.province || "").trim();
      const city = String(this.form.city || "").trim();
      const district = String(this.form.district || "").trim();
      return [province, city, district].filter(Boolean).join(" ");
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
          return "var(--yb-color-primary)";
        case "approved":
          return "var(--yb-color-primary)";
        case "rejected":
          return "var(--yb-color-danger)";
        case "pending":
          return "#2878FF";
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
      form: {
        province: "",
        city: "",
        district: "",
        streetAddress: ""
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
</style>
