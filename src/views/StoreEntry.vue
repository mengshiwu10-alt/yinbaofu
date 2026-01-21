<template>
  <div class="page">
    <div class="nav">
      <div class="back-btn" role="button" aria-label="返回" @click="onBack">
        <van-icon name="arrow-left" />
      </div>
      <div class="nav-title">门店入驻</div>
      <div class="nav-right">
        <van-button
          type="default"
          size="small"
          class="nav-text-action"
          @click="goBatchEntry"
        >
          批量入驻
        </van-button>
      </div>
    </div>

    <div class="content">
      <div class="hq-sticky">
        <div class="store-card store-card--fixed">
          <div class="hq-title-row">
            <div class="hq-title">{{ hqStore.brandName }}(ID:{{ hqStore.brandId || "-" }})</div>
            <van-tag
              v-if="hqStore.status"
              :color="tagBgColor(hqStore.status)"
              :text-color="tagTextColor(hqStore.status)"
              class="yb-status-tag hq-status-tag"
            >
              {{ tagText(hqStore.status) }}
            </van-tag>
          </div>
          <div class="hq-kv hq-kv--single">
            <div class="hq-value">
              <span class="hq-hq-tag">总部</span>
              <span class="hq-store-name">{{ hqStore.name }}</span>
              <span>({{ hqStore.yinbaoAccount || "-" }})</span>
            </div>
          </div>
          <div class="hq-kv">
            <div class="hq-key">微信申请单编号：</div>
            <div class="hq-right">
              <div class="hq-no-wrap">
                <span class="hq-no">{{ hqStore.wechatApplicationNo || "-" }}</span>
                <van-button type="default" size="small" class="hq-text-action" @click="onHqDetail">
                  查看
                </van-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <van-tabs
        v-model="activeTab"
        class="status-tabs"
        :ellipsis="false"
        color="#2878FF"
        title-active-color="#2878FF"
      >
        <van-tab title="全部" name="all" />
        <van-tab title="待入驻" name="unsubmitted" />
        <van-tab :title="`待审核 ${pendingCount}`" name="pending" />
        <van-tab :title="`已生效 ${effectiveCount}`" name="effective" />
        <van-tab :title="`审核失败 ${rejectedCount}`" name="rejected" />
        <van-tab title="已作废" name="voided" />
      </van-tabs>

      <div class="list">
        <div
          v-for="store in filteredStores"
          :key="store.id"
          class="store-card store-card--clickable"
          @click="onView(store)"
        >
          <div class="store-head">
            <div class="store-title">{{ store.name }}</div>
            <van-tag
              v-if="store.status"
              :color="tagBgColor(store.status)"
              :text-color="tagTextColor(store.status)"
              class="yb-status-tag store-tag"
            >
              {{ tagText(store.status) }}
            </van-tag>
          </div>

          <div
            v-if="store.status === 'rejected' && store.rejectionReason"
            class="store-reason"
          >
            驳回原因：{{ store.rejectionReason }}
          </div>

          <div class="store-info">
            <div class="info-line">
              <span class="info-label">银豹账号：</span>
              <span class="info-value">{{ store.yinbaoAccount || "-" }}</span>
            </div>
            <div class="info-line">
              <span class="info-label">地址：</span>
              <span class="info-value">{{ storeAddressText(store) }}</span>
            </div>
          </div>

          <div
            v-if="!['active', 'approved'].includes(String(store.status || ''))"
            class="store-actions"
          >
            <template v-if="store.status === 'unsubmitted'">
              <van-button
                type="primary"
                size="small"
                class="store-btn store-btn--primary"
                @click.stop="onEdit(store)"
              >
                去入驻
              </van-button>
            </template>
            <template v-else-if="store.status === 'pending'">
              <van-button
                type="default"
                plain
                size="small"
                class="store-btn store-btn--secondary"
                @click.stop="onWithdraw(store)"
              >
                撤销
              </van-button>
              <van-button
                type="primary"
                size="small"
                class="store-btn store-btn--primary"
                @click.stop="onEdit(store)"
              >
                编辑
              </van-button>
            </template>
            <template v-else>
              <van-button
                type="default"
                plain
                size="small"
                class="store-btn store-btn--secondary"
                @click.stop="onRemove(store)"
              >
                移除
              </van-button>
              <van-button
                type="primary"
                size="small"
                class="store-btn store-btn--primary"
                @click.stop="onEdit(store)"
              >
                编辑
              </van-button>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Dialog, Toast } from "vant";
import { HQ_STORE_ENTRY_DEMO, STORE_ENTRY_DEMO_LIST } from "../mock/storeEntry";

