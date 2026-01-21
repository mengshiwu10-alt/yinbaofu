import Vue from "vue";
import Router from "vue-router";

Vue.use(Router);

const routes = [
  {
    path: "/",
    redirect: "/home"
  },
  {
    path: "/home",
    name: "Home",
    component: () => import("../views/Home.vue"),
    meta: { title: "品牌入驻申请" }
  },
  {
    path: "/profile",
    name: "Profile",
    component: () => import("../views/Profile.vue"),
    meta: { title: "我的" }
  },
  {
    path: "/submit-success",
    name: "SubmitSuccess",
    component: () => import("../views/SubmitSuccess.vue"),
    meta: { title: "提交成功" }
  },
  {
    path: "/store-entry",
    name: "StoreEntry",
    component: () => import("../views/StoreEntry.vue"),
    meta: { title: "门店入驻" }
  },
  {
    path: "/store-entry/join",
    name: "StoreEntryJoin",
    component: () => import("../views/StoreEntryJoin.vue"),
    meta: { title: "去入驻" }
  },
  {
    path: "/store-entry/success",
    name: "StoreEntrySubmitSuccess",
    component: () => import("../views/StoreEntrySubmitSuccess.vue"),
    meta: { title: "提交成功" }
  },
  {
    path: "/store-entry/batch",
    name: "StoreEntryBatch",
    component: () => import("../views/StoreEntryBatch.vue"),
    meta: { title: "批量入驻" }
  },
  {
    path: "/application-detail",
    name: "ApplicationDetail",
    component: () => import("../views/ApplicationDetail.vue"),
    meta: { title: "申请单" }
  }
];

const router = new Router({
  mode: "hash",
  routes
});

router.afterEach((to) => {
  const title = to?.meta?.title;
  if (title) document.title = title;
});

export default router;
