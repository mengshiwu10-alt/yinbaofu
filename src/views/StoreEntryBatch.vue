<template>
  <div class="page">
    <div class="nav">
      <div class="back-btn" role="button" aria-label="返回" @click="onBack">
        <van-icon name="arrow-left" />
      </div>
      <div class="nav-title">批量入驻</div>
      <div class="nav-right" />
    </div>

    <div class="content">
      <div class="panel">
        <div class="select-all-row" role="button" @click="toggleAll">
          <div class="select-all-text">全选</div>
          <div class="select-all-check" aria-label="全选">
            <svg
              v-if="isAllSelected"
              class="check-icon"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="18" height="18" rx="4" fill="var(--yb-color-primary)" />
              <path
                d="M4.5 8.4375L7.875 11.8125L13.5 6.1875"
                stroke="white"
                stroke-width="1.6875"
              />
            </svg>
            <div v-else class="checkbox-outline" />
          </div>
        </div>

        <div v-for="region in regions" :key="region.name" class="region">
          <div class="region-head" role="button" @click="toggleRegion(region.name)">
            <svg
              v-if="isRegionOpen(region.name)"
              class="region-arrow"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M10.4504 13.282C10.2045 13.5375 9.79551 13.5375 9.54964 13.282L5.60574 9.18336C5.22367 8.78629 5.50507 8.125 6.0561 8.125L13.9439 8.125C14.4949 8.125 14.7763 8.78629 14.3943 9.18336L10.4504 13.282Z"
                fill="#818181"
              />
            </svg>
            <svg
              v-else
              class="region-arrow"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M13.282 9.54964C13.5375 9.79552 13.5375 10.2045 13.282 10.4504L9.18336 14.3943C8.78629 14.7763 8.125 14.4949 8.125 13.9439L8.125 6.05611C8.125 5.50507 8.78629 5.22367 9.18336 5.60575L13.282 9.54964Z"
                fill="#818181"
              />
            </svg>

            <div class="pill">区域</div>
            <div class="region-name">{{ region.name }}</div>
            <div
              class="region-right"
              :class="{ 'region-right--disabled': !isRegionSelectable(region) }"
              role="button"
              @click.stop="toggleRegionSelection(region)"
            >
              <svg
                v-if="isRegionAllSelected(region)"
                class="check-icon"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="区域全选"
              >
                <rect width="18" height="18" rx="4" fill="var(--yb-color-primary)" />
                <path
                  d="M4.5 8.4375L7.875 11.8125L13.5 6.1875"
                  stroke="white"
                  stroke-width="1.6875"
                />
              </svg>
              <div
                v-else
                class="checkbox-outline"
                :class="{ 'checkbox-outline--disabled': !isRegionSelectable(region) }"
                aria-label="区域未全选"
              />
            </div>
          </div>

          <div v-show="isRegionOpen(region.name)" class="region-body">
            <div
              v-for="store in region.stores"
              :key="store.id"
              class="store-row"
              :class="{ 'store-row--disabled': !isSelectable(store) }"
              @click="toggleStore(store)"
            >
              <div class="store-main">
                <div class="store-name" :class="storeNameClass(store)">
                  {{ store.wechatStoreName || store.name }}
                </div>
                <div class="store-sub">地址：{{ storeAddressText(store) }}</div>
                <div class="store-status-row">
                  <van-tag
                    :color="statusBgColor(store.status)"
                    :text-color="statusTextColor(store.status)"
                    class="yb-status-tag"
                  >
                    {{ statusText(store.status) }}
                  </van-tag>
                </div>
              </div>
              <div class="store-right" role="button" @click.stop="toggleStore(store)">
                <svg
                  v-if="isChecked(store.id)"
                  class="check-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect width="18" height="18" rx="4" fill="var(--yb-color-primary)" />
                  <path
                    d="M4.5 8.4375L7.875 11.8125L13.5 6.1875"
                    stroke="white"
                    stroke-width="1.6875"
                  />
                </svg>
                <div v-else class="checkbox-outline" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-bar">
      <div class="bottom-inner">
        <div class="bottom-left">
          <div class="selected-text">已选{{ selectedCount }}个</div>
          <van-button
            v-if="selectedCount > 0"
            type="default"
            size="small"
            class="clear-action"
            @click="selectedIds = []"
          >
            清空
          </van-button>
        </div>
        <van-button
          type="primary"
          class="confirm-btn"
          :disabled="selectedCount === 0"
          @click="onConfirm"
        >
          确定
        </van-button>
      </div>
    </div>
  </div>
