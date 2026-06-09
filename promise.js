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

  this.prototype = {
    then: (callback) => {
      console.log("this is then function");
      if (this.PromiseState === "fulfilled") {
        callback(this.PromiseResult);
      }
    },

    constructor: {},

    catch: function () {
      console.log("this is then function");
    },
  };

  this.prototype.constructor = {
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

        throw new Error(
          `Uncaught (in promise) ${value === undefined ? "" : value}`,
        );
      }
    },
  };

  const resolve = this.prototype.constructor.resolve;

  const reject = this.prototype.constructor.reject;

  executor(resolve, reject);
}

const newPromise = new Promise((resolve, reject) => {
  reject("Something went wrong");
  resolve("Hello");
});

newPromise.prototype.then((data) => {
  console.log("data is: ", data);
});
console.log("new Promise: ", newPromise);
