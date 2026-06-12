import { sum } from "../sum";

test("Sum funtion should calculate the sum of the two numbers", () => {
  const result = sum(5, 3);

  //Assertion
  expect(result).toBe(9);
});
