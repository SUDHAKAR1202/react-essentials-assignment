import {render, screen, fireEvent} from "@testing-library/react";
import Counter from "../components/Counter";

test("counter increments", () => {
    render(<Counter />);

    const button = screen.getByText("Increment");
    fireEvent.click(button);

    expect(screen.getByTestId("count")).toHaveTextContent("1");
});