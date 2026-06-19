"use strict";

function MyPromise(executor) {
  this.prototype = "Promise";
  this.PromiseState = "pending";
  this.PromiseResult = undefined;
  this.PromiseFulFillReaction = [];
  this.PromiseRejectReaction = [];

  MyPromise.prototype.myThen = (onFulFilled, onRejected) => {
    let resolveFun;
    let rejectFun;
    const newPromise = new MyPromise((resolve, reject) => {
      resolveFun = resolve;
      rejectFun = reject;
    });

    const promiseCapability = {
      newPromise: newPromise,
      rejectFun: rejectFun,
      resolveFun: resolveFun,
    };

    if (this.PromiseState === "pending") {
      const promiseReactionJob = {
        handler: onFulFilled,
        capability: promiseCapability,
      };

      this.PromiseFulFillReaction.push(promiseReactionJob);

      if (onRejected) {
        const promiseReactionJob = {
          handler: onRejected,
          capability: promiseCapability,
        };

        this.PromiseRejectReaction.push(promiseReactionJob);
      }
    } else if (this.PromiseState === "fulfilled") {
      const promiseReactionJob = {
        handler: onFulFilled,
        capability: promiseCapability,
      };

      queueMicrotask(() => {
        const result = promiseReactionJob.handler(this.PromiseResult);
        promiseReactionJob.capability.resolveFun(result);
      });
    } else if (this.PromiseState === "rejected") {
      if (onRejected) {
        const promiseReactionJob = {
          handler: onRejected,
          capability: promiseCapability,
        };

        queueMicrotask(() => {
          const result = promiseReactionJob.handler(this.PromiseResult);
          promiseReactionJob.capability.resolveFun(result);
        });
      }
    }

    return newPromise;
  };

  MyPromise.prototype.myCatch = function (onRejected) {
    let resolveFun;
    let rejectFun;
    const newPromise = new MyPromise((resolve, reject) => {
      resolveFun = resolve;
      rejectFun = reject;
    });

    const promiseCapability = {
      newPromise: newPromise,
      resolveFun: resolveFun,
      rejectFun: rejectFun,
    };

    if (this.PromiseState === "pending") {
      const promiseReactionJob = {
        handler: onRejected,
        capability: promiseCapability,
      };

      this.PromiseRejectReaction.push(promiseReactionJob);
    }

    if (this.PromiseState === "rejected") {
      const promiseReactionJob = {
        handler: onRejected,
        capability: promiseCapability,
      };

      queueMicrotask(() => {
        const result = promiseReactionJob.handler(this.PromiseResult);
        console.log("resulf of reject handler: ", result);
        promiseReactionJob.capability.resolveFun(result);
      });

      console.log("new promise is: ", newPromise)
    }

    return newPromise;
  };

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
            reaction.capability.resolveFun(result);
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

      if (this.PromiseRejectReaction.length > 0) {
        console.log("promise reject list: ", this.PromiseRejectReaction);
        for (const reaction of this.PromiseRejectReaction) {
          queueMicrotask(() => {
            const result = reaction.handler(this.PromiseResult);
            console.log("result of rejection: ", result);
            reaction.capability.resolveFun(result);
          });
        }
      }
    },
  };

  const resolve = MyPromise.prototype.constructor.resolve;
  const reject = MyPromise.prototype.constructor.reject;

  executor(resolve, reject);
}

const p1 = new MyPromise((resolve, reject) => {
  setTimeout(() => {
    reject("something went wrong");
  }, 2000);
});

const p2 = p1
  .myThen((value) => {
    console.log("error is: ", value);
  })
  .myCatch((error) => {
    return "using backup data";
  });

console.log("promise 1 is: ", p1);
console.log("promise 2 is: ", p2);
