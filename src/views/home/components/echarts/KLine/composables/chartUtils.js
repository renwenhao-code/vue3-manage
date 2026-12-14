import { ref } from 'vue';

export function useKlineHandle(days, weeks, months) {
    // 初始指向日K，和 initChart 的 xAxis 一致
    let currentData = days.value;
    let boundChart = null;

    const kLineNames = ["日K", "周K", "月K"];
    const maNames = ["MA5", "MA10", "MA20", "MA30", "MA60"];
    const dataMap = {
        "日K": () => days.value,
        "周K": () => weeks.value,
        "月K": () => months.value,
    };

    function splitData(rawData) {
        const categoryData = [];
        const values = [];
        for (let i = 0; i < rawData.length; i++) {
            categoryData.push(rawData[i][0]);
            values.push(rawData[i].slice(1));
        }
        return { categoryData, values };
    }

    function calculateMA(dayCount, data) {
        const source = data?.values?.length > 0 ? data : days.value;
        const values = source.values;
        const result = [];
        for (let i = 0; i < values.length; i++) {
            if (i < dayCount) {
                result.push("-");
                continue;
            }
            let sum = 0;
            for (let j = 0; j < dayCount; j++) {
                sum += +values[i - j][1];
            }
            result.push(sum / dayCount);
        }
        return result;
    }

    function handleLegendChange(params) {
        const clickedName = params.name;
        const selected = { ...params.selected };
        const option = {};

        if (kLineNames.includes(clickedName)) {
            // ===== 切 K 线 =====
            currentData = dataMap[clickedName]();

            kLineNames.forEach((n) => { selected[n] = n === clickedName; });
            maNames.forEach((n) => { selected[n] = false; });

            option.legend = { selected };
            option.xAxis = { data: currentData.categoryData };
            option.series = [
                { name: "日K", data: clickedName === "日K" ? currentData.values : [] },
                { name: "周K", data: clickedName === "周K" ? currentData.values : [] },
                { name: "月K", data: clickedName === "月K" ? currentData.values : [] },
            ];
        } else {
            // ===== 点 MA =====
            option.series = [{
                name: clickedName,
                type: "line",
                data: calculateMA(
                    Number(clickedName.replace(/[A-Z]+/, "")),
                    currentData,
                ),
                smooth: true,
                lineStyle: { opacity: 0.5 },
            }];
        }

        return boundChart.setOption(option);
    }

    function updateKlineData(chartInstance) {
        boundChart = chartInstance;
        chartInstance.on("legendselectchanged", handleLegendChange);
    }

    function dispose() {
        if (boundChart) {
            boundChart.off("legendselectchanged", handleLegendChange);
            boundChart = null;
        }
    }

    return { splitData, calculateMA, updateKlineData, dispose };
}