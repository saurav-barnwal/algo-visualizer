export async function binarySearch(
  array,
  target,
  setMid,
  setFound,
  setSteps,
  setCurrentValue,
  setLeft,
  setRight,
  speed,
  pausedRef
) {

  let left = 0;
  let right = array.length - 1;

  let step = 0;

  while (left <= right) {

    while (pausedRef.current) {
      await new Promise((resolve) =>
        setTimeout(resolve, 100)
      );
    }

    setLeft(left);
    setRight(right);

    const mid =
      Math.floor((left + right) / 2);

    setMid(mid);

    setCurrentValue(array[mid]);

    step++;
    setSteps(step);

    await new Promise((resolve) =>
      setTimeout(resolve, 2100 - speed)
    );

    if (array[mid] === Number(target)) {

      setFound(mid);

      return {
        found: true,
        steps: step
      };
    }

    if (array[mid] < Number(target)) {

      left = mid + 1;

    } else {

      right = mid - 1;

    }
  }

  return {
    found: false,
    steps: step
  };
}