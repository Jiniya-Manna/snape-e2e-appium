describe("new 1", () => {
  it("1st test", async () => {
    const price1 = "99.99";
    const price2 = "120.55";

    const total = parseFloat(price1) + parseFloat(price2);

    console.log("Total:", total); // Total: 220.54

    const value = "12.5kg";
    const weight = parseFloat(value);

    console.log(weight); // 12.5

    const input = "123.45";
    const number = parseFloat(input);

    console.log(number); // 123.45 (as number)
    console.log(typeof number); // "number"

    const str = "99.99";
    const num = parseFloat(str);
    console.log(num); // 99.99

    const str1 = "42.88";
    const num1 = parseInt(str1);
    console.log(num1); // 42
  });
});
