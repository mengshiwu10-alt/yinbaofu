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
      <van-checkbox-group v-model="selectedIds" class="list">
        <div v-for="store in stores" :key="store.id" class="store-card">
          <van-checkbox :name="store.id" class="store-check" />
          <div class="store-info">
            <div class="store-name">{{ store.name }}</div>
            <div class="store-subtitle">银豹账号：{{ store.yinbaoAccount }}</div>
          </div>
        </div>
      </van-checkbox-group>
    </div>

    <div class="bottom-bar">
      <div class="bottom-inner">
        <div class="selected-text">已选{{ selectedCount }}个</div>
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
import { Toast } from "vant";
import { STORE_ENTRY_DEMO_LIST } from "../mock/storeEntry";

export default {
  name: "StoreEntryBatch",
  computed: {
    selectedCount() {
      return Array.isArray(this.selectedIds) ? this.selectedIds.length : 0;
    }
  },
  data() {
    return {
      stores: STORE_ENTRY_DEMO_LIST,
      selectedIds: []
    };
  },
  methods: {
    onBack() {
      if (this.$router) this.$router.back();
    },
    onConfirm() {
      Toast.success(`已提交 ${this.selectedCount} 个（示例）`);
      this.onBack();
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
  padding: var(--yb-page-padding);
  box-sizing: border-box;
}
.list {
  display: flex;
  flex-direction: column;
  gap: var(--yb-card-gap);
  align-items: center;
}
.store-card {
  width: 375px;
  max-width: calc(100% - (var(--yb-page-padding) * 2));
  background: #fff;
  border-radius: var(--yb-card-radius);
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
}
.store-check {
  flex: 0 0 auto;
}
.store-info {
  min-width: 0;
  flex: 1 1 auto;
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

