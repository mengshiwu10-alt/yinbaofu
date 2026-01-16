<template>
  <div class="page">
    <van-nav-bar title="我的" fixed safe-area-inset-top />

    <div class="content">
      <van-cell-group inset title="账号">
        <van-cell title="当前环境" :value="env" />
      </van-cell-group>

      <van-cell-group inset title="操作">
        <van-cell title="退出登录" is-link @click="logout" />
      </van-cell-group>
    </div>

    <van-tabbar route fixed safe-area-inset-bottom>
      <van-tabbar-item replace to="/home">首页</van-tabbar-item>
      <van-tabbar-item replace to="/profile">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script>
import { Toast } from "vant";

export default {
  name: "Profile",
  computed: {
    env() {
      return process.env.NODE_ENV;
    }
  },
  methods: {
    logout() {
      Toast("已退出（示例）");
    }
  }
};
</script>

<style scoped>
.page {
  padding-top: 46px;
  padding-bottom: 50px;
  min-height: 100%;
  box-sizing: border-box;
}
.content {
  padding: var(--yb-page-padding);
}
</style>
