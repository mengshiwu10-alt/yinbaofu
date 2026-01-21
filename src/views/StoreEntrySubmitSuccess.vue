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
        <div class="status-icon">
          <van-icon name="checked" size="44" />
        </div>
        <div class="status-title">提交成功</div>
        <div class="status-subtitle">等待微信审核</div>
      </div>
    </div>

    <div class="bottom-bar">
      <div class="bottom-inner">
        <van-button type="default" class="action-button action-button--secondary" @click="goList">
          返回列表
        </van-button>
        <van-button type="primary" class="action-button action-button--primary" @click="goDetail">
          查看详情
        </van-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StoreEntrySubmitSuccess",
  data() {
    return {
      storeId: ""
    };
  },
  created() {
    this.storeId = String(this.$route?.query?.storeId || "");
  },
  methods: {
    onBack() {
      this.goList();
    },
    goList() {
      if (this.$router) this.$router.replace({ name: "StoreEntry" });
    },
    goDetail() {
      if (!this.$router) return;
      this.$router.replace({
        name: "StoreEntryJoin",
        query: { storeId: this.storeId, mode: "view" }
      });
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
  padding: var(--yb-page-padding);
  box-sizing: border-box;
}
.status {
  width: 375px;
  max-width: calc(100% - (var(--yb-page-padding) * 2));
  margin: 24px auto 0;
  padding: 28px 16px 0;
  box-sizing: border-box;
  text-align: center;
}
.status-icon {
  width: 44px;
  height: 44px;
  margin: 0 auto;
  color: var(--yb-color-success);
  display: flex;
  align-items: center;
  justify-content: center;
}
.status-title {
  margin-top: 12px;
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
  color: #212121;
}
.status-subtitle {
  margin-top: 6px;
  font-size: 14px;
  line-height: 20px;
  color: rgba(33, 33, 33, 0.65);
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

