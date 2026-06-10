"use strict";

class promiseError {
  constructor(value) {
    this.error = value;
  }
}
function Promise(executor) {
  this.prototype = "Promise";
  this.PromiseState = "pending";
  this.PromiseResult = undefined;

  Promise.prototype.myThen = (callback) => {
    if (this.PromiseState === "fulfilled") {
      callback(this.PromiseResult);
    }
  }

  Promise.prototype.myCatch = function (callback) {
    if (this.PromiseState === "rejected") {
      callback(this.PromiseResult);
    }
  }


  Promise.prototype.constructor = {
    resolve: (value) => {
      if (this.PromiseState !== "pending") {
      } else {
        this.PromiseState = "fulfilled";

        this.PromiseResult = value;
      }
    },
    reject: (value) => {
      if (this.PromiseState !== "pending") {
      } else {
        this.PromiseState = "rejected";

        this.PromiseResult = value;

        console.warn(
          `Uncaught (in promise) ${value === undefined ? "" : value}`,
        );
        // throw new Error(
        //   `Uncaught (in promise) ${value === undefined ? "" : value}`,
        // );
      }
    },
  };


  const resolve = Promise.prototype.constructor.resolve;
  const reject = Promise.prototype.constructor.reject;

  executor(resolve, reject);
}

const newPromise = new Promise((resolve, reject) => {
  resolve("Hello");
  reject("Something went wrong");
});

console.log("new Promise: ", newPromise);
