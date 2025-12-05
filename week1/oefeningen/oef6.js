function headFunction(callback) {
    callback();
}

function myCallBack() {
    console.log("Dit is een callback")
}

headFunction(myCallBack);