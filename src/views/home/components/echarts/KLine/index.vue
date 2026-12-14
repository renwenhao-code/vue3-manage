<template>
  <div ref="chartRef" style="width: 100%; height: 100%"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import * as echarts from "echarts";
import { realRequest } from "@/utils/request";

const chartRef = ref(null);
let chartInstance = null;
const KLineData = ref([]);
const upColor = "#ec0000";
const upBorderColor = "#8A0000";
const downColor = "#00da3c";
const downBorderColor = "#008F28";
// Each item: open，close，lowest，highest
const days = ref([]);
const weeks = ref([]);
const months = ref([]);
let currentData = ref([]);

function splitData(rawData) {
  const categoryData = [];
  const values = [];
  for (var i = 0; i < rawData.length; i++) {
    categoryData.push(rawData[i].splice(0, 1)[0]);
    values.push(rawData[i]);
  }
  return {
    categoryData: categoryData,
    values: values,
  };
}
function calculateMA(dayCount, data) {
  const source = data?.values?.length > 0 ? data : days.value;
  const values = source.values;
  var result = [];
  for (var i = 0, len = values.length; i < len; i++) {
    if (i < dayCount) {
      result.push("-");
      continue;
    }
    var sum = 0;
    for (var j = 0; j < dayCount; j++) {
      sum += +values[i - j][1];
    }
    result.push(sum / dayCount);
  }
  return result;
}

