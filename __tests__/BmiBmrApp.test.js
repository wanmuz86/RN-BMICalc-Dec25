import React from "react";
import App from "../App";
import { fireEvent, render, waitFor } from "@testing-library/react-native";

// Initialize the functional testing - Test Suites
describe("BMI & BMR Calculator App", () => {

    // 1) Unit test 1: Verify all UI Element Exists - Test Case
    test("Verify all UI Element Exists", () => {
        const {getByText, queryByText, getByTestId} = render(<App/>);

        // Verity the title is correct
        expect(getByText("BMI & BMR Calculator")).toBeTruthy();

        // Verify there is a gender button
        expect(getByTestId("gender-male")).toBeTruthy();
        expect(getByTestId("gender-female")).toBeTruthy();
        

        // Verify all the inputs are there
        expect(getByTestId("input-weight")).toBeTruthy();
        expect(getByTestId("input-height")).toBeTruthy();
        expect(getByTestId("input-age")).toBeTruthy();

        expect(queryByText(/Your BMI is/)).toBeNull();
        expect(queryByText(/Your BMIR is/)).toBeNull();
        
    })


    //2) Unit test 2- > Verify BMI and BMR calculation is correct for male 

    test("Verify BMI and BMR calculation is correct for male ", async ()=> {
        const {getByTestId, getByText} = render(<App/>);

        // Masukkan 70 ke dalam input-weigjt
        fireEvent.changeText(getByTestId("input-weight"),"70");
        fireEvent.changeText(getByTestId("input-height"),"170");
        fireEvent.changeText(getByTestId("input-age"),"25");
        
        // execute..
        await waitFor(()=>{
            expect(getByText("Your BMI is:24.22")).toBeTruthy()
            expect(getByText("Your BMR is:1643 kcal/day")).toBeTruthy()
        })
    })

    //3) Unit Tesr 3 -> Verify BMI and BMIR is updated after switching to female
    test("switching to female updates BMR", async () => {
    const { getByTestId, getByText } = render(<App />);

    fireEvent.changeText(getByTestId("input-weight"), "70");
    fireEvent.changeText(getByTestId("input-height"), "170");
    fireEvent.changeText(getByTestId("input-age"), "25");

    // press the button and select female
    fireEvent.press(getByTestId("gender-female"));

    await waitFor(() => {
      expect(getByText("Your BMI is:24.22")).toBeTruthy();
      expect(getByText("Your BMR is:1477 kcal/day")).toBeTruthy();
    });
  });

    //4)  UNit Test 4 -> Negative test case -> do not show the result when the input is incomplets
      test("does not show results when inputs are incomplete", async () => {
    const { getByTestId, queryByText } = render(<App />);

    fireEvent.changeText(getByTestId("input-weight"), "70");
    fireEvent.changeText(getByTestId("input-height"), "170");
    // age missing

    // wait a tick (useEffect may run)
    await waitFor(() => {
      expect(queryByText(/Your BMI is/)).toBeNull();
      expect(queryByText(/Your BMR is/)).toBeNull();
    });
  });

})


