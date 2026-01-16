<template>
  <div class="page" :class="{ 'page--batch': isBatchMode }">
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
          {{ isBatchMode ? "取消" : "批量入驻" }}
        </van-button>
      </div>
    </div>

    <div class="content">
      <div class="hq-sticky">
        <div class="store-card store-card--fixed">
          <div class="hq-head">
            <van-tag
              plain
              color="#DCDFE6"
              text-color="#212121"
              class="hq-tag"
            >
              总部
            </van-tag>
            <div class="hq-name">{{ hqStore.name }}</div>
          </div>
          <div class="hq-info">
            <div class="hq-info-left">
              <div class="hq-row">银豹账号：{{ hqStore.yinbaoAccount }}</div>
              <div class="hq-row">品牌名称：{{ hqStore.brandName }}</div>
            </div>
            <van-button
              type="default"
              plain
              size="small"
              class="store-action store-action--view hq-view"
              :style="{ minWidth: '88px' }"
              @click="onHqDetail"
            >
              查看
            </van-button>
          </div>
        </div>
      </div>
      <van-checkbox-group v-model="selectedIds" class="list">
        <div v-for="store in stores" :key="store.id" class="store-card">
          <div class="store-main">
            <van-checkbox
              v-if="isBatchMode"
              :name="store.id"
              :disabled="!isSelectable(store)"
              class="store-check"
              @click.stop
            />
            <div class="store-info">
              <div class="store-head">
                <div class="store-name">{{ store.name }}</div>
                <van-tag
                  v-if="store.status"
                  :color="tagBgColor(store.status)"
                  :text-color="tagTextColor(store.status)"
                  class="store-tag"
                >
                  {{ tagText(store.status) }}
                </van-tag>
              </div>
              <div class="store-subtitle">银豹账号：{{ store.yinbaoAccount }}</div>
            </div>
            <van-button
              v-if="!isBatchMode"
              :type="store.status === 'approved' ? 'default' : 'primary'"
              :plain="store.status === 'approved'"
              size="small"
              class="store-action"
              :class="{ 'store-action--view': store.status === 'approved' }"
              :style="{ minWidth: '88px' }"
              @click="onJoin(store)"
            >
              {{ actionText(store.status) }}
            </van-button>
          </div>
          <div
            v-if="store.status === 'rejected' && store.rejectionReason"
            class="store-reason"
          >
            {{ store.rejectionReason }}
          </div>
        </div>
      </van-checkbox-group>
    </div>

    <div v-if="isBatchMode" class="bottom-bar">
      <div class="bottom-inner">
        <div class="selected-text">已选{{ selectedCount }}个</div>
        <van-button
          type="primary"
          class="confirm-btn"
          :disabled="selectedCount === 0"
          @click="onBatchConfirm"
        >
          确定
        </van-button>
      </div>
    </div>
  </div>
</template>

<script>
import { Toast } from "vant";
import { HQ_STORE_ENTRY_DEMO, STORE_ENTRY_DEMO_LIST } from "../mock/storeEntry";

export default {
  name: "StoreEntry",
  computed: {
    selectedCount() {
      return Array.isArray(this.selectedIds) ? this.selectedIds.length : 0;
    }
  },
  data() {
    return {
      hqStore: HQ_STORE_ENTRY_DEMO,
      stores: STORE_ENTRY_DEMO_LIST,
      isBatchMode: false,
      selectedIds: []
    };
  },
  methods: {
    onBack() {
      if (this.$router) this.$router.back();
    },
    goBatchEntry() {
      this.isBatchMode = !this.isBatchMode;
      if (!this.isBatchMode) this.selectedIds = [];
    },
    onBatchConfirm() {
      Toast.success(`已提交 ${this.selectedCount} 个（示例）`);
      this.isBatchMode = false;
      this.selectedIds = [];
    },
    isSelectable(store) {
      return String(store?.status || "") === "unsubmitted";
    },
    tagText(status) {
      if (status === "active") return "已生效";
      if (status === "approved") return "审核通过";
      if (status === "rejected") return "审核驳回";
      if (status === "pending") return "待审核";
      return "待入驻";
    },
    tagBgColor(status) {
      if (status === "active") return "#E8F5E9";
      if (status === "approved") return "#E8F5E9";
      if (status === "rejected") return "#FFF1F0";
      if (status === "pending") return "#E6F4FF";
      return "#F5F5F5";
    },
    tagTextColor(status) {
      if (status === "active") return "var(--yb-color-primary)";
      if (status === "approved") return "var(--yb-color-primary)";
      if (status === "rejected") return "var(--yb-color-danger)";
      if (status === "pending") return "#2878FF";
      return "#8C8C8C";
    },
    actionText(status) {
      if (status === "active") return "查看";
      if (status === "approved") return "查看";
      if (status === "rejected") return "编辑";
      if (status === "pending") return "编辑";
      return "去入驻";
    },
    onHqDetail() {
      this.$router.push({
        name: "StoreEntryJoin",
        query: { storeId: this.hqStore.id, mode: "view" }
      });
    },
    onJoin(store) {
      const mode = store?.status === "approved" || store?.status === "active" ? "view" : "";
      this.$router.push({
        name: "StoreEntryJoin",
        query: { storeId: store.id, ...(mode ? { mode } : {}) }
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
.page--batch {
  padding-bottom: calc(env(safe-area-inset-bottom) + 76px);
  box-sizing: border-box;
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
  color: #2878ff !important;
  padding: 0 !important;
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
  gap: 10px;
}
.store-card--fixed {
  gap: 8px;
  width: 375px;
  max-width: calc(100% - (var(--yb-page-padding) * 2));
  margin: 0;
}
.hq-sticky {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  justify-content: center;
  background: #f2f3f5;
  padding: 0;
  margin-bottom: var(--yb-card-gap);
  box-sizing: border-box;
}
.hq-head {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  flex-wrap: wrap;
}
.hq-name {
  min-width: 0;
  flex: 1 1 auto;
  font-size: 15px;
  font-weight: 700;
  color: #212121;
  line-height: 20px;
  word-break: break-all;
}
.hq-tag {
  flex: 0 0 auto;
}
.hq-row {
  font-size: 13px;
  color: rgba(33, 33, 33, 0.65);
  line-height: 16px;
  word-break: break-all;
}
.hq-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.hq-info-left {
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 0;
}
.hq-view {
  flex: 0 0 auto;
}
.store-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.store-check {
  flex: 0 0 auto;
}
.store-info {
  min-width: 0;
  flex: 1 1 auto;
}
.store-head {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  flex-wrap: wrap;
}
.store-name {
  font-size: 15px;
  font-weight: 700;
  color: #212121;
  line-height: 20px;
  word-break: break-all;
}
.store-subtitle {
  margin-top: 0;
  font-size: 13px;
  color: rgba(33, 33, 33, 0.65);
  line-height: 16px;
  word-break: break-all;
}
.store-action {
  flex: 0 0 auto;
}
.store-action--view {
  color: #212121;
  background: #fff;
  border: 1px solid #dcdfe6;
}
.store-tag {
  border: none;
}
.store-reason {
  font-size: 12px;
  line-height: 16px;
  color: var(--yb-color-danger);
  word-break: break-all;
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
.selected-text {
  font-size: 14px;
  color: rgba(33, 33, 33, 0.65);
}
.confirm-btn {
  min-width: 120px;
}
</style>
