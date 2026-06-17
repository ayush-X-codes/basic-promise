"use strict";

function MyPromise(executor) {
  this.prototype = "Promise";
  this.PromiseState = "pending";
  this.PromiseResult = undefined;
  this.PromiseFulFillReaction = [];

  MyPromise.prototype.myThen = (onFulFilled) => {
    let resolveFun;
    let rejectFun;
    const newPromise = new MyPromise((resolve, reject) => {
      rejectFun = resolve;
      rejectFun = reject;
    });

    const promiseCapability = {
      newPromise: newPromise,
      rejectFun: rejectFun,
      resolveFun: resolveFun
    }

    if (this.PromiseState === "pending") {
      console.log("then if clouse runs");
      const promiseReactionJob = {
        handler: onFulFilled,
        capability: promiseCapability,
      };

      this.PromiseFulFillReaction.push(promiseReactionJob);

      console.log(
        "list of promise fulFilled reactions: ",
        this.PromiseFulFillReaction,
      );
    } else if (this.PromiseState === "fulfilled") {
      console.log("then else if clouse runs");
      const promiseReactionJob = {
        handler: onFulFilled,
        capability: promiseCapability,
      };

      queueMicrotask(() => {
        const result = promiseReactionJob.handler(this.PromiseResult);
        const res = promiseReactionJob.capability.resolveFun(result);
      });
    }

    return newPromise;
  };

  MyPromise.prototype.myCatch = function (callback) { };

  MyPromise.prototype.constructor = {
    resolve: (value) => {
      if (this.PromiseState !== "pending") {
      } else {
        this.PromiseState = "fulfilled";
        this.PromiseResult = value;
      }

      if (this.PromiseFulFillReaction.length > 0) {
        for (const reaction of this.PromiseFulFillReaction) {
          queueMicrotask(() => {
            const result = reaction.handler(this.PromiseResult);

            const resolvePromiseSec = reaction.capability.resolveFun(result);
          });
        }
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

const capability = p1.myThen((value) => {
  return value + 5;
});

// const p3 = capability.myThen((value) => {
//   return value * 2;
// });

console.log("promise 1 is: ", p1);
console.log("promise 2 is: ", capability);
// console.log("promise 3 is: ", p3);
