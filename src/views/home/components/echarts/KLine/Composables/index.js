import {ref} from 'vue'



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