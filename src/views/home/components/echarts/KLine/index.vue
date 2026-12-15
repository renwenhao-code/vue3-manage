<template>
  <div ref="chartRef" style="width: 100%; height: 100%"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed, defineProps } from "vue";
import * as echarts from "echarts";
import { realRequest } from "@/utils/request";
import { useKlineHandle } from "./composables/chartUtils";
import { useEchartConfig } from "./composables/chartConfig";

const prop = defineProps({
  kLineData: {
    require: true,
  },
});

const chartRef = ref(null); //获取图标DOM
let chartInstance = null; //图表实例
const myKLineData = ref([]); //K线基础数据

const days = ref([]); //日线
const weeks = ref([]); //周线
const months = ref([]); //月线
// 使用组合式函数
const { splitData, updateKlineData } = useKlineHandle(days, weeks, months);
const { initChart } = useEchartConfig(
  myKLineData,
  days,
  weeks,
  months,
  splitData,
);
// 实例挂载时初始化图表
onMounted(async () => {
  chartInstance = echarts.init(chartRef.value);
  try {
    //获取基础数据
    myKLineData.value=[...prop.kLineData]
    //初始化图表
    initChart(chartInstance);
    // 监听图表点击事件并更新数据
    updateKlineData(chartInstance);
    window.addEventListener("resize", resizeChart);
  } catch (error) {
    console.error("Error initializing chart:", error);
  }
});
//实例销毁之前进行图标重置并解除各种绑定的事件
onBeforeUnmount(() => {
  window.removeEventListener("resize", resizeChart);
  if (chartInstance) {
    chartInstance.off("legendselectchanged");
    chartInstance.dispose();
  }
});
//重置图表
function resizeChart() {
  if (chartInstance) {
    chartInstance.resize();
  }
}
//获取基础数据
async function getBaseData() {
  try {
    const response = await realRequest.get("dayLine");
    KLineData.value.push(...response.data);
  } catch (error) {
    console.error("Error fetching K-line data:", error);
  }
}
</script>
