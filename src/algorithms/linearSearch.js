export async function linearSearch(
  array,
  target,
  setCurrent,
  setFound,
  setSteps,
  setCurrentValue,
  speed,
  pausedRef
) {

  let step = 0;

  for (let i = 0; i < array.length; i++) {

    // PAUSE LOGIC
    while (pausedRef.current) {

      await new Promise((resolve) =>
        setTimeout(resolve, 100)
      );

    }

    // ACTIVE INDEX
    setCurrent(i);

    // CURRENT VALUE
    setCurrentValue(array[i]);

    // STEP COUNT
    step++;
    setSteps(step);

    // SPEED
    await new Promise((resolve) =>
      setTimeout(resolve, 2100 - speed)
    );

    // FOUND
    if (array[i] === Number(target)) {

      setFound(i);

      return {
        found: true,
        steps: step
      };

    }

  }

  // NOT FOUND
  return {
    found: false,
    steps: step
  };

}