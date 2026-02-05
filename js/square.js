function square(num) {
  return function () {
    return num * num;
  };
}