export default {
  name: "StoreEntry",
  computed: {
    effectiveCount() {
      return 46;
    },
    pendingCount() {
      const list = Array.isArray(this.stores) ? this.stores : [];
      return list.filter((s) => String(s?.status || "") === "pending").length;
    },
    rejectedCount() {
      const list = Array.isArray(this.stores) ? this.stores : [];
      return list.filter((s) => String(s?.status || "") === "rejected").length;
    },
    filteredStores() {
      const tab = String(this.activeTab || "all");
      const list = Array.isArray(this.stores) ? this.stores : [];
      if (tab === "all") return list;
      if (tab === "effective") {
        return list.filter((s) => ["approved", "active"].includes(String(s?.status || "")));
      }
      return list.filter((s) => String(s?.status || "") === tab);
    }
  },
  data() {
    return {
      hqStore: HQ_STORE_ENTRY_DEMO,
      stores: STORE_ENTRY_DEMO_LIST.slice(),
      activeTab: "all"
    };
  },
  methods: {
    onBack() {
      if (this.$router) this.$router.back();
    },
    goBatchEntry() {
      this.$router.push({ name: "StoreEntryBatch" });
    },
    storeAddressText(store) {
      const entryInfo = store?.entryInfo || {};
      const province = String(entryInfo.province || "").trim();
      const city = String(entryInfo.city || "").trim();
      const district = String(entryInfo.district || "").trim();
      const streetAddress = String(entryInfo.streetAddress || "").trim();
      const prefix = [province, city, district].filter(Boolean).join(" ");
      const full = [prefix, streetAddress].filter(Boolean).join(" ");
      return full || "-";
    },
    tagText(status) {
      if (status === "active") return "已生效";
      if (status === "approved") return "审核通过";
      if (status === "voided") return "已作废";
      if (status === "rejected") return "审核驳回";
      if (status === "pending") return "待审核";
      return "待入驻";
    },
    tagBgColor(status) {
      if (status === "active") return "#E8F5E9";
      if (status === "approved") return "#E8F5E9";
      if (status === "voided") return "#F5F5F5";
      if (status === "rejected") return "#FFF1F0";
      if (status === "pending") return "#E6F4FF";
      return "#F5F5F5";
    },
    tagTextColor(status) {
      if (status === "active") return "var(--yb-color-success)";
      if (status === "approved") return "var(--yb-color-success)";
      if (status === "voided") return "#8C8C8C";
      if (status === "rejected") return "var(--yb-color-danger)";
      if (status === "pending") return "var(--yb-color-primary)";
      return "#8C8C8C";
    },
    onHqDetail() {
      this.$router.push({
        name: "StoreEntryJoin",
        query: { storeId: this.hqStore.id, mode: "view" }
      });
    },
    onEdit(store) {
      this.$router.push({
        name: "StoreEntryJoin",
        query: { storeId: store.id }
      });
    },
    onView(store) {
      this.$router.push({
        name: "StoreEntryJoin",
        query: { storeId: store.id, mode: "view" }
      });
    },
    async onRemove(store) {
      try {
        await Dialog.confirm({
          title: "确认移除门店？",
          message: "将移除微信门店ID",
          confirmButtonText: "确定移除",
          cancelButtonText: "取消"
        });
      } catch (e) {
        return;
      }

      const id = String(store?.id || "");
      this.stores = (Array.isArray(this.stores) ? this.stores : []).filter((s) => s.id !== id);
      Toast.success("已移除（示例）");
    },
    async onWithdraw(store) {
      try {
        await Dialog.confirm({
          title: "确认撤销申请？",
          message: "撤销后将变为已作废",
          confirmButtonText: "确认撤销",
          cancelButtonText: "取消"
        });
      } catch (e) {
        return;
      }

      const id = String(store?.id || "");
      const list = Array.isArray(this.stores) ? this.stores : [];
      this.stores = list.map((s) => {
        if (String(s?.id || "") !== id) return s;
        return { ...s, status: "voided" };
      });
      Toast.success("已撤销（示例）");
    }
  }
};
</script>

