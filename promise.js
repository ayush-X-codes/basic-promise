"use strict";

let id = 0;
function MyPromise(executor) {

  this.prototype = "Promise";
  this.PromiseState = "pending";
  this.PromiseResult = undefined;
  this.PromiseFulFillReaction = [];
  this.PromiseRejectReaction = [];

  MyPromise.prototype.myThen = (onFulFilled, onRejected = "undefine") => {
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
      const promiseFulFilledJob = {
        handler: onFulFilled,
        capability: promiseCapability,
      };

      this.PromiseFulFillReaction.push(promiseFulFilledJob);

      const promiseRejectedJob = {
        handler: onRejected,
        capability: promiseCapability,
      };

      this.PromiseRejectReaction.push(promiseRejectedJob);

    
    } else if (this.PromiseState === "fulfilled") {
      const promiseReactionJob = {
        handler: onFulFilled,
        capability: promiseCapability,
      };

      queueMicrotask(() => {
        try {
          const result = promiseReactionJob.handler(this.PromiseResult);

          promiseReactionJob.capability.resolveFun(result);
        } catch (error) {
          rejectFun(error);
        }
      });
    } else if (this.PromiseState === "rejected") {
      if (onRejected) {
        const promiseReactionJob = {
          handler: onRejected,
          capability: promiseCapability,
        };

        queueMicrotask(() => {
          try {
            const result = promiseReactionJob.handler(this.PromiseResult);
            promiseReactionJob.capability.resolveFun(result);
          } catch (error) {
            queueMicrotask(() => {
              reaction.capability.rejectFun(error);
            });
          }
        });
      }
    }


    return newPromise;
  };

  MyPromise.prototype.myCatch = (onRejected) => {
    return this.myThen(undefined, onRejected);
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
      }

      if (this.PromiseRejectReaction.length > 0) {
        for (const reaction of this.PromiseRejectReaction) {
          queueMicrotask(() => {
            try {
              const result = reaction.handler(this.PromiseResult);
              reaction.capability.resolveFun(result);
            } catch (error) {
              queueMicrotask(() => {
                reaction.capability.rejectFun(error);
              });
            }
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
  console.log("start");

  reject("Network errror");

  console.log("end");
});

const p2 = p1
  .myThen((value) => {
    console.log("value is : ", value);
  })
  .myCatch((error) => {
    console.log("error is: ", error);
  });

console.log("promise 1 is: ", p1);
console.log("promise 2 is: ", p2);
