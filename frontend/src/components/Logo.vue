<template>
  <span class="opentime-logo" :class="{ 'opentime-logo--large': large }">
    <img src="/opentime.svg" alt="" width="28" height="28" />
    <span>OpenTime<span class="opentime-logo__suffix">.date</span></span>
  </span>
</template>

<script>
export default {
  name: "Logo",
  props: { large: Boolean },
}
</script>

<style scoped>
.opentime-logo {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--opentime-ink);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.06em;
  white-space: nowrap;
}
.opentime-logo__suffix {
  color: var(--opentime-accent);
}
.opentime-logo--large {
  font-size: 28px;
}
.opentime-logo--large img {
  width: 38px;
  height: 38px;
}
</style>