<style scoped>
.page {
  min-height: 100%;
  background: #f2f3f5;
}
.status-tabs {
  background: #fff;
  margin-bottom: var(--yb-card-gap);
}
.status-tabs :deep(.van-tabs__wrap) {
  box-shadow: none;
}
.nav {
  height: calc(env(safe-area-inset-top) + 44px);
  padding-top: env(safe-area-inset-top);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-left: 4px;
  padding-right: 16px;
  box-sizing: border-box;
  background: #fff;
  position: relative;
  position: sticky;
  top: 0;
  z-index: 4;
}
.back-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #212121;
  position: relative;
  z-index: 1;
}
.nav-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  color: #212121;
}
.nav-right {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  position: relative;
  z-index: 1;
}
.nav-text-action {
  border: none !important;
  background: transparent !important;
  color: var(--yb-color-primary) !important;
  padding: 0 !important;
  font-weight: 400 !important;
}
.content {
  padding: 0;
  box-sizing: border-box;
}
.list {
  display: flex;
  flex-direction: column;
  gap: var(--yb-card-gap);
  align-items: center;
  padding: 0 0 var(--yb-page-padding);
  box-sizing: border-box;
}
.list .store-card {
  width: 375px;
  max-width: calc(100% - (var(--yb-page-padding) * 2));
  box-sizing: border-box;
}
.store-card {
  background: #fff;
  border-radius: var(--yb-card-radius);
  padding: 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.store-card--clickable:active {
  opacity: 0.96;
}
.store-card--fixed {
  gap: 0;
  width: 375px;
  max-width: calc(100% - (var(--yb-page-padding) * 2));
  margin: 0;
}
.store-card--fixed .hq-kv {
  margin-top: 2px;
}
.store-card--fixed .hq-title-row + .hq-kv {
  margin-top: 4px;
}
.hq-sticky {
  position: sticky;
  top: calc(env(safe-area-inset-top) + 44px);
  z-index: 3;
  display: flex;
  justify-content: center;
  background: #f2f3f5;
  padding: 0;
  margin-bottom: 0;
  box-sizing: border-box;
}
.hq-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
}
.hq-title {
  min-width: 0;
  flex: 1 1 auto;
  font-size: 16px;
  font-weight: 700;
  color: #212121;
  line-height: 20px;
  word-break: break-all;
}
.hq-kv {
  display: flex;
  align-items: center;
  gap: ;
}
.hq-kv--single {
  justify-content: flex-start;
}
.hq-key {
  flex: 0 0 auto;
  font-size: 13px;
  color: rgba(33, 33, 33, 0.65);
  line-height: 16px;
}
.hq-value {
  min-width: 0;
  flex: 1 1 auto;
  font-size: 13px;
  color: rgba(33, 33, 33, 0.65);
  line-height: 16px;
  word-break: break-all;
}
.hq-store-name {
  margin-right: px;
}
.hq-hq-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 16px;
  padding: 4px 4px;
  border-radius: 4px;
  border: 1px solid #dcdfe6;
  font-size: 12px;
  line-height: 16px;
  color: #212121;
  margin-right: 6px;
  box-sizing: border-box;
  flex: 0 0 auto;
}
.hq-right {
  min-width: ;
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
}
.hq-no-wrap {
  min-width: 0;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8x;
}
.hq-no {
  min-width: 0;
  font-size: 13px;
  color: rgba(33, 33, 33, 0.65);
  line-height: 16px;
  word-break: break-all;
}
.hq-status-tag {
  border: none;
  flex: 0 0 auto;
}
.hq-text-action {
  border: none !important;
  background: transparent !important;
  color: var(--yb-color-primary) !important;
  padding: 0 !important;
  height: auto !important;
  line-height: px !important;
  font-size: 13px !important;
  font-weight: 400 !important;
  flex: 0 0 auto;
}
.store-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: nowrap;
}
.store-title {
  min-width: 0;
  flex: 1 1 auto;
  font-size: 15px;
  font-weight: 700;
  color: #212121;
  line-height: 20px;
  word-break: break-all;
}
.store-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.info-line {
  font-size: 13px;
  line-height: 16px;
  color: rgba(33, 33, 33, 0.65);
  word-break: break-all;
}
.info-label {
  color: inherit;
}
.info-value {
  color: inherit;
  word-break: break-all;
}
.store-tag {
  border: none;
  flex: 0 0 auto;
}
.store-reason {
  font-size: 12px;
  line-height: 16px;
  color: var(--yb-color-danger);
  word-break: break-all;
}
.store-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
}
.store-btn {
  flex: 0 0 auto;
  height: var(--yb-card-btn-height) !important;
  min-height: var(--yb-card-btn-height) !important;
  width: var(--yb-card-btn-width) !important;
  min-width: var(--yb-card-btn-width) !important;
  padding: 0 !important;
  font-size: var(--yb-card-btn-font-size) !important;
  line-height: var(--yb-card-btn-height) !important;
  border-radius: var(--yb-card-btn-radius) !important;
}
.store-btn.store-btn--primary {
  color: #fff !important;
  background: var(--yb-color-primary) !important;
  border-color: var(--yb-color-primary) !important;
}
.store-btn.store-btn--secondary {
  color: #212121 !important;
  background: #fff !important;
  border: 1px solid #dcdfe6 !important;
}
</style>
