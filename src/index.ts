const apple = {
  count: 10,
  nf: function () {
    console.log(this.count);
  },
  wrap: function (addApple: number) {
    return () => {
      console.log(this.count, "new", addApple);
    };
  },
  setN: function () {
    return setTimeout(() => {
      this.count += 50;
      console.log(this.count);
    }, 100);
  },
  setN2: function () {
    return setTimeout(() => {
      this.count += 50;
    }, 100);
  },
};

apple.nf();
