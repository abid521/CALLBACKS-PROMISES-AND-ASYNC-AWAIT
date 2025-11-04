// function calculator(a, b, sumCallBack) {
//   sumCallBack(a, b);
// }

// calculator(5, 6, (a, b) => {
//   console.log(a + b);
// });

// function hello() {
//   console.log("hello world!");
// }

// for (let i = 0; i < 5; i++) {
//   setTimeout(hello, 2000);
// }

// function getData(dataId, getNextData) {
//   setTimeout(() => {
//     console.log("data", dataId);
//     if (getNextData) {
//       getNextData();
//     }
//   }, 2000);
// }
// //callBack hell
// console.log("getting data 1 ...");
// getData(1, () => {
//   console.log("getting data 2 ...");
//   getData(2, () => {
//     console.log("getting data 3 ...");
//     getData(3);
//   });
// });

// let promise = new Promise((resolve, reject) => {
//   console.log("i am a promise");
//   // resolve("success");
//   reject("some error occured");
// });

// function getData(dataId, getNextData) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       // console.log("data", dataId);
//       // resolve("success");
//       reject("error");
//       if (getNextData) {
//         getNextData();
//       }
//     }, 5000);
//   });
// }

// let promise = getData(123);
// console.log(promise);

//.then
//fulfilled
// const getPromise = () => {
//   return new Promise((resolve, reject) => {
//     console.log("i am a promise");
//     resolve("success");
//   });
// };

// let promise = getPromise();
// promise.then(() => {
//   console.log("promise fulfilled");
// });

//.catch
//reject
// const getPromise = () => {
//   return new Promise((resolve, reject) => {
//     console.log("i am a promise");
//     reject("network error");
//   });
// };

// let promise = getPromise();
// promise.then((result) => {
//   console.log("promise fulfilled", result);
// });

// promise.catch((error) => {
//   console.log("rejected", error);
// });

//promise chaining

// function getData(dataId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("success");
//     }, 2000);
//   });
// }

//promise chaining
// console.log("getting data 1 ...");
// getData(1)
//   .then((result) => {
//     console.log("getting data 2 ...");
//     return getData(2);
//   })
//   .then((result) => {
//     console.log("getting data 3 ...");
//     return getData(3);
//   })
//   .then((result) => {
//     console.log(result);
//   });

// async-await

// function api() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("weather data");
//       resolve(200);
//     }, 2000);
//   });
// }

// async function getWeatherData() {
//   await api(); //ist
//   await api(); //2nd
// }

// function getData(dataId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("success");
//     }, 2000);
//   });
// }

// async function getAllData() {
//   console.log("getting data 1 ...");
//   await getData(1);
//   console.log("getting data 2 ...");
//   await getData(2);
//   console.log("getting data 3 ...");
//   await getData(3);
// }

//IIFE

function getData(dataId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", dataId);
      resolve("success");
    }, 2000);
  });
}

(async function () {
  console.log("getting data 1 ...");
  await getData(1);
  console.log("getting data 2 ...");
  await getData(2);
  console.log("getting data 3 ...");
  await getData(3);
})();
