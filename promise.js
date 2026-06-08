"use strict";

function Promise(executor) {
  this.prototype = "Promise";
  this.PromiseState = "pending";
  this.PromiseResult = undefined;

  this.prototype = {
    then: function () {
      console.log("this is then function");
    },

    constructor: {},

    catch: function () {
      console.log("this is then function");
    },
  };

  this.prototype.constructor = {
    resolve: (value) => {
      this.PromiseState = "fulfilled";
      this.PromiseResult = value;
    },
    reject: (value) => {
      this.PromiseState = "rejected";
      this.PromiseResult = value;
      throw new Error(
        `Uncaught (in promise) ${value === undefined ? "" : value}`,
      );
    },
  };

  const resolve = this.prototype.constructor.resolve;
  console.log("resolve method is: ", resolve);
  const reject = this.prototype.constructor.reject;
  console.log("resolve method is: ", reject);

  executor(resolve, reject);
}

const newPromise = new Promise((resolve, reject) => {
  resolve("Hello");
  reject("Something went wrong");
});

console.log("new Promise: ", newPromise);
