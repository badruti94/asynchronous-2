console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

async function tes() {
    console.log("3");
    await Promise.resolve(console.log("4"));
    console.log("5");
}

new Promise((resolve) => {
    console.log("6");
    resolve();
}).then(() => {
    console.log("7");
});

tes();

console.log("8");