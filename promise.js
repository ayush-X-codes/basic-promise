"use strict";

function MyPromise(executor) {
  this.prototype = "Promise";
  this.PromiseState = "pending";
  this.PromiseResult = undefined;
  this.PromiseFulFillReaction = [];

  MyPromise.prototype.myThen = (onFulFilled) => {
    const newPromise = new MyPromise((resolve, reject) => { 
      resolve(onFulFilled)
    });

    return newPromise;

    const reactions = {
      handler: onFulFilled,
      P2: newPromise,
    }

    if (this.PromiseState === "pending") {

      this.PromiseFulFillReaction.push(onFulFilled);

    } else if (this.PromiseState === "fulfilled") {

      queueMicrotask(() => onFulFilled(this.PromiseResult));

    }
  };

  MyPromise.prototype.myCatch = function (callback) { };

  MyPromise.prototype.constructor = {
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
      }
    },
  };

  const resolve = MyPromise.prototype.constructor.resolve;
  const reject = MyPromise.prototype.constructor.reject;

  executor(resolve, reject);
}

const p1 = new MyPromise((resolve, reject) => {
  resolve(10);
  // reject("Something went wrong");
});

const p2 = p1.myThen((value) => {
  return
});

console.log("promise 1 is: ", p1);
console.log("promise 2 is: ", p2);
