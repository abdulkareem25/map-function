const arr = [1, 2, 3, 4, 5];

function mapFunction(arr, cb) {
    let val = [];
    for (let i = 0; i < arr.length; i++) {
        val.push(cb(arr[i], i, arr));
    };
    return val;
};

const ans = mapFunction(arr, (val) => {
    return val + 2;
});

console.log(ans)