

export function useEchartConfig(KLineData, days, weeks, months, splitData) {
    const upColor = "#ec0000";
    const upBorderColor = "#8A0000";
    const downColor = "#00da3c";
    const downBorderColor = "#008F28";
    function initChart(chartInstance) {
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
                        data: [],
                        smooth: true,
                        lineStyle: {
                            opacity: 0.5,
                        },
                    },
                    {
                        name: "MA10",
                        type: "line",
                        data: [],
                        smooth: true,
                        lineStyle: {
                            opacity: 0.5,
                        },
                    },
                    {
                        name: "MA20",
                        type: "line",
                        data: [],
                        smooth: true,
                        lineStyle: {
                            opacity: 0.5,
                        },
                    },
                    {
                        name: "MA30",
                        type: "line",
                        data: [],
                        smooth: true,
                        lineStyle: {
                            opacity: 0.5,
                        },
                    },
                    {
                        name: "MA60",
                        type: "line",
                        data: [],
                        smooth: true,
                        lineStyle: {
                            opacity: 0.5,
                        },
                    },
                ],
            });
        }
    }
    return { initChart }
}