onMounted(async () => {
  chartInstance = echarts.init(chartRef.value);

  try {
    await init();
    initChart();
    // 图例开关的行为只会触发 legendselectchanged 事件
    chartInstance.on("legendselectchanged", function (params) {
      const clickedName = params.name;

      switch (clickedName) {
        case "日K":
          currentData.value = days.value;
          break;
        case "周K":
          currentData.value = weeks.value;
          break;
        case "月K":
          currentData.value = months.value;
          break;
      }
      const selected = { ...params.selected };

      const kLineNames = ["日K", "周K", "月K"];
      let options = {};
      // 满足条件，只能是单选
      if (kLineNames.includes(clickedName)) {
        kLineNames.forEach((n) => {
          selected[n] = n === clickedName;
        });
        ["MA5", "MA10", "MA20", "MA30", "MA60"].forEach((n) => {
          selected[n] = false;
        });
      } else {
        options = {
          name: params.name,
          type: "line",
          data: calculateMA(
            Number(params.name.replace(/[A-Z]+/, "")),
            currentData.value,
          ),
          smooth: true,
          lineStyle: {
            opacity: 0.5,
          },
        };
      }

      return chartInstance.setOption({
        legend: { selected },
        xAxis: { data: currentData.value.categoryData },
        series: [options],
      });
    });
    window.addEventListener("resize", resizeChart);
  } catch (error) {
    console.error("Error initializing chart:", error);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", resizeChart);
  if (chartInstance) {
    chartInstance.off("legendselectchanged");
    chartInstance.dispose();
  }
});

function resizeChart() {
  if (chartInstance) {
    chartInstance.resize();
  }
}

async function init() {
  try {
    const response = await realRequest.get("dayLine");
    KLineData.value.push(...response.data);
  } catch (error) {
    console.error("Error fetching K-line data:", error);
  }
}

function initChart() {
  if (chartInstance && KLineData.value.length > 0) {
    days.value = splitData(
      KLineData.value[0].map((item) => [
        item.day,
        item.open,
        item.close,
        item.low,
        item.high,
      ]),
    );
    weeks.value = splitData(
      KLineData.value[2].map((item) => [
        item.day,
        item.open,
        item.close,
        item.low,
        item.high,
      ]),
    );
    months.value = splitData(
      KLineData.value[1].map((item) => [
        item.day,
        item.open,
        item.close,
        item.low,
        item.high,
      ]),
    );
    chartInstance.setOption({
      title: {
        text: "K线图",
        left: 0,
      },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
        },
      },
      legend: {
        data: ["日K", "周K", "月K", "MA5", "MA10", "MA20", "MA30", "MA60"],
        top: 20,
        selected: {
          日K: true,
          周K: false,
          月K: false,
          MA5: false,
          MA10: false,
          MA20: false,
          MA30: false,
          MA60: false,
        },
      },
      grid: {
        left: "10%",
        right: "10%",
        bottom: "15%",
      },
      xAxis: {
        type: "category",
        data: days.value.categoryData,
        boundaryGap: false,
        axisLine: { onZero: false },
        splitLine: { show: false },
        min: "dataMin",
        max: "dataMax",
      },
      yAxis: {
        scale: true,
        splitArea: {
          show: true,
        },
      },
      dataZoom: [
        {
          type: "inside",
          start: 50,
          end: 100,
        },
        {
          show: true,
          type: "slider",
          top: "90%",
          start: 50,
          end: 100,
        },
      ],
      series: [
        {
          name: "日K",
          type: "candlestick",
          data: days.value.values,
          itemStyle: {
            color: upColor,
            color0: downColor,
            borderColor: upBorderColor,
            borderColor0: downBorderColor,
          },
          markPoint: {
            label: {
              formatter: function (param) {
                return param != null ? Math.round(param.value) + "" : "";
              },
            },
            data: [
              {
                name: "Mark",
                coord: ["2013/5/31", 2300],
                value: 2300,
                itemStyle: {
                  color: "rgb(41,60,85)",
                },
              },
              {
                name: "highest value",
                type: "max",
                valueDim: "highest",
              },
              {
                name: "lowest value",
                type: "min",
                valueDim: "lowest",
              },
              {
                name: "average value on close",
                type: "average",
                valueDim: "close",
              },
            ],
            tooltip: {
              formatter: function (param) {
                return param.name + "<br>" + (param.data.coord || "");
              },
            },
          },
          markLine: {
            symbol: ["none", "none"],
            data: [
              [
                {
                  name: "from lowest to highest",
                  type: "min",
                  valueDim: "lowest",
                  symbol: "circle",
                  symbolSize: 10,
                  label: {
                    show: false,
                  },
                  emphasis: {
                    label: {
                      show: false,
                    },
                  },
                },
                {
                  type: "max",
                  valueDim: "highest",
                  symbol: "circle",
                  symbolSize: 10,
                  label: {
                    show: false,
                  },
                  emphasis: {
                    label: {
                      show: false,
                    },
                  },
                },
              ],
              {
                name: "min line on close",
                type: "min",
                valueDim: "close",
              },
              {
                name: "max line on close",
                type: "max",
                valueDim: "close",
              },
            ],
          },
        },
        {
          name: "周K",
          type: "candlestick",
          data: weeks.value.values,
          itemStyle: {
            color: upColor,
            color0: downColor,
            borderColor: upBorderColor,
            borderColor0: downBorderColor,
          },
          markPoint: {
            label: {
              formatter: function (param) {
                return param != null ? Math.round(param.value) + "" : "";
              },
            },
            data: [
              {
                name: "Mark",
                coord: ["2013/5/31", 2300],
                value: 2300,
                itemStyle: {
                  color: "rgb(41,60,85)",
                },
              },
              {
                name: "highest value",
                type: "max",
                valueDim: "highest",
              },
              {
                name: "lowest value",
                type: "min",
                valueDim: "lowest",
              },
              {
                name: "average value on close",
                type: "average",
                valueDim: "close",
              },
            ],
            tooltip: {
              formatter: function (param) {
                return param.name + "<br>" + (param.data.coord || "");
              },
            },
          },
          markLine: {
            symbol: ["none", "none"],
            data: [
              [
                {
                  name: "from lowest to highest",
                  type: "min",
                  valueDim: "lowest",
                  symbol: "circle",
                  symbolSize: 10,
                  label: {
                    show: false,
                  },
                  emphasis: {
                    label: {
                      show: false,
                    },
                  },
                },
                {
                  type: "max",
                  valueDim: "highest",
                  symbol: "circle",
                  symbolSize: 10,
                  label: {
                    show: false,
                  },
                  emphasis: {
                    label: {
                      show: false,
                    },
                  },
                },
              ],
              {
                name: "min line on close",
                type: "min",
                valueDim: "close",
              },
              {
                name: "max line on close",
                type: "max",
                valueDim: "close",
              },
            ],
          },
        },
        {
          name: "月K",
          type: "candlestick",
          data: months.value.values,
          itemStyle: {
            color: upColor,
            color0: downColor,
            borderColor: upBorderColor,
            borderColor0: downBorderColor,
          },
          markPoint: {
            label: {
              formatter: function (param) {
                return param != null ? Math.round(param.value) + "" : "";
              },
            },
            data: [
              {
                name: "Mark",
                coord: ["2013/5/31", 2300],
                value: 2300,
                itemStyle: {
                  color: "rgb(41,60,85)",
                },
              },
              {
                name: "highest value",
                type: "max",
                valueDim: "highest",
              },
              {
                name: "lowest value",
                type: "min",
                valueDim: "lowest",
              },
              {
                name: "average value on close",
                type: "average",
                valueDim: "close",
              },
            ],
            tooltip: {
              formatter: function (param) {
                return param.name + "<br>" + (param.data.coord || "");
              },
            },
          },
          markLine: {
            symbol: ["none", "none"],
            data: [
              [
                {
                  name: "from lowest to highest",
                  type: "min",
                  valueDim: "lowest",
                  symbol: "circle",
                  symbolSize: 10,
                  label: {
                    show: false,
                  },
                  emphasis: {
                    label: {
                      show: false,
                    },
                  },
                },
                {
                  type: "max",
                  valueDim: "highest",
                  symbol: "circle",
                  symbolSize: 10,
                  label: {
                    show: false,
                  },
                  emphasis: {
                    label: {
                      show: false,
                    },
                  },
                },
              ],
              {
                name: "min line on close",
                type: "min",
                valueDim: "close",
              },
              {
                name: "max line on close",
                type: "max",
                valueDim: "close",
              },
            ],
          },
        },
        {
          name: "MA5",
          type: "line",
          data: calculateMA(5),
          smooth: true,
          lineStyle: {
            opacity: 0.5,
          },
        },
        {
          name: "MA10",
          type: "line",
          data: calculateMA(10),
          smooth: true,
          lineStyle: {
            opacity: 0.5,
          },
        },
        {
          name: "MA20",
          type: "line",
          data: calculateMA(20),
          smooth: true,
          lineStyle: {
            opacity: 0.5,
          },
        },
        {
          name: "MA30",
          type: "line",
          data: calculateMA(30),
          smooth: true,
          lineStyle: {
            opacity: 0.5,
          },
        },
        {
          name: "MA60",
          type: "line",
          data: calculateMA(60),
          smooth: true,
          lineStyle: {
            opacity: 0.5,
          },
        },
      ],
    });
  }
}
</script>