</template>

<script>
import { Dialog, Toast } from "vant";
import { STORE_ENTRY_DEMO_LIST } from "../mock/storeEntry";

export default {
  name: "StoreEntryBatch",
  computed: {
    regions() {
      const groups = new Map();
      for (const store of this.stores) {
        const name = String(store?.regionName || "未分区");
        if (!groups.has(name)) groups.set(name, []);
        groups.get(name).push(store);
      }
      return Array.from(groups.entries()).map(([name, stores]) => ({ name, stores }));
    },
    selectedCount() {
      return Array.isArray(this.selectedIds) ? this.selectedIds.length : 0;
    },
    selectableIds() {
      const list = Array.isArray(this.stores) ? this.stores : [];
      return list.filter((s) => this.isSelectable(s)).map((s) => String(s.id));
    },
    isAllSelected() {
      const all = this.selectableIds;
      if (!all.length) return false;
      const set = new Set(this.selectedIds);
      return all.every((id) => set.has(id));
    }
  },
  data() {
    return {
      stores: STORE_ENTRY_DEMO_LIST,
      openRegions: new Set(),
      selectedIds: []
    };
  },
  created() {
    if (this.regions.length > 0) this.openRegions.add(this.regions[0].name);
  },
  methods: {
    onBack() {
      if (this.$router) this.$router.back();
    },
    isSelectable(store) {
      return String(store?.status || "") === "unsubmitted";
    },
    isRegionSelectable(region) {
      const stores = Array.isArray(region?.stores) ? region.stores : [];
      return stores.some((s) => this.isSelectable(s));
    },
    isChecked(storeId) {
      const id = String(storeId || "");
      if (!id) return false;
      if (!Array.isArray(this.selectedIds)) return false;
      if (!this.selectedIds.includes(id)) return false;
      return Array.isArray(this.selectableIds) ? this.selectableIds.includes(id) : false;
    },
    isRegionOpen(name) {
      return this.openRegions.has(String(name));
    },
    toggleRegion(name) {
      const key = String(name);
      if (this.openRegions.has(key)) this.openRegions.delete(key);
      else this.openRegions.add(key);
      this.openRegions = new Set(this.openRegions);
    },
    isRegionAllSelected(region) {
      const stores = Array.isArray(region?.stores) ? region.stores : [];
      const ids = stores.filter((s) => this.isSelectable(s)).map((s) => String(s.id));
      if (!ids.length) return false;
      const set = new Set(this.selectedIds);
      return ids.every((id) => set.has(id));
    },
    toggleRegionSelection(region) {
      const stores = Array.isArray(region?.stores) ? region.stores : [];
      const ids = stores.filter((s) => this.isSelectable(s)).map((s) => String(s.id));
      if (!ids.length) return;

      const current = new Set(this.selectedIds);
      const isAll = ids.every((id) => current.has(id));
      if (isAll) {
        for (const id of ids) current.delete(id);
      } else {
        for (const id of ids) current.add(id);
      }
      this.selectedIds = Array.from(current);
    },
    toggleAll() {
      const all = this.selectableIds;
      if (!all.length) return;
      if (this.isAllSelected) {
        this.selectedIds = [];
        return;
      }
      this.selectedIds = all.slice();
    },
    toggleStore(store) {
      if (!this.isSelectable(store)) return;
      const id = String(store.id || "");
      if (!id) return;
      const set = new Set(this.selectedIds);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      this.selectedIds = Array.from(set);
    },
    storeNameClass(store) {
      const checked = this.isChecked(store?.id);
      return {
        "store-name--active": checked,
        "store-name--inactive": !checked
      };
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
    statusText(status) {
      if (status === "active") return "已生效";
      if (status === "approved") return "审核通过";
      if (status === "voided") return "已作废";
      if (status === "rejected") return "审核驳回";
      if (status === "pending") return "待审核";
      return "待入驻";
    },
    statusBgColor(status) {
      if (status === "active") return "#E8F5E9";
      if (status === "approved") return "#E8F5E9";
      if (status === "voided") return "#F5F5F5";
      if (status === "rejected") return "#FFF1F0";
      if (status === "pending") return "#E6F4FF";
      return "#F5F5F5";
    },
    statusTextColor(status) {
      if (status === "active") return "var(--yb-color-success)";
      if (status === "approved") return "var(--yb-color-success)";
      if (status === "voided") return "#8C8C8C";
      if (status === "rejected") return "var(--yb-color-danger)";
      if (status === "pending") return "var(--yb-color-primary)";
      return "#8C8C8C";
    },
    async onConfirm() {
      try {
        await Dialog.confirm({
          title: "提示",
          message: "确定要提交门店入驻申请吗？",
          confirmButtonText: "确定",
          cancelButtonText: "取消"
        });
      } catch (e) {
        return;
      }

      Toast.success("提交申请成功！");
      setTimeout(() => {
        this.onBack();
      }, 300);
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
  font-size: 16px;
  font-weight: 700;
  color: #212121;
}
.nav-right {
  width: 44px;
  height: 44px;
  position: relative;
  z-index: 1;
}
.content {
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
}
.panel {
  width: 355px;
  max-width: 355px;
  background: #fff;
  border-radius: var(--yb-card-radius);
  box-sizing: border-box;
  overflow: hidden;
}
.select-all-row {
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
  box-sizing: border-box;
  border-bottom: 0.5px solid #f0f0f0;
}
.select-all-text {
  font-size: 14px;
  color: #3e3e3e;
  line-height: 20px;
}
.select-all-check {
  margin-left: 4px;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.check-icon {
  width: 18px;
  height: 18px;
  display: block;
  flex: 0 0 18px;
}
.checkbox-outline {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 1px solid #b6b6b6;
  box-sizing: border-box;
}
.checkbox-outline--disabled {
  border-color: #e0e0e0;
  background: #f5f5f5;
}
.pill {
  height: 20px;
  padding: 0 6px;
  border-radius: 2px;
  border: 0.5px solid #e0e0e0;
  font-size: 10px;
  line-height: 14px;
  color: #3e3e3e;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  box-sizing: border-box;
}
.region {
  border-bottom: 0.5px solid #f0f0f0;
}
.region:last-child {
  border-bottom: none;
}
.region-head {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 48px;
  padding: 0 14px;
  box-sizing: border-box;
}
.region-arrow {
  flex: 0 0 auto;
}
.region-name {
  min-width: 0;
  flex: 1 1 auto;
  font-size: 14px;
  color: var(--yb-color-primary);
  line-height: 20px;
  word-break: break-all;
}
.region-right {
  flex: 0 0 auto;
  margin-left: 4px;
}
.region-right--disabled {
  opacity: 1;
}
.region-body {
  padding: 0;
  box-sizing: border-box;
}
.store-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 4px;
  min-height: 44px;
  padding: 10px 14px 10px 48px;
  box-sizing: border-box;
  border-top: 0.5px solid #f0f0f0;
}
.store-row--disabled .checkbox-outline {
  border-color: #e0e0e0;
  background: #f5f5f5;
}
.store-main {
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.store-name {
  min-width: 0;
  font-size: 14px;
  line-height: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.store-name--active {
  color: var(--yb-color-primary);
}
.store-name--inactive {
  color: #3e3e3e;
}
.store-sub {
  font-size: 12px;
  line-height: 16px;
  color: #818181;
  word-break: break-all;
}
.store-status-row {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}
.store-right {
  flex: 0 0 auto;
  margin-top: 1px;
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
  width: 355px;
  max-width: 355px;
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
.bottom-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.clear-action {
  border: none !important;
  background: transparent !important;
  color: var(--yb-color-primary) !important;
  padding: 0 !important;
  height: auto !important;
  line-height: 20px !important;
  font-size: 14px !important;
  font-weight: 400 !important;
}
.confirm-btn {
  min-width: 120px;
}
</style>
