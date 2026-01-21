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
  --yb-tip-gap: 8px;
  --yb-field-label-width: 84px;
  --yb-card-btn-height: 32px;
  --yb-card-btn-font-size: 12px;
  --yb-card-btn-width: 68px;
  --yb-card-btn-padding-x: 20px;
  --yb-card-btn-radius: 999px;
  --yb-dialog-width: 320px;
  --yb-dialog-radius: 8px;
  --yb-dialog-padding-x: 24px;
  --yb-dialog-title-font-size: 16px;
  --yb-dialog-title-line-height: 22px;
  --yb-dialog-message-font-size: 16px;
  --yb-dialog-message-line-height: 24px;
  --yb-dialog-button-height: 56px;
  --yb-dialog-button-font-size: 16px;
  --yb-dialog-divider-color: #e0e0e0;
  --yb-color-primary: #2878ff;
  --yb-color-success: #00c853;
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

.yb-kv-cell .van-cell__title {
  width: var(--yb-field-label-width) !important;
  flex: 0 0 var(--yb-field-label-width) !important;
  white-space: normal !important;
  word-break: break-all;
  padding-right: 8px;
}
.yb-kv-cell .van-cell__value {
  flex: 1 1 auto;
  min-width: 0;
  text-align: left;
  margin-left: 0;
}

/* Form: fixed label width + wrap */
.van-field__label {
  width: var(--yb-field-label-width) !important;
  flex: 0 0 var(--yb-field-label-width) !important;
  white-space: normal !important;
  word-break: break-all;
}

/* Dialog (confirm/cancel) unified style */
.van-dialog {
  width: var(--yb-dialog-width) !important;
  max-width: calc(100% - 56px) !important;
  border-radius: var(--yb-dialog-radius) !important;
  overflow: hidden;
}
.van-dialog__header {
  padding: 4px var(--yb-dialog-padding-x) 0;
  font-size: var(--yb-dialog-title-font-size);
  line-height: var(--yb-dialog-title-line-height);
  font-weight: 600;
  color: #212121;
  text-align: center;
}
.van-dialog__content {
  padding: 0px var(--yb-dialog-padding-x) 0px;
}
.van-dialog__message {
  margin: 0;
  font-size: var(--yb-dialog-message-font-size);
  line-height: var(--yb-dialog-message-line-height);
  color: #818181;
  text-align: center;
}
.van-dialog__footer {
  border-top: 0.5px solid var(--yb-dialog-divider-color);
}
.van-dialog__footer .van-button {
  height: var(--yb-dialog-button-height) !important;
  line-height: var(--yb-dialog-button-height) !important;
  font-size: var(--yb-dialog-button-font-size) !important;
  font-weight: 400 !important;
  background: #fff !important;
  border: none !important;
}
.van-dialog__cancel {
  color: #212121 !important;
  border-right: 1px solid var(--yb-dialog-divider-color) !important;
}
.van-dialog__confirm,
.van-dialog__confirm:active {
  color: var(--yb-color-primary) !important;
  font-weight: 600 !important;
}

/* Status tag (used across result/list pages) */
.yb-status-tag {
  border: none !important;
  border-radius: 4px !important;
  font-size: 12px !important;
  line-height: 18px !important;
  height: 18px;
  padding: 0 6px !important;
  font-weight: 700 !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}
</style>
