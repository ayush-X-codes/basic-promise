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
    resolve: function () {
        console.log("this is resolve method")
    },
    reject: function () {
        console.log("this is reject method")
    },
  };

  const resolve = this.prototype.constructor.resolve;
  console.log("resolve method is: ", resolve)
  const reject = this.prototype.constructor.reject;
    console.log("resolve method is: ", reject)

  executor(resolve, reject)
}

const newPromise = new Promise((resolve, reject) => {
    resolve()
    console.log("Hello World")
});

console.log("new Promise: ", newPromise);
