<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App"
};
</script>

<style>
:root {
  --yb-card-radius: 4px;
  --yb-card-gap: 10px;
  --yb-page-padding: 12px;
  --yb-cell-padding-x: 16px;
  --yb-color-primary: #00c853;
  --yb-color-danger: #f44337;
}
html,
body,
#app {
  height: 100%;
}
body {
  margin: 0;
  background: #f7f8fa;
}
.van-button {
  font-weight: 700;
}
.van-button:not(.van-button--round):not(.van-button--square) {
  border-radius: var(--yb-card-radius);
}
</style>